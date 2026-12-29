import { Link } from 'react-router'
import { SectionHeading } from '../components/SectionHeading'
import { Timeline } from '../components/Timeline'
import { journey, today } from '../data/journey'
import { projects } from '../data/projects'

export function Journey() {
  return (
    <>
      <SectionHeading as="h1" title="Journey">
        How I moved from a mathematics stream to supporting production platforms and earning AWS certifications.
      </SectionHeading>
      <Timeline entries={journey} today={today} />
      <section className="mt-20 max-w-3xl">
        <SectionHeading title="Projects along the way" />
        <ul className="border-t border-line">
          {projects.map((project) => (
            <li key={project.slug} className="border-b border-line py-5">
              <Link to={`/projects/${project.slug}`} viewTransition className="font-semibold text-link hover:underline">
                {project.title}
              </Link>
              <p className="mt-1 text-muted">{project.tagline}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
