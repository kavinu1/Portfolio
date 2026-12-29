import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  createCloud,
  deploy,
  describe,
  desiredServers,
  isDeploying,
  readyServers,
  servedShare,
  setTraffic,
  step,
  toggleZone,
  ZONE_SLOTS,
  zoneIds,
  type Cloud,
  type TrafficLevel,
} from '../src/lib/cloud.ts'

const levels: TrafficLevel[] = ['quiet', 'normal', 'peak']

function settle(cloud: Cloud): Cloud {
  for (let steps = 0; steps < 50; steps++) {
    const next = step(cloud)
    if (next === cloud) return cloud
    cloud = next
  }
  throw new Error('The cloud never settled')
}

/** Repeatable random numbers, so a failure can be reproduced. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

test('a deploy never drops requests on a healthy system', () => {
  for (const level of levels) {
    let cloud = deploy(settle(setTraffic(createCloud(), level)))
    for (;;) {
      assert.equal(servedShare(cloud), 1)
      const next = step(cloud)
      if (next === cloud) break
      cloud = next
    }
    assert.ok(cloud.servers.every((server) => server.version === 2))
  }
})

test('losing the primary zone fails over to the standby', () => {
  const lost = toggleZone(createCloud(), 'A')
  assert.equal(servedShare(lost), 0)
  const recovered = settle(lost)
  assert.equal(recovered.database.primary, 'B')
  assert.equal(servedShare(recovered), 1)
})

test('a standby that missed writes is never promoted', () => {
  let cloud = settle(toggleZone(createCloud(), 'B'))
  cloud = toggleZone(toggleZone(cloud, 'A'), 'B')
  cloud = settle(cloud)
  assert.equal(cloud.database.primary, 'A')
  assert.equal(describe(cloud).state, 'Database offline')
})

test('it recovers from any sequence of events', () => {
  const next = random(42)
  for (let run = 0; run < 3000; run++) {
    let cloud = createCloud()
    for (let action = 0; action < 40; action++) {
      const roll = next()
      if (roll < 0.1) cloud = toggleZone(cloud, next() < 0.5 ? 'A' : 'B')
      else if (roll < 0.2) cloud = setTraffic(cloud, levels[Math.floor(next() * 3)] ?? 'normal')
      else if (roll < 0.25) cloud = deploy(cloud)
      else cloud = step(cloud)
      for (const zone of zoneIds) {
        const count = cloud.servers.filter((server) => server.zone === zone).length
        assert.ok(count <= ZONE_SLOTS && (cloud.zones[zone] || count === 0))
      }
    }
    for (const zone of zoneIds) if (!cloud.zones[zone]) cloud = toggleZone(cloud, zone)
    cloud = settle(cloud)
    assert.equal(describe(cloud).state, 'Healthy')
    assert.equal(readyServers(cloud), desiredServers(cloud))
    assert.equal(isDeploying(cloud), false)
  }
})
