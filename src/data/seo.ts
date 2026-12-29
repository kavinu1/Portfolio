import type { PageMeta } from '../types'
import { profile } from './profile.ts'
import { projects } from './projects.ts'

const page = (title: string, description: string): PageMeta => ({
  title: `${title} | ${profile.name}`,
  description,
})

export const notFoundMeta = page('Page not found', 'This page does not exist.')

/** Every public URL and its metadata. The app uses it at runtime and vite.config.ts uses it at build time. */
export const routeMeta: Record<string, PageMeta> = {
  '/': {
    title: `${profile.name} | ${profile.title}`,
    description: profile.summary,
  },
  '/journey': page('Journey', 'My path into DevOps and cloud: education, training, certifications and first role.'),
  '/experience': page('Experience', 'My DevOps and cloud platforms work, with achievements and the tools behind them.'),
  '/projects': page('Projects', 'Container monitoring, CI/CD and full-stack projects, with architecture and source code.'),
  '/certifications': page('Certifications', 'AWS and Microsoft certifications and DevOps training, with links to verify them.'),
  '/contact': page('Contact', 'Get in touch about DevOps and cloud engineering roles and projects.'),
  ...Object.fromEntries(projects.map((p) => [`/projects/${p.slug}`, page(p.title, p.tagline)])),
}
