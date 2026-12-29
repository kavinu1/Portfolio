import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { ButtonLink } from '../components/Button'
import { ProjectVisual } from '../components/ProjectVisual'
import { TagList } from '../components/Tag'
import { projects } from '../data/projects'
import { NotFound } from './NotFound'

interface DetailSectionProps {
  title: string
  children: ReactNode
}

function DetailSection({ title, children }: DetailSectionProps) {
  return (
    <section className="grid gap-4 border-t border-line py-10 lg:grid-cols-[12rem_1fr] lg:gap-12">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-2xl list-disc space-y-2 pl-5 marker:text-link">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <NotFound />
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <article>
      <Link to="/projects" viewTransition className="mb-8 inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-link hover:underline">
        <ArrowLeft aria-hidden="true" className="size-4" /> All projects
      </Link>
      <header className="mb-12 max-w-3xl">
        <h1
          className="w-fit text-4xl font-bold tracking-tight sm:text-5xl"
          style={{ viewTransitionName: `title-${project.slug}` }}
        >
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-muted">{project.tagline}</p>
        {project.team && <p className="mt-4 text-muted">Team project</p>}
      </header>
      <div className="mb-12 max-w-4xl">
        <ProjectVisual project={project} priority />
      </div>
      <DetailSection title="Problem">
        <p className="max-w-2xl">{project.problem}</p>
      </DetailSection>
      <DetailSection title="Architecture">
        <ArchitectureDiagram flows={project.architecture} />
      </DetailSection>
      <DetailSection title="Tools">
        <TagList items={project.tools} label="Tools" />
      </DetailSection>
      <DetailSection title="Implementation">
        <BulletList items={project.implementation} />
      </DetailSection>
      <DetailSection title="Result">
        <BulletList items={project.result} />
      </DetailSection>
      <DetailSection title="Links">
        <div className="flex flex-wrap gap-3">
          {project.links.map((link, index) => (
            <ButtonLink key={link.url} to={link.url} variant={index === 0 ? 'primary' : 'secondary'}>
              {link.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          ))}
        </div>
      </DetailSection>
      {next && next !== project && (
        <nav aria-label="Next project" className="border-t border-line pt-10">
          <p className="text-sm text-muted">Next project</p>
          <Link to={`/projects/${next.slug}`} viewTransition className="mt-1 inline-flex items-center gap-2 text-xl font-semibold text-link hover:underline">
            {next.title} <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
          </Link>
        </nav>
      )}
    </article>
  )
}
