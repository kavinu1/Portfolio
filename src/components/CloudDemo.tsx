import { AnimatePresence, m } from 'framer-motion'
import { Database, Network, Power, RotateCcw, Rocket } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cloudDemo } from '../data/cloudDemo'
import {
  createCloud,
  databaseStatus,
  deploy,
  describe,
  desiredServers,
  isDeploying,
  readyServers,
  requestsPerSecond,
  servedShare,
  setTraffic,
  step,
  toggleZone,
  ZONE_SLOTS,
  zoneIds,
  type AppServer,
  type Cloud,
  type ZoneId,
} from '../lib/cloud'
import { Button } from './Button'
import { SectionHeading } from './SectionHeading'

const STEP_MS = 900

function serverStyle(server: AppServer, version: number) {
  if (server.startingFor > 0) return 'border-dashed border-link text-link'
  if (server.version < version) return 'border-field bg-tint text-ink'
  return 'border-primary bg-primary text-white'
}

function serverSummary(servers: AppServer[]) {
  const starting = servers.filter((server) => server.startingFor > 0).length
  const running = servers.length - starting
  return `${running} running${starting > 0 ? `, ${starting} starting` : ''}`
}

interface ZoneProps {
  cloud: Cloud
  zone: ZoneId
  onToggle: () => void
}

function Zone({ cloud, zone, onToggle }: ZoneProps) {
  const up = cloud.zones[zone]
  const servers = cloud.servers.filter((server) => server.zone === zone)
  const database = databaseStatus(cloud, zone)
  const databaseActive = database === 'Primary'

  return (
    <li
      className={`flex min-w-0 flex-col rounded-lg border bg-page p-3 transition-colors sm:p-5 ${
        up ? 'border-field' : 'border-dashed border-danger'
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <h3 className="font-semibold">Zone {zone}</h3>
        <p className={`font-mono text-xs ${up ? 'text-muted' : 'text-danger'}`}>{up ? 'Online' : 'Offline'}</p>
      </div>

      <p className="mt-4 text-xs font-medium text-muted">App servers</p>
      <div aria-hidden="true" className="relative mt-2 grid grid-cols-5 gap-1 sm:gap-2">
        {Array.from({ length: ZONE_SLOTS }, (_, slot) => {
          const server = servers[slot]
          return (
            <span key={slot} className="relative aspect-square rounded border border-line sm:rounded-md">
              <AnimatePresence initial={false}>
                {server && (
                  <m.span
                    key={server.id}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute -inset-px flex items-center justify-center rounded border font-mono text-[0.625rem] transition-colors duration-300 sm:rounded-md sm:text-xs ${serverStyle(server, cloud.version)}`}
                  >
                    v{server.version}
                  </m.span>
                )}
              </AnimatePresence>
            </span>
          )
        })}
      </div>
      <p className="mt-2 text-xs text-muted">{serverSummary(servers)}</p>

      <div className="my-4 flex items-center gap-2 border-t border-line pt-4 sm:gap-3">
        <Database
          aria-hidden="true"
          className={`size-6 shrink-0 transition-colors ${databaseActive ? 'text-link' : 'text-muted'}`}
        />
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted">Database</p>
          <p className="text-sm font-semibold">{database}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onToggle}
        className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md border border-field bg-surface text-sm font-medium transition-colors hover:border-link hover:text-link"
      >
        <Power aria-hidden="true" className="size-4" />
        {up ? 'Take offline' : 'Bring back'}
        <span className="sr-only"> zone {zone}</span>
      </button>
    </li>
  )
}

export function CloudDemo() {
  const [cloud, setCloud] = useState(createCloud)
  const { state, message, failing } = describe(cloud)
  const busy = step(cloud) !== cloud
  const deploying = isDeploying(cloud)
  const served = Math.round(servedShare(cloud) * 100)

  useEffect(() => {
    if (!busy) return
    const timer = window.setInterval(() => setCloud(step), STEP_MS)
    return () => window.clearInterval(timer)
  }, [busy])

  const metrics = [
    { label: 'Served', value: `${served}%`, alert: served < 100 },
    { label: 'Servers ready', value: `${readyServers(cloud)} of ${desiredServers(cloud)}`, alert: false },
    { label: 'Version', value: `v${cloud.version}`, alert: false },
  ]

  return (
    <section>
      <SectionHeading title={cloudDemo.title}>{cloudDemo.intro}</SectionHeading>
      <div className="grid gap-8 rounded-xl border border-line bg-surface p-4 sm:p-8 lg:grid-cols-[1fr_19rem] lg:gap-10">
        <div className="flex flex-col">
          <div
            className={`mx-auto flex w-fit items-center gap-3 rounded-lg border-2 px-4 py-2 transition-colors ${
              served > 0 ? 'border-primary bg-primary text-white' : 'border-danger text-danger'
            }`}
          >
            <Network aria-hidden="true" className="size-5" />
            <div>
              <p className="text-sm font-semibold">Load balancer</p>
              <p className="font-mono text-xs">{requestsPerSecond[cloud.traffic]} requests/s</p>
            </div>
          </div>

          <svg viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true" className="h-12 w-full lg:h-auto lg:min-h-12 lg:flex-1">
            {zoneIds.map((zone, index) => {
              const receiving = cloud.servers.some((server) => server.zone === zone && server.startingFor === 0)
              return (
                <path
                  key={zone}
                  d={`M300 0 C300 30 ${150 + index * 300} 18 ${150 + index * 300} 48`}
                  fill="none"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray={receiving ? undefined : '3 7'}
                  className={receiving ? `stroke-link ${busy ? 'traffic-flow' : ''}` : 'stroke-field'}
                />
              )
            })}
          </svg>

          <ul className="grid grid-cols-2 gap-2 sm:gap-5">
            {zoneIds.map((zone) => (
              <Zone key={zone} cloud={cloud} zone={zone} onToggle={() => setCloud((current) => toggleZone(current, zone))} />
            ))}
          </ul>
        </div>

        <div className="flex flex-col">
          <div role="status" className="min-h-32">
            <p className={`text-xl font-semibold ${failing ? 'text-danger' : 'text-link'}`}>{state}</p>
            <p className="mt-2 text-muted">{message}</p>
          </div>

          <dl className="grid grid-cols-3 gap-3 border-y border-line py-3">
            {metrics.map(({ label, value, alert }) => (
              <div key={label} className="flex flex-col justify-between gap-1">
                <dt className="text-xs text-muted">{label}</dt>
                <dd className={`font-mono font-semibold ${alert ? 'text-danger' : ''}`}>{value}</dd>
              </div>
            ))}
          </dl>

          <div role="group" aria-label="Traffic" className="mt-5">
            <p aria-hidden="true" className="text-sm font-semibold">
              Traffic
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-field p-1">
              {cloudDemo.trafficLevels.map(({ level, label }) => (
                <button
                  key={level}
                  type="button"
                  aria-pressed={cloud.traffic === level}
                  onClick={() => setCloud((current) => setTraffic(current, level))}
                  className={`min-h-10 rounded-md text-sm font-medium transition-colors ${
                    cloud.traffic === level ? 'bg-primary text-white' : 'text-muted hover:text-link'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            {/* aria-disabled keeps keyboard focus here while the deploy runs. */}
            <Button
              onClick={() => setCloud(deploy)}
              aria-disabled={deploying}
              className="grow aria-disabled:cursor-not-allowed aria-disabled:opacity-70"
            >
              <Rocket aria-hidden="true" className="size-4" />
              {deploying ? `Deploying v${cloud.version}` : `Deploy v${cloud.version + 1}`}
            </Button>
            <Button variant="secondary" onClick={() => setCloud(createCloud())}>
              <RotateCcw aria-hidden="true" className="size-4" />
              Reset
            </Button>
          </div>

          <h3 className="mt-5 text-sm font-semibold">Recent events</h3>
          <ol className="mt-2 min-h-20 space-y-1 text-sm text-muted">
            {cloud.events.map((event, index) => (
              <li key={event.id} className={index === 0 ? 'text-ink' : undefined}>
                {event.text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
