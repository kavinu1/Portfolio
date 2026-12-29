import { ButtonLink } from '../components/Button'

export function NotFound() {
  return (
    <section className="max-w-2xl py-12">
      <p className="font-mono text-link">404</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 mb-8 text-lg text-muted">
        This address doesn’t match any page on the site. It may have moved, or the link may be mistyped.
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/">Go home</ButtonLink>
        <ButtonLink to="/projects" variant="secondary">
          View projects
        </ButtonLink>
      </div>
    </section>
  )
}
