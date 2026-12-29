import { useLayoutEffect, type RefObject } from 'react'

/** Where the light sits on the screen, from 0 (top) to 1 (bottom). */
const READING_LINE = 0.6
/** Milliseconds the light takes to cover about two thirds of the way. Time-based, so it is the same at any frame rate. */
const EASING_MS = 120
/** How far past a row the light still matters, so rows out of range are left alone. */
const MARGIN = 160

/**
 * Moves a light down a list as the page scrolls. Each item gets `--light`, the light's distance from the
 * item's top, and `data-ahead` until the light reaches the item's `data-node` height.
 * With reduced motion nothing is set, and the list keeps its finished look.
 */
export function useScrollLight(list: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const element = list.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rows = [...element.children].filter((child) => child instanceof HTMLElement)
    let light = 0
    let frame = 0
    let last = 0

    const target = () => {
      const { scrollHeight, clientHeight, scrollTop } = document.documentElement
      const remaining = scrollHeight - clientHeight - scrollTop
      const below = clientHeight * (1 - READING_LINE)
      // Near the end of the page the light drops to the bottom of the screen, so every row can be reached.
      const line = clientHeight * READING_LINE + Math.max(0, below - remaining)
      return Math.min(Math.max(line - element.getBoundingClientRect().top, 0), element.offsetHeight + MARGIN)
    }

    const paint = () => {
      const boxes = rows.map((row) => ({ row, top: row.offsetTop - element.offsetTop, height: row.offsetHeight }))
      for (const { row, top, height } of boxes) {
        const distance = Math.min(Math.max(light - top, -MARGIN), height + MARGIN)
        row.style.setProperty('--light', `${distance.toFixed(1)}px`)
        row.toggleAttribute('data-ahead', distance < Number(row.dataset.node))
      }
    }

    const tick = (now: number) => {
      const goal = target()
      const gap = goal - light
      light = Math.abs(gap) < 0.5 ? goal : light + gap * (1 - Math.exp(Math.min(0, last - now) / EASING_MS))
      last = now
      paint()
      frame = light === goal ? 0 : requestAnimationFrame(tick)
    }
    const start = () => {
      if (frame !== 0) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    paint()
    start()
    window.addEventListener('scroll', start, { passive: true })
    const resize = new ResizeObserver(start)
    resize.observe(document.documentElement)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', start)
      resize.disconnect()
    }
  }, [list])
}
