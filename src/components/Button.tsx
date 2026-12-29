import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'secondary'

const styles: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-hover',
  secondary: 'border border-field bg-surface text-ink hover:border-link hover:text-link',
}

const classes = (variant: Variant) =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${styles[variant]}`

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={`${classes(variant)} ${className}`} {...props} />
}

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: Variant
  /** Saves the target instead of opening it. */
  download?: boolean
}

/** A link that looks like a button. Handles internal routes, external sites and downloads. */
export function ButtonLink({ to, children, variant = 'primary', download = false }: ButtonLinkProps) {
  if (download) {
    return (
      <a href={to} download className={classes(variant)}>
        {children}
      </a>
    )
  }
  if (/^https?:/.test(to)) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={classes(variant)}>
        {children}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  }
  return (
    <Link to={to} viewTransition className={classes(variant)}>
      {children}
    </Link>
  )
}
