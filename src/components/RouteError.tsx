import { Button } from './Button'

/** Shown when a page fails to load, for example when a new version was deployed while the tab was open. */
export function RouteError() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-24">
      <title>Page failed to load</title>
      <h1 className="text-3xl font-bold tracking-tight">This page didn’t load</h1>
      <p className="mt-4 mb-8 text-lg text-muted">
        The site may have been updated while you had it open. Reload to get the latest version.
      </p>
      <Button onClick={() => window.location.reload()}>Reload page</Button>
    </main>
  )
}
