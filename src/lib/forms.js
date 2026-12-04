/*
  Form delivery. Set VITE_FORM_ENDPOINT (contact) and VITE_NEWSLETTER_ENDPOINT
  (newsletter) in .env to a form-handling service URL that accepts JSON POSTs,
  e.g. a Formspree form URL. These are public form IDs, not secrets.
  Without them, forms validate but report that delivery isn't set up yet.
*/
export const endpoints = {
  contact: import.meta.env.VITE_FORM_ENDPOINT || '',
  newsletter: import.meta.env.VITE_NEWSLETTER_ENDPOINT || import.meta.env.VITE_FORM_ENDPOINT || '',
}

export class NotConfiguredError extends Error {}

export async function submitForm(kind, data) {
  const url = endpoints[kind]
  if (!url) throw new NotConfiguredError('Form delivery is not set up yet.')
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...data, _form: kind }),
  })
  if (!res.ok) throw new Error(`The form service returned ${res.status}.`)
  return true
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
