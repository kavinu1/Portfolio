import { SectionHeading } from '../components/SectionHeading'
import { TagList } from '../components/Tag'
import { experience } from '../data/experience'
import { profile } from '../data/profile'

export function Experience() {
  return (
    <>
      <SectionHeading as="h1" title="Experience">
        {profile.summary}
      </SectionHeading>
      <ol className="space-y-16">
        {experience.map((job) => (
          <li key={`${job.company}-${job.dates}`}>
            <article className="grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
              <header>
                <h2 className="text-xl font-semibold tracking-tight">{job.role}</h2>
                <p className="mt-2">{job.company}</p>
                <p className="text-muted">{job.location}</p>
                <p className="mt-2 font-mono text-sm text-muted">{job.dates}</p>
              </header>
              <div>
                <p className="text-lg">{job.summary}</p>
                <ul className="mt-6 border-t border-line">
                  {job.achievements.map((item) => (
                    <li key={item.title} className="border-b border-line py-6">
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-2 max-w-2xl text-muted">{item.description}</p>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 mb-3 font-semibold">Tools used</h3>
                <TagList items={job.tools} label={`Tools used at ${job.company}`} />
              </div>
            </article>
          </li>
        ))}
      </ol>
      <section className="mt-20 grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
        <h2 className="text-xl font-semibold tracking-tight">Education</h2>
        <ul className="border-t border-line">
          {profile.education.map((item) => (
            <li key={item.qualification} className="border-b border-line py-5">
              <h3 className="font-semibold">{item.qualification}</h3>
              {item.institution && <p className="text-muted">{item.institution}</p>}
              {item.detail && <p className="text-muted">{item.detail}</p>}
              <p className="mt-1 font-mono text-sm text-muted">{item.dates}</p>
            </li>
          ))}
        </ul>
        <h2 className="text-xl font-semibold tracking-tight">Languages</h2>
        <p className="text-muted">{profile.languages.join(', ')}</p>
      </section>
    </>
  )
}
