export interface ContactValues {
  name: string
  email: string
  message: string
}

export type ContactField = keyof ContactValues
export type ContactErrors = Partial<Record<ContactField, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const email = values.email.trim()
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!email) errors.email = 'Enter your email address.'
  else if (!EMAIL.test(email)) errors.email = 'Enter an email address like name@example.com.'
  if (values.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

/** Sends the message to Formspree. Rejects if it could not be delivered. */
export async function sendContact(values: ContactValues, honeypot: string): Promise<void> {
  const formId = import.meta.env.VITE_FORMSPREE_ID?.trim()
  if (!formId) throw new Error('VITE_FORMSPREE_ID is not set')
  const response = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...values, _gotcha: honeypot }),
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) throw new Error(`Formspree responded with ${response.status}`)
}
