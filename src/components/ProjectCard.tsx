import { Link } from 'react-router'
import type { Project } from '../types'
import { ProjectVisual } from './ProjectVisual'

interface ProjectCardProps {
  project: Project
  headingLevel?: 'h2' | 'h3'
}

export function ProjectCard({ project, headingLevel: Heading = 'h3' }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-3 transition-colors hover:border-link">
      <ProjectVisual project={project} />
      <div className="flex grow flex-col p-3 pt-6 sm:p-4 sm:pt-6">
        <Heading
          className="w-fit text-2xl font-bold tracking-tight"
          style={{ viewTransitionName: `title-${project.slug}` }}
        >
          {/* The ::after layer makes the whole card open the project. The links below sit above it. */}
          <Link
            to={`/projects/${project.slug}`}
            viewTransition
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-3 focus-visible:after:outline-link"
          >
            {project.title}
          </Link>
        </Heading>
        {project.team && <p className="mt-1 text-muted">Team project</p>}
        <p className="mt-3 text-lg">{project.tagline}</p>
        <p className="mt-3 mb-6 text-muted">{project.tools.join(', ')}</p>
        <ul className="mt-auto flex flex-wrap gap-x-6">
          {project.links.map((link) => (
            <li key={link.url} className="relative">
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-link underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                {link.label}
                <span className="sr-only"> of {project.title} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
