import { ArrowDown } from 'lucide-react'
import type { ArchitectureFlow } from '../types'
import { ArchitectureIcon } from './ArchitectureIcon'

interface ArchitectureDiagramProps {
  flows: ArchitectureFlow[]
}

/** Draws each flow as boxes joined by arrows: left to right on wide screens, top to bottom on phones. */
export function ArchitectureDiagram({ flows }: ArchitectureDiagramProps) {
  return (
    <div className="space-y-8 rounded-xl border border-line bg-surface p-5 sm:p-8">
      {flows.map((flow) => (
        <figure key={flow.title}>
          <figcaption className="mb-4 font-semibold">{flow.title}</figcaption>
          <ol className="flex flex-col md:flex-row md:items-stretch">
            {flow.stages.map((stage, index) => (
              <li key={stage.map((node) => node.name).join()} className="flex flex-col md:min-w-0 md:grow md:basis-9 md:flex-row md:items-center md:first:basis-0">
                {index > 0 && (
                  <ArrowDown aria-hidden="true" className="mx-auto my-2 size-5 shrink-0 text-link md:mx-2 md:my-0 md:-rotate-90" />
                )}
                <ul className="flex flex-col gap-3 md:h-full md:min-w-0 md:flex-1">
                  {stage.map((node) => (
                    <li key={node.name} className="flex flex-1 flex-col justify-center rounded-lg border border-field bg-page p-4">
                      <span className="mb-3 text-link">
                        <ArchitectureIcon name={node.icon} className="size-6" />
                      </span>
                      <p className="text-sm font-semibold">{node.name}</p>
                      <p className="mt-1 text-xs text-muted">{node.role}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </figure>
      ))}
    </div>
  )
}
