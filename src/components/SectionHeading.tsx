import type { ReactNode } from 'react'

interface SectionHeadingProps {
  title: string
  children?: ReactNode
  /** Use "h1" once, for the page title. */
  as?: 'h1' | 'h2'
}

export function SectionHeading({ title, children, as: Heading = 'h2' }: SectionHeadingProps) {
  const size = Heading === 'h1' ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'
  return (
    <div className={Heading === 'h1' ? 'mb-12' : 'mb-8'}>
      <Heading className={`${size} font-bold tracking-tight`}>{title}</Heading>
      {children && <p className="mt-4 max-w-2xl text-lg text-muted">{children}</p>}
    </div>
  )
}
