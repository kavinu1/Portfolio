import { Link } from 'react-router'

const base = 'inline-block rounded-md bg-tint px-2 py-1 font-mono text-xs'

interface TagListProps {
  items: string[]
  label: string
  /** Items in this list link to the projects that use them. */
  usedInProjects?: string[]
}

export function TagList({ items, label, usedInProjects = [] }: TagListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>
          {usedInProjects.includes(item) ? (
            <Link
              to={`/projects?tech=${encodeURIComponent(item)}`}
              viewTransition
              className={`${base} text-link underline decoration-dotted underline-offset-4 transition-colors hover:bg-primary hover:text-white`}
            >
              {item}
              <span className="sr-only">: see projects</span>
            </Link>
          ) : (
            <span className={base}>{item}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
