import type { Certification } from '../types'
import { CertificationEmblem } from './CertificationEmblem'

/** The official badge if there is one, otherwise a drawn emblem of the same size. */
export function CertificationBadge({ certification }: { certification: Certification }) {
  const { name, badge, emblem } = certification
  if (badge !== undefined) {
    return (
      <img
        src={badge}
        alt={`${name} badge`}
        width={256}
        height={256}
        loading="lazy"
        decoding="async"
        className="size-28 object-contain"
      />
    )
  }
  return <CertificationEmblem name={emblem} />
}
