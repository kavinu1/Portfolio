import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { usePageMeta } from '../hooks/usePageMeta'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { SiteBackground } from './SiteBackground'

export function Layout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)
  usePageMeta(pathname)

  // After navigation, move focus to the new page so keyboard and screen reader users start at its top.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      <SiteBackground />
      <a
        href="#main"
        className="sr-only z-30 rounded-lg bg-primary px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" ref={main} tabIndex={-1} className="mx-auto w-full max-w-6xl grow px-5 py-12 outline-none sm:px-8 sm:py-20">
        <Outlet />
      </main>
      <Footer />
      {/* Every first page of a visit has the key "default", so use its path to avoid reusing another page's position. */}
      <ScrollRestoration getKey={({ key, pathname: path }) => (key === 'default' ? path : key)} />
    </div>
  )
}
