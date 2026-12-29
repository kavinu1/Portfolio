import { ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'
import { certifications } from '../data/certifications'
import { experience } from '../data/experience'
import { profile } from '../data/profile'

const role = experience[0]
const certification = certifications.find((item) => item.kind === 'Certification')
const degree = profile.education[0]

interface FactProps {
  label: string
  title: ReactNode
  detail: string
}

function Fact({ label, title, detail }: FactProps) {
  return (
    <div className="border-t border-line py-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-semibold">{title}</dd>
      <dd className="mt-0.5 font-mono text-xs text-muted">{detail}</dd>
    </div>
  )
}

/** The three things a recruiter looks for first. Always shows the newest entry from each data file. */
export function KeyFacts() {
  return (
    <dl className="border-b border-line">
      {role && <Fact label="Current role" title={role.company} detail={role.dates} />}
      {certification && (
        <Fact
          label="Latest certification"
          title={
            <a href={certification.verifyUrl} target="_blank" rel="noreferrer" className="text-link hover:underline">
              {certification.name}
              <ExternalLink aria-hidden="true" className="ml-1.5 inline size-4 align-[-0.125em]" />
              <span className="sr-only">(verify, opens in a new tab)</span>
            </a>
          }
          detail={certification.issued}
        />
      )}
      {degree && <Fact label="Degree" title={degree.qualification} detail={degree.dates} />}
    </dl>
  )
}
