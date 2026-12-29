import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

/** True once the page has moved from the top. Only re-renders when that changes. */
export const useScrolled = () => useSyncExternalStore(subscribe, () => window.scrollY > 8)
