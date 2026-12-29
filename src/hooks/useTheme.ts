import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const systemQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

function readSaved(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null // Storage can be blocked; fall back to the system setting.
  }
}

/**
 * Follows the system setting until the visitor picks a different theme, then remembers that choice.
 * Switching back to the system's theme clears the choice, so the site follows the system again.
 */
export function useTheme() {
  const [saved, setSaved] = useState<Theme | null>(readSaved)
  const [system, setSystem] = useState<Theme>(() => (systemQuery().matches ? 'dark' : 'light'))
  const theme = saved ?? system

  useEffect(() => {
    const query = systemQuery()
    const onChange = () => setSystem(query.matches ? 'dark' : 'light')
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0B1220' : '#F8FAFC')
  }, [theme])

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const matchesSystem = next === system
    setSaved(matchesSystem ? null : next)
    try {
      if (matchesSystem) localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // The choice still applies for this visit.
    }
  }, [theme, system])

  return { theme, toggle }
}
