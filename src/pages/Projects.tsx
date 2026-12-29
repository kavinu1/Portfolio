import { FilterBar } from '../components/FilterBar'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../data/projects'
import { useFilter } from '../hooks/useFilter'

const technologies = [...new Set(projects.flatMap((project) => project.tools))]

export function Projects() {
  const [selected, select] = useFilter('tech', technologies)
  const visible = selected ? projects.filter((project) => project.tools.includes(selected)) : projects

  return (
    <>
      <SectionHeading as="h1" title="Projects">
        Container monitoring, automated delivery and full-stack applications. Filter by technology to find what matters to you.
      </SectionHeading>
      <FilterBar label="Filter by technology" options={technologies} selected={selected} onSelect={select} />
      <p role="status" className="mb-4 text-sm text-muted">
        Showing {visible.length} of {projects.length} projects
      </p>
      <ul className="grid gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <li key={project.slug} style={{ viewTransitionName: `card-${project.slug}` }}>
            <ProjectCard project={project} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </>
  )
}
