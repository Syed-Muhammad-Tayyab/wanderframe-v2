import { useId, useState } from 'react'
import { site } from '../data/site'
import { isEmail, NotConfiguredError, submitForm } from '../lib/forms'
import Seo from '../components/Seo'
import Img from '../components/Img'
import Frame from '../components/Frame'
import Magnetic from '../components/Magnetic'

const topics = ['Planning a trip', 'A destination on the site', 'Photography and image credits', 'Something else']

const validate = (v) => {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!isEmail(v.email)) e.email = 'Enter an email address like name@example.com.'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const id = useId()
  const [values, setValues] = useState({ name: '', email: '', topic: topics[0], message: '', website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (errors[e.target.name]) setErrors(validate(next))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.website) return // honeypot: bots fill hidden fields
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`${id}-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setStatus({ state: 'sending', message: '' })
    try {
      const { website: _hp, ...payload } = values
      await submitForm('contact', payload)
      setStatus({ state: 'sent', message: `Message sent. We’ll reply to ${values.email}.` })
      setValues({ name: '', email: '', topic: topics[0], message: '', website: '' })
    } catch (err) {
      setStatus({
        state: 'error',
        message: err instanceof NotConfiguredError
          ? site.contact.email
            ? `The form isn’t connected yet. Email ${site.contact.email} instead.`
            : 'The contact form isn’t connected yet. Please try again later.'
          : 'Your message didn’t send. Check your connection and try again.',
      })
    }
  }

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={`${id}-${name}`}>{label}</label>
      {props.as === 'textarea'
        ? <textarea id={`${id}-${name}`} name={name} className="input" rows={6} value={values[name]} onChange={onChange} aria-invalid={!!errors[name]} aria-describedby={`${id}-${name}-err`} />
        : <input id={`${id}-${name}`} name={name} className="input" value={values[name]} onChange={onChange} aria-invalid={!!errors[name]} aria-describedby={`${id}-${name}-err`} {...props} />}
      <span id={`${id}-${name}-err`} className="field-error">{errors[name]}</span>
    </div>
  )

  const hasDetails = site.contact.email || site.contact.phone || site.contact.address

  return (
    <>
      <Seo title="Contact" description="Send Wanderframe a message about trip planning, destinations or photography." />
      <section className="pt-[calc(var(--header-h)+4rem)] pb-24" aria-labelledby="page-title">
        <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h1 id="page-title" className="t-xl">Write to us</h1>
            <p className="lede mt-6">Questions about a landscape, a photo credit or planning a trip. Every message is read by a person.</p>
            <Frame className="mt-12 p-3 text-[var(--color-slate)] hidden lg:block max-w-md">
              <Img slug="grass-silhouette" sizes="420px" className="aspect-[4/5] rounded-sm" />
            </Frame>
          </div>

          <div>
            <form onSubmit={onSubmit} noValidate className="grid gap-8" aria-describedby={`${id}-status`}>
              {field('name', 'Your name', { autoComplete: 'name', required: true })}
              {field('email', 'Email address', { type: 'email', autoComplete: 'email', inputMode: 'email', required: true })}
              <div className="field">
                <label htmlFor={`${id}-topic`}>Topic</label>
                <select id={`${id}-topic`} name="topic" className="input" value={values.topic} onChange={onChange}>
                  {topics.map((t) => <option key={t} className="text-black">{t}</option>)}
                </select>
              </div>
              {field('message', 'Message', { as: 'textarea' })}
              <div className="hidden" aria-hidden="true">
                <label htmlFor={`${id}-website`}>Leave this empty</label>
                <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <Magnetic><button type="submit" className="btn" disabled={status.state === 'sending'}>{status.state === 'sending' ? 'Sending…' : 'Send message'}</button></Magnetic>
                <p id={`${id}-status`} role="status" className={`t-sm max-w-[40ch] ${status.state === 'error' ? 'text-[#E0735A]' : ''}`}>{status.message}</p>
              </div>
            </form>

            {(hasDetails || site.social.length > 0) && (
              <div className="mt-20 grid gap-8 sm:grid-cols-2 border-t border-[var(--color-ink)]/10 pt-10">
                {site.contact.email && <div><h2 className="t-sm text-[var(--color-slate)]">Email</h2><a className="link-line t-md" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></div>}
                {site.contact.phone && <div><h2 className="t-sm text-[var(--color-slate)]">Phone</h2><a className="link-line t-md" href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>{site.contact.phone}</a></div>}
                {site.contact.address && <div><h2 className="t-sm text-[var(--color-slate)]">Location</h2><p className="mt-1">{site.contact.address}</p></div>}
                {site.social.length > 0 && (
                  <div>
                    <h2 className="t-sm text-[var(--color-slate)]">Elsewhere</h2>
                    <ul className="mt-1 grid gap-1">{site.social.map((s) => <li key={s.href}><a className="link-line" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
