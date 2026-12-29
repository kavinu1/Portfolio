/**
 * A simplified model of a highly available web app: a load balancer, app servers in two zones
 * and a primary and standby database. Pure functions, so the behaviour is easy to follow and test.
 */
export type ZoneId = 'A' | 'B'
export type TrafficLevel = 'quiet' | 'normal' | 'peak'

export interface AppServer {
  id: number
  zone: ZoneId
  version: number
  /** Steps left before it passes health checks. 0 means it is taking traffic. */
  startingFor: number
}

interface CloudEvent {
  id: number
  text: string
}

export interface Cloud {
  zones: Record<ZoneId, boolean>
  servers: AppServer[]
  traffic: TrafficLevel
  /** The version every server should run. */
  version: number
  database: { primary: ZoneId; standbyReady: boolean; progress: number }
  /** Newest first. */
  events: CloudEvent[]
  nextId: number
}

export const zoneIds: ZoneId[] = ['A', 'B']
export const requestsPerSecond: Record<TrafficLevel, number> = { quiet: 200, normal: 450, peak: 900 }
/** The most servers one zone ever holds: peak traffic in a single zone, plus the extra ones of a deploy. */
export const ZONE_SLOTS = 10

const SERVER_CAPACITY = 150
const TARGET_LOAD = 0.75
const START_STEPS = 2
const FAILOVER_STEPS = 2
const SYNC_STEPS = 3
const MAX_EVENTS = 3

const other = (zone: ZoneId): ZoneId => (zone === 'A' ? 'B' : 'A')
const plural = (count: number) => `${count} server${count === 1 ? '' : 's'}`
const isReady = (server: AppServer) => server.startingFor === 0

export const desiredServers = (cloud: Cloud) =>
  Math.ceil(requestsPerSecond[cloud.traffic] / (SERVER_CAPACITY * TARGET_LOAD))
export const readyServers = (cloud: Cloud) => cloud.servers.filter(isReady).length
export const isDeploying = (cloud: Cloud) => cloud.servers.some((server) => server.version < cloud.version)
const databaseUp = (cloud: Cloud) => cloud.zones[cloud.database.primary]

/** Share of requests answered, from 0 to 1. */
export function servedShare(cloud: Cloud) {
  if (!databaseUp(cloud)) return 0
  return Math.min(1, (readyServers(cloud) * SERVER_CAPACITY) / requestsPerSecond[cloud.traffic])
}

const log = (cloud: Cloud, text: string): Cloud => ({
  ...cloud,
  nextId: cloud.nextId + 1,
  events: [{ id: cloud.nextId, text }, ...cloud.events].slice(0, MAX_EVENTS),
})

export const createCloud = (): Cloud => ({
  zones: { A: true, B: true },
  servers: [0, 1, 2, 3].map((id) => ({ id, zone: id % 2 === 0 ? 'A' : 'B', version: 1, startingFor: 0 })),
  traffic: 'normal',
  version: 1,
  database: { primary: 'A', standbyReady: true, progress: 0 },
  events: [{ id: 4, text: 'All systems running' }],
  nextId: 5,
})

export const setTraffic = (cloud: Cloud, traffic: TrafficLevel): Cloud =>
  traffic === cloud.traffic
    ? cloud
    : log({ ...cloud, traffic }, `Traffic is now ${requestsPerSecond[traffic]} requests a second`)

export const deploy = (cloud: Cloud): Cloud =>
  isDeploying(cloud) ? cloud : log({ ...cloud, version: cloud.version + 1 }, `Rolling out v${cloud.version + 1}`)

export function toggleZone(cloud: Cloud, zone: ZoneId): Cloud {
  const up = !cloud.zones[zone]
  const zones = { ...cloud.zones, [zone]: up }
  const { primary, standbyReady } = cloud.database
  // A standby that is offline while the primary runs misses writes, so it has to sync again.
  const missesWrites = zones[primary] && !zones[other(primary)]
  return log(
    {
      ...cloud,
      zones,
      servers: up ? cloud.servers : cloud.servers.filter((server) => server.zone !== zone),
      database: { primary, standbyReady: standbyReady && !missesWrites, progress: 0 },
    },
    up ? `Zone ${zone} is back online` : `Zone ${zone} went offline`,
  )
}

function stepDatabase(cloud: Cloud): Cloud {
  const { primary, standbyReady, progress } = cloud.database
  const standby = other(primary)
  if (!cloud.zones[standby]) return cloud
  if (!cloud.zones[primary]) {
    if (!standbyReady) return cloud
    if (progress + 1 < FAILOVER_STEPS) return { ...cloud, database: { ...cloud.database, progress: progress + 1 } }
    return log(
      { ...cloud, database: { primary: standby, standbyReady: false, progress: 0 } },
      `Database failed over to Zone ${standby}`,
    )
  }
  if (standbyReady) return cloud
  if (progress + 1 < SYNC_STEPS) return { ...cloud, database: { ...cloud.database, progress: progress + 1 } }
  return log({ ...cloud, database: { primary, standbyReady: true, progress: 0 } }, `Standby in Zone ${standby} is in sync`)
}

const countIn = (servers: AppServer[], zone: ZoneId) => servers.filter((server) => server.zone === zone).length

function addServers(cloud: Cloud, count: number): Cloud {
  const up = zoneIds.filter((zone) => cloud.zones[zone])
  const servers = [...cloud.servers]
  for (let added = 0; added < count; added++) {
    const zone = up.reduce((a, b) => (countIn(servers, b) < countIn(servers, a) ? b : a))
    servers.push({ id: cloud.nextId + added, zone, version: cloud.version, startingFor: START_STEPS })
  }
  return { ...cloud, servers, nextId: cloud.nextId + count }
}

/** Removes running servers: the oldest version first, then from the fullest zone. */
function removeServers(cloud: Cloud, count: number): Cloud {
  let servers = cloud.servers
  for (let removed = 0; removed < count; removed++) {
    const [target] = servers
      .filter(isReady)
      .sort((a, b) => a.version - b.version || countIn(servers, b.zone) - countIn(servers, a.zone) || b.id - a.id)
    servers = servers.filter((server) => server !== target)
  }
  return { ...cloud, servers }
}

function stepServers(cloud: Cloud): Cloud {
  if (!zoneIds.some((zone) => cloud.zones[zone])) return cloud

  let next = cloud
  if (cloud.servers.some((server) => !isReady(server))) {
    next = {
      ...cloud,
      servers: cloud.servers.map((server) =>
        isReady(server) ? server : { ...server, startingFor: server.startingFor - 1 },
      ),
    }
  }

  const desired = desiredServers(next)
  const missing = desired - next.servers.length
  if (missing > 0) return log(addServers(next, missing), `Auto scaling is starting ${plural(missing)}`)

  // Only remove servers once enough others are ready.
  const spare = readyServers(next) - desired
  if (isDeploying(next)) {
    const old = next.servers.filter((server) => server.version < next.version)
    const retire = Math.min(Math.max(spare, 0), old.filter(isReady).length)
    if (retire > 0) next = removeServers(next, retire)
    if (!isDeploying(next)) return log(next, `v${next.version} is live on every server`)
    const surge = Math.min(desired + Math.ceil(desired / 4) - next.servers.length, old.length - retire)
    return surge > 0 ? addServers(next, surge) : next
  }
  if (spare > 0) return log(removeServers(next, spare), `Removed ${plural(spare)} no longer needed`)

  if (next.zones.A && next.zones.B && next.servers.every(isReady)) {
    const move = Math.floor(Math.abs(countIn(next.servers, 'A') - countIn(next.servers, 'B')) / 2)
    if (move > 0) return log(addServers(next, move), 'Spreading servers across both zones')
  }
  return next
}

/** Moves everything one step closer to the desired state. Returns the same object once nothing is left to do. */
export const step = (cloud: Cloud): Cloud => stepServers(stepDatabase(cloud))

export function databaseStatus(cloud: Cloud, zone: ZoneId) {
  const { primary, standbyReady } = cloud.database
  if (!cloud.zones[zone]) return 'Offline'
  if (zone === primary) return 'Primary'
  if (!standbyReady) return cloud.zones[primary] ? 'Syncing' : 'Out of date'
  return cloud.zones[primary] ? 'Standby' : 'Taking over'
}

export function describe(cloud: Cloud): { state: string; message: string; failing: boolean } {
  const { primary, standbyReady } = cloud.database
  if (!cloud.zones.A && !cloud.zones.B) {
    return { state: 'Offline', message: 'Both zones are down. Bring one back to start recovery.', failing: true }
  }
  if (!databaseUp(cloud)) {
    return standbyReady
      ? {
          state: 'Failing over',
          message: `The main database was in Zone ${primary}. The standby in Zone ${other(primary)} is taking over.`,
          failing: true,
        }
      : {
          state: 'Database offline',
          message: `The copy in Zone ${other(primary)} is out of date, so it is not promoted. Bring Zone ${primary} back.`,
          failing: true,
        }
  }
  if (servedShare(cloud) < 1) {
    return { state: 'Scaling out', message: 'There are too few servers for this traffic. New ones are starting.', failing: true }
  }
  if (isDeploying(cloud)) {
    return {
      state: `Deploying v${cloud.version}`,
      message: 'New servers pass health checks before old ones are removed, so no requests are dropped.',
      failing: false,
    }
  }
  if (!cloud.zones.A || !cloud.zones.B) {
    return {
      state: 'Running on one zone',
      message: `Zone ${cloud.zones.A ? 'A' : 'B'} is handling all the traffic, but there is no standby if it fails too.`,
      failing: false,
    }
  }
  if (!standbyReady) {
    return { state: 'Recovering', message: 'The standby database is copying the changes it missed.', failing: false }
  }
  if (step(cloud) !== cloud) {
    return { state: 'Adjusting', message: 'Servers are being matched to the traffic and spread across both zones.', failing: false }
  }
  return { state: 'Healthy', message: 'Traffic is shared across two zones, with a standby database ready.', failing: false }
}
