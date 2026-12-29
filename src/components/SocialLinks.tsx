import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const items = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: <Mail aria-hidden="true" className="size-5" /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedInIcon /> },
  { label: 'GitHub', href: profile.github, icon: <GitHubIcon /> },
]

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1">
      {items.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-link"
          >
            {icon}
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}
