import { m } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { profile } from '../data/profile'
import { useScrolled } from '../hooks/useScrolled'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { to: '/', label: 'Home' },
  { to: '/journey', label: 'Journey' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/certifications', label: 'Certifications' },
]
const contact = { to: '/contact', label: 'Contact' }

export function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    // Clear at the top so the page background runs behind it, then solid so content never shows through.
    <header
      ref={header}
      style={{ viewTransitionName: 'site-header' }}
      className={`sticky top-0 z-20 border-b transition-colors duration-200 ${
        scrolled || open ? 'border-line bg-page' : 'border-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" viewTransition onClick={close} className="flex min-h-11 items-center gap-2.5 font-semibold tracking-tight">
            <img src="/favicon.svg" alt="" width={28} height={28} className="size-7" />
            {profile.name}
          </Link>
          <div className="flex items-center gap-1">
            <ul className="hidden items-center lg:flex">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    viewTransition
                    className={({ isActive }) =>
                      `group/link relative flex h-16 items-center px-3 text-sm font-medium transition-colors ${
                        isActive ? 'text-link' : 'text-muted hover:text-ink'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {label}
                        {/* The shared name makes the line slide to the next link when the page changes. */}
                        <span
                          aria-hidden="true"
                          style={isActive ? { viewTransitionName: 'nav-line' } : undefined}
                          className={`absolute inset-x-3 bottom-3.5 h-0.5 rounded-full ${
                            isActive
                              ? 'bg-link'
                              : 'origin-left scale-x-0 bg-field transition-transform duration-200 group-hover/link:scale-x-100'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
              <li className="ml-3">
                <NavLink
                  to={contact.to}
                  viewTransition
                  className={({ isActive }) =>
                    `flex min-h-10 items-center rounded-lg border px-4 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border-link bg-tint text-link'
                        : 'border-primary bg-primary text-white hover:border-primary-hover hover:bg-primary-hover'
                    }`
                  }
                >
                  {contact.label}
                </NavLink>
              </li>
            </ul>
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen(!open)}
              className="flex size-11 items-center justify-center rounded-lg text-ink lg:hidden"
            >
              {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
            </button>
          </div>
        </div>
        <div id="mobile-menu" hidden={!open} className="lg:hidden">
          {open && (
            <m.ul
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className="border-t border-line py-3"
            >
              {[...links, contact].map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    viewTransition
                    onClick={close}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center rounded-lg px-3 font-medium ${
                        isActive ? 'bg-tint text-link dark:text-accent' : 'text-ink'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </m.ul>
          )}
        </div>
      </nav>
    </header>
  )
}
