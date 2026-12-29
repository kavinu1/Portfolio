import { ArrowRight, Download, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { ButtonLink } from '../components/Button'
import { CloudDemo } from '../components/CloudDemo'
import { KeyFacts } from '../components/KeyFacts'
import { Pipeline } from '../components/Pipeline'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { SocialLinks } from '../components/SocialLinks'
import { TagList } from '../components/Tag'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'

const featured = projects.filter((project) => project.featured)
const projectTools = projects.flatMap((project) => project.tools)
const primarySkills = skillGroups.filter((group) => group.primary)
const otherSkills = skillGroups.filter((group) => !group.primary)

export function Home() {
  return (
    <div className="space-y-20 sm:space-y-28">
      <div className="space-y-12 sm:space-y-16">
        <section className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:items-center lg:gap-16">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
            <p className="mt-4 text-xl font-semibold text-link sm:text-2xl">{profile.title}</p>
            <p className="mt-6 max-w-2xl text-lg text-muted">{profile.about}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/projects">View projects</ButtonLink>
              {__HAS_RESUME__ ? (
                <ButtonLink to={profile.resumePath} variant="secondary" download>
                  <Download aria-hidden="true" className="size-4" />
                  Download resume
                </ButtonLink>
              ) : (
                <ButtonLink to="/contact" variant="secondary">
                  Contact me
                </ButtonLink>
              )}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
              <p className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted">
                <MapPin aria-hidden="true" className="size-5" />
                {profile.location}
              </p>
              <SocialLinks />
            </div>
          </div>
          <KeyFacts />
        </section>
        <Pipeline stages={profile.pipeline} />
      </div>

      <CloudDemo />

      <section>
        <SectionHeading title="Skills">Underlined skills open the projects where I used them.</SectionHeading>
        <dl className="border-t border-line">
          {primarySkills.map((group) => (
            <div key={group.category} className="grid gap-3 border-b border-line py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-semibold">{group.category}</dt>
              <dd>
                <TagList items={group.skills} label={`${group.category} skills`} usedInProjects={projectTools} />
              </dd>
            </div>
          ))}
        </dl>
        <dl className="mt-8 grid gap-8 md:grid-cols-3">
          {otherSkills.map((group) => (
            <div key={group.category}>
              <dt className="text-sm font-semibold">{group.category}</dt>
              <dd className="mt-1 text-sm text-muted">{group.skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <SectionHeading title="Featured projects" />
        <ul className="grid gap-6 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        <Link to="/projects" viewTransition className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-semibold text-link hover:underline">
          All projects <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>

      <section className="border-t border-line pt-12">
        <SectionHeading title="Let’s talk">
          Hiring for a DevOps or cloud role, or want to know more about my work? Send me a message.
        </SectionHeading>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/contact">Contact me</ButtonLink>
          <ButtonLink to="/experience" variant="secondary">
            See my experience
          </ButtonLink>
        </div>
      </section>
    </div>
  )
}
