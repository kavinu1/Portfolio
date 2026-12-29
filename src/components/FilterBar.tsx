interface FilterBarProps {
  label: string
  options: string[]
  /** null means "All". */
  selected: string | null
  onSelect: (option: string | null) => void
}

export function FilterBar({ label, options, selected, onSelect }: FilterBarProps) {
  return (
    <div role="group" aria-label={label} className="mb-8 flex flex-wrap gap-2">
      {[null, ...options].map((option) => {
        const active = option === selected
        return (
          <button
            key={option ?? 'all'}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(option)}
            className={`min-h-9 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              active ? 'border-primary bg-primary text-white' : 'border-field bg-surface text-ink hover:border-link hover:text-link'
            }`}
          >
            {option ?? 'All'}
          </button>
        )
      })}
    </div>
  )
}
