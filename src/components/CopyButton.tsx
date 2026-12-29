import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

/** Copies text. The email link needs a mail app, and many people read mail in a browser tab instead. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = window.setTimeout(() => setState('idle'), 2500)
    return () => window.clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const Icon = state === 'copied' ? Check : Copy
  return (
    <>
      <button
        type="button"
        onClick={() => void copy()}
        className="mt-2 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-field bg-surface px-3 text-sm font-medium transition-colors hover:border-link hover:text-link"
      >
        <Icon aria-hidden="true" className="size-4" />
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Select it to copy' : label}
      </button>
      <span role="status" className="sr-only">
        {state === 'copied' ? 'Copied to clipboard' : state === 'failed' ? 'Copying is blocked in this browser' : ''}
      </span>
    </>
  )
}
