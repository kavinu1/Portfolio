import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { profile } from './src/data/profile.ts'
import { routeMeta } from './src/data/seo.ts'
import type { PageMeta } from './src/types/index.ts'

const MARKER = '<!--seo-->'

const escapeHtml = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

/** Only this site's own code may run. The one inline script, which sets the theme, is allowed by its hash. */
function contentSecurityPolicy(html: string): string {
  const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
    ([, code = '']) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`,
  )
  const policy = [
    "default-src 'self'",
    // The Cloudflare hosts are for its optional, cookie-free Web Analytics.
    `script-src 'self' ${hashes.join(' ')} https://static.cloudflareinsights.com`,
    "connect-src 'self' https://formspree.io https://cloudflareinsights.com",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')
  return `<meta http-equiv="Content-Security-Policy" content="${policy}" />`
}

/** Tells search engines who this site is about. */
function personData(siteUrl: string): string {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    description: profile.summary,
    url: siteUrl || undefined,
    sameAs: [profile.linkedin, profile.github],
  }
  return `<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</script>`
}

function sitemap(siteUrl: string): string {
  const urls = Object.keys(routeMeta).map((path) => `  <url><loc>${escapeHtml(siteUrl + path)}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
}

function renderTags(path: string, meta: PageMeta, siteUrl: string): string {
  const title = escapeHtml(meta.title)
  const description = escapeHtml(meta.description)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(profile.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  // These need an absolute address, so they are only added when VITE_SITE_URL is set.
  if (siteUrl) {
    tags.push(
      `<link rel="canonical" href="${siteUrl}${path}" />`,
      `<meta property="og:url" content="${siteUrl}${path}" />`,
      `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${escapeHtml(`${profile.name}, ${profile.title}`)}" />`,
    )
  }
  return tags.join('\n    ')
}

/**
 * Link previews (LinkedIn, Slack) do not run JavaScript, so each route gets its own
 * HTML file with the right tags. The page itself is still the same single-page app.
 */
function seo(siteUrl: string): Plugin {
  let outDir = 'dist'
  let serving = false
  return {
    name: 'portfolio-seo',
    configResolved(config) {
      outDir = config.build.outDir
      serving = config.command === 'serve'
    },
    transformIndexHtml(html) {
      const home = routeMeta['/']
      return serving && home ? html.replace(MARKER, renderTags('/', home, siteUrl)) : html
    },
    async closeBundle() {
      if (serving) return
      const template = await readFile(join(outDir, 'index.html'), 'utf8')
      if (!template.includes(MARKER)) throw new Error(`${MARKER} is missing from index.html`)
      const policy = contentSecurityPolicy(template)
      await Promise.all(
        Object.entries(routeMeta).map(async ([path, meta]) => {
          // /journey becomes journey.html, which Cloudflare Pages serves without a redirect.
          const file = join(outDir, path === '/' ? 'index.html' : `${path}.html`)
          await mkdir(dirname(file), { recursive: true })
          await writeFile(file, template.replace(MARKER, () => [policy, renderTags(path, meta, siteUrl), ...(path === '/' ? [personData(siteUrl)] : [])].join('\n    ')))
        }),
      )
      if (siteUrl) {
        await writeFile(join(outDir, 'sitemap.xml'), sitemap(siteUrl))
        await appendFile(join(outDir, 'robots.txt'), `\nSitemap: ${siteUrl}/sitemap.xml\n`)
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL ?? '').replace(/\/+$/, '')
  const hasResume = existsSync(join('public', profile.resumePath))
  if (!hasResume) console.warn(`public${profile.resumePath} is missing, so the home page shows "Contact me" instead of "Download resume".`)
  return {
    plugins: [react(), tailwindcss(), seo(siteUrl)],
    define: { __HAS_RESUME__: JSON.stringify(hasResume) },
  }
})
