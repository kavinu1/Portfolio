import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { CopyButton } from '../components/CopyButton'
import { ContactForm } from '../components/ContactForm'
import { SectionHeading } from '../components/SectionHeading'
import { profile } from '../data/profile'

const channels = [
  {
    label: 'Email',
    text: profile.email,
    href: `mailto:${profile.email}`,
    icon: <Mail aria-hidden="true" className="size-5" />,
  },
  { label: 'LinkedIn', text: profile.linkedin.replace('https://www.', ''), href: profile.linkedin, icon: <LinkedInIcon /> },
  { label: 'GitHub', text: profile.github.replace('https://', ''), href: profile.github, icon: <GitHubIcon /> },
]

export function Contact() {
  return (
    <>
      <SectionHeading as="h1" title="Contact">
        Hiring, or want to talk about DevOps and cloud? Send me a message or use the links here.
      </SectionHeading>
      <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-20">
        <ContactForm />
        <ul className="space-y-6">
          {channels.map(({ label, text, href, icon }) => (
            <li key={label} className="flex gap-4">
              <span className="mt-0.5 text-link">{icon}</span>
              <div className="min-w-0">
                <h2 className="font-semibold">{label}</h2>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="break-all text-link hover:underline"
                >
                  {text}
                </a>
                {label === 'Email' && (
                  <div>
                    <CopyButton text={text} label="Copy email" />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
