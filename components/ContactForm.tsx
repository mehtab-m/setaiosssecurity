'use client'

import { useRef, useState, type FormEvent } from 'react'
import { REQUEST_SERVICES } from '@/lib/content'

/*
  Sample form: it validates in the browser and shows a confirmation, but it
  does not send anything yet. Connect it to a mail service or API route
  before going live (see README).
*/
export default function ContactForm() {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const status = useRef<HTMLDivElement>(null)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const name = String(new FormData(form).get('name') ?? '').trim()
    setSentTo(name || 'there')
    form.reset()
    requestAnimationFrame(() => status.current?.focus())
  }

  return (
    <div className="form-wrap">
      {sentTo ? (
        <div className="notice" role="status" tabIndex={-1} ref={status}>
          <h2>Thank you, {sentTo}.</h2>
          <p>
            On the live site this request goes straight to the Storm Security 300 team. This preview does not send it
            anywhere yet.
          </p>
          <button type="button" className="btn btn--outline" onClick={() => setSentTo(null)}>
            Write another request
          </button>
        </div>
      ) : (
        <form className="form" onSubmit={onSubmit} noValidate>
          <h2 className="h3">Your request</h2>
          <p className="form__hint">Fields marked * are required.</p>

          <div className="field-row">
            <div className="field">
              <label htmlFor="name">Full name *</label>
              <input id="name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="org">Organisation</label>
              <input id="org" name="org" type="text" autoComplete="organization" />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>

          <fieldset className="field">
            <legend>Service needed *</legend>
            <div className="options">
              {REQUEST_SERVICES.map((s, i) => (
                <label key={s.id} className="option">
                  <input type="radio" name="service" value={s.id} required={i === 0} />
                  <span>{s.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field-row">
            <div className="field">
              <label htmlFor="when">Dates</label>
              <input id="when" name="when" type="text" placeholder="e.g. 12–20 March" />
            </div>
            <div className="field">
              <label htmlFor="where">Locations</label>
              <input id="where" name="where" type="text" placeholder="Cities or countries" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="message">About the assignment *</label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              aria-describedby="message-hint"
            />
            <p id="message-hint" className="form__hint">
              Who needs protecting, and anything we should know. Do not include sensitive personal details here.
            </p>
          </div>

          <button type="submit" className="btn btn--primary">
            Send request
          </button>
        </form>
      )}
    </div>
  )
}
