import { ExternalLink } from 'lucide-react'
import type { Certification } from '../types'
import { CertificationBadge } from './CertificationBadge'

interface CertificationCardProps {
  certification: Certification
}

export function CertificationCard({ certification }: CertificationCardProps) {
  const { name, issuer, kind, issued, expires, verifyUrl } = certification
  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-surface p-6">
      <CertificationBadge certification={certification} />
      <h2 className="mt-5 text-lg font-semibold tracking-tight">{name}</h2>
      <p className="mt-1 text-muted">{issuer}</p>
      <dl className="mt-4 mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted">Type</dt>
        <dd>{kind}</dd>
        <dt className="text-muted">Issued</dt>
        <dd className="font-mono">{issued}</dd>
        {expires && (
          <>
            <dt className="text-muted">Expires</dt>
            <dd className="font-mono">{expires}</dd>
          </>
        )}
      </dl>
      <a
        href={verifyUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-auto inline-flex min-h-9 items-center gap-1.5 self-start text-sm font-semibold text-link hover:underline"
      >
        Verify<span className="sr-only"> {name} (opens in a new tab)</span>
        <ExternalLink aria-hidden="true" className="size-4" />
      </a>
    </article>
  )
}
