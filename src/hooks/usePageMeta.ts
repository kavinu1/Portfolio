import { useEffect } from 'react'
import { notFoundMeta, routeMeta } from '../data/seo'

/** Keeps the title, description and Open Graph tags in step with client-side navigation. */
export function usePageMeta(pathname: string) {
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const known = routeMeta[path]
    const meta = known ?? notFoundMeta
    const set = (selector: string, attribute: string, value: string) =>
      document.head.querySelector(selector)?.setAttribute(attribute, value)

    document.title = meta.title
    set('meta[name="description"]', 'content', meta.description)
    set('meta[property="og:title"]', 'content', meta.title)
    set('meta[property="og:description"]', 'content', meta.description)

    const siteUrl = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, '')
    if (siteUrl) {
      set('link[rel="canonical"]', 'href', siteUrl + path)
      set('meta[property="og:url"]', 'content', siteUrl + path)
    }

    // Unknown addresses are served with a 200 by the SPA fallback, so ask search engines to skip them.
    const robots = document.head.querySelector('meta[name="robots"]')
    if (known) {
      robots?.remove()
    } else if (!robots) {
      const tag = document.createElement('meta')
      tag.name = 'robots'
      tag.content = 'noindex'
      document.head.append(tag)
    }
  }, [pathname])
}
