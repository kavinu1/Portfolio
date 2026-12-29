import { CertificationCard } from '../components/CertificationCard'
import { FilterBar } from '../components/FilterBar'
import { SectionHeading } from '../components/SectionHeading'
import { certifications } from '../data/certifications'
import { useFilter } from '../hooks/useFilter'

const issuers = [...new Set(certifications.map((item) => item.issuer))]

export function Certifications() {
  const [selected, select] = useFilter('issuer', issuers)
  const visible = selected ? certifications.filter((item) => item.issuer === selected) : certifications

  return (
    <>
      <SectionHeading as="h1" title="Certifications">
        Cloud certifications and the training behind them. Each one links to its certificate.
      </SectionHeading>
      <FilterBar label="Filter by issuer" options={issuers} selected={selected} onSelect={select} />
      <p role="status" className="mb-4 text-sm text-muted">
        Showing {visible.length} of {certifications.length} certificates
      </p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <li key={item.name} style={{ viewTransitionName: `cert-${certifications.indexOf(item)}` }}>
            <CertificationCard certification={item} />
          </li>
        ))}
      </ul>
    </>
  )
}
