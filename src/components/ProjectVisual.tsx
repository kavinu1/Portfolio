import type { Project } from '../types'
import { ContainerHealthDiagram } from './ContainerHealthDiagram'

interface ProjectVisualProps {
  project: Project
  /** Set for the picture at the top of a page, which should load straight away. */
  priority?: boolean
}

/** The project's screenshot or diagram, always 16:10 so cards line up. */
export function ProjectVisual({ project, priority = false }: ProjectVisualProps) {
  const { visual } = project
  return (
    <div
      className="aspect-[16/10] overflow-hidden rounded-xl border border-line bg-tint"
      style={{ viewTransitionName: `visual-${project.slug}` }}
    >
      {visual.kind === 'screenshot' ? (
        <img
          src={visual.src}
          alt={visual.alt}
          width={1200}
          height={750}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <ContainerHealthDiagram />
      )}
    </div>
  )
}
