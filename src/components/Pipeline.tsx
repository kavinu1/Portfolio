import { m, useReducedMotion } from 'framer-motion'
import { Activity, Check, Code, FlaskConical, Package, Rocket, RotateCw, type LucideIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { PipelineStage } from '../types'

const STAGE_MS = 650
const icons: LucideIcon[] = [Code, Package, FlaskConical, Rocket, Activity]

interface PipelineProps {
  stages: PipelineStage[]
}

/** Runs once on load, one stage at a time, then stops. Reduced motion shows the finished state. */
export function Pipeline({ stages }: PipelineProps) {
  const reduceMotion = useReducedMotion()
  const [completed, setCompleted] = useState(0)
  const done = reduceMotion ? stages.length : completed
  const finished = done >= stages.length

  useEffect(() => {
    if (finished) return
    const timer = window.setTimeout(() => setCompleted((count) => count + 1), STAGE_MS)
    return () => window.clearTimeout(timer)
  }, [done, finished])

  return (
    <section aria-labelledby="pipeline-title" className="rounded-xl border border-line bg-surface p-5 sm:p-8">
      <div className="mb-6 flex min-h-9 items-center justify-between gap-4 sm:mb-8">
        <h2 id="pipeline-title" className="font-semibold">
          How I ship
        </h2>
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setCompleted(0)}
            disabled={!finished}
            className="inline-flex min-h-9 items-center gap-2 rounded-md px-2 font-mono text-xs text-link hover:underline disabled:text-muted disabled:no-underline"
          >
            <RotateCw aria-hidden="true" className="size-3.5" />
            {finished ? 'Run again' : 'Running'}
          </button>
        )}
      </div>
      <ol className="grid md:grid-cols-5">
        {stages.map((stage, index) => {
          const Icon = icons[index] ?? Code
          const complete = index < done
          const running = index === done
          return (
            <li key={stage.name} className="relative flex gap-4 pb-8 last:pb-0 md:flex-col md:pb-0">
              {index < stages.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-12 bottom-0 left-6 w-0.5 -translate-x-1/2 bg-line md:top-6 md:right-0 md:bottom-auto md:left-12 md:h-0.5 md:w-auto md:translate-x-0 md:-translate-y-1/2"
                >
                  <span
                    className={`block size-full origin-top bg-primary transition-transform duration-500 md:origin-left ${
                      complete ? 'scale-100' : 'scale-y-0 md:scale-x-0 md:scale-y-100'
                    }`}
                  />
                </span>
              )}
              <m.span
                aria-hidden="true"
                animate={{ scale: running ? 1.08 : 1 }}
                transition={{ duration: 0.25 }}
                className={`relative flex size-12 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  complete
                    ? 'border-primary bg-primary text-white'
                    : running
                      ? 'border-accent bg-surface text-link'
                      : 'border-line bg-surface text-muted'
                }`}
              >
                <Icon className="size-5" />
                {complete && (
                  <m.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-accent text-[#0b1220] ring-2 ring-surface"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </m.span>
                )}
              </m.span>
              <div className="md:pr-4">
                <h3 className="font-semibold">{stage.name}</h3>
                <p className="font-mono text-xs leading-relaxed text-muted">{stage.tools.join(', ')}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
