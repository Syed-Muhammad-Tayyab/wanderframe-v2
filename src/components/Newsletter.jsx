import { useId, useState } from 'react'
import { isEmail, NotConfiguredError, submitForm } from '../lib/forms'
import Magnetic from './Magnetic'

export default function Newsletter() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [state, setState] = useState({ status: 'idle', message: '' })
  const [touched, setTouched] = useState(false)
  const invalid = touched && !isEmail(email)

  const onSubmit = async (e) => {
    e.preventDefault()
    setTouched(true)
    if (!isEmail(email)) return
    setState({ status: 'sending', message: '' })
    try {
      await submitForm('newsletter', { email })
      setState({ status: 'done', message: 'Subscribed. The next seasonal letter will reach you at ' + email + '.' })
      setEmail(''); setTouched(false)
    } catch (err) {
      setState({
        status: 'error',
        message: err instanceof NotConfiguredError
          ? 'Sign-ups aren’t connected yet. Please check back soon.'
          : 'Your sign-up didn’t go through. Check your connection and try again.',
      })
    }
  }

  return (
    <section className="on-mist section" aria-labelledby={`${id}-h`}>
      <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <h2 id={`${id}-h`} className="t-xl">One letter<br />each season.</h2>
          <p className="lede mt-6">Where the light is good right now, what’s worth booking early and a few new photographs. Four emails a year.</p>
        </div>
        <form onSubmit={onSubmit} noValidate className="grid gap-6">
          <div className="field">
            <label htmlFor={`${id}-email`}>Email address</label>
            <input
              id={`${id}-email`} className="input t-md" type="email" autoComplete="email" inputMode="email"
              value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)}
              aria-invalid={invalid} aria-describedby={`${id}-err ${id}-status`} required
            />
            <span id={`${id}-err`} className="field-error" aria-live="polite">{invalid ? 'Enter an email address like name@example.com.' : ''}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Magnetic>
              <button type="submit" className="btn" disabled={state.status === 'sending'}>
                {state.status === 'sending' ? 'Subscribing…' : 'Subscribe'}
              </button>
            </Magnetic>
            <p id={`${id}-status`} role="status" className="t-sm max-w-[36ch]">{state.message}</p>
          </div>
        </form>
      </div>
    </section>
  )
}
