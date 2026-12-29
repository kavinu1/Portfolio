import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { profile } from '../data/profile'
import { sendContact, validateContact, type ContactErrors, type ContactField, type ContactValues } from '../lib/contact'
import { Button } from './Button'

type Status = 'idle' | 'loading' | 'success' | 'error'

const empty: ContactValues = { name: '', email: '', message: '' }
const fieldOrder: ContactField[] = ['name', 'email', 'message']
const labels: Record<ContactField, string> = { name: 'Name', email: 'Email', message: 'Message' }

export function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const form = useRef<HTMLFormElement>(null)
  const success = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'success') success.current?.focus()
  }, [status])

  const update = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    // Once a field has an error, re-check it as the visitor types so it clears when fixed.
    if (errors[field]) setErrors({ ...errors, [field]: validateContact(next)[field] })
  }

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'loading') return
    const found = validateContact(values)
    setErrors(found)
    const firstInvalid = fieldOrder.find((field) => found[field])
    if (firstInvalid) {
      setStatus('idle')
      form.current?.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus()
      return
    }
    const honeypot = new FormData(event.currentTarget).get('_gotcha')
    setStatus('loading')
    try {
      await sendContact(values, typeof honeypot === 'string' ? honeypot : '')
      setValues(empty)
      setStatus('success')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div ref={success} tabIndex={-1} role="status" className="rounded-xl border border-line bg-surface p-8 outline-none">
        <CircleCheck aria-hidden="true" className="size-8 text-link" />
        <h2 className="mt-4 text-xl font-semibold">Message sent</h2>
        <p className="mt-2 mb-6 text-muted">Thanks for getting in touch. I’ll reply to the email address you gave.</p>
        <Button variant="secondary" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    )
  }

  const fieldProps = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    required: true,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    onChange: (event: { target: { value: string } }) => update(field, event.target.value),
    className: `block w-full rounded-lg border bg-surface px-4 py-3 text-base ${errors[field] ? 'border-danger' : 'border-field'}`,
  })

  return (
    <form ref={form} noValidate onSubmit={submit} className="space-y-6">
      {fieldOrder.map((field) => (
        <div key={field}>
          <label htmlFor={`contact-${field}`} className="mb-2 block font-semibold">
            {labels[field]}
          </label>
          {field === 'message' ? (
            <textarea rows={6} {...fieldProps(field)} />
          ) : (
            <input type={field === 'email' ? 'email' : 'text'} autoComplete={field} {...fieldProps(field)} />
          )}
          {errors[field] && (
            <p id={`contact-${field}-error`} className="mt-2 text-sm text-danger">
              {errors[field]}
            </p>
          )}
        </div>
      ))}
      {/* Spam trap: people never see it, and Formspree discards messages that fill it in. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {status === 'error' && (
        <p role="alert" className="flex gap-3 rounded-lg border border-danger p-4 text-danger">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <span>
            Your message wasn’t sent. Try again, or email me at{' '}
            <a href={`mailto:${profile.email}`} className="font-semibold break-all underline">
              {profile.email}
            </a>
            .
          </span>
        </p>
      )}
      <Button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto">
        {status === 'loading' && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
        {status === 'loading' ? 'Sending' : 'Send message'}
      </Button>
      <p role="status" className="sr-only">
        {status === 'loading' ? 'Sending your message' : ''}
      </p>
    </form>
  )
}
