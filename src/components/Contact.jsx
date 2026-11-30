import { useState } from 'react'
import { SITE } from '../data.js'

const TYPES = ['Custom website', 'Website redesign', 'Landing page', 'UI/UX design', 'Website optimization', 'Not sure yet']

export default function Contact() {
  const [st, setSt] = useState({ s: 'idle', msg: '' })

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    if (f._gotcha) return setSt({ s: 'sent', msg: 'Thanks. We’ll reply soon.' })
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || f.message.trim().length < 10) {
      return setSt({ s: 'error', msg: 'Add your name, a valid email and a short project description.' })
    }
    if (!SITE.contactEndpoint) {
      return setSt({ s: 'error', msg: `The form isn’t connected yet. Email ${SITE.email} instead.` })
    }
    setSt({ s: 'sending', msg: '' })
    try {
      const r = await fetch(SITE.contactEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f),
      })
      if (!r.ok) throw new Error()
      form.reset(); setSt({ s: 'sent', msg: 'Message sent. We’ll reply by email.' })
    } catch { setSt({ s: 'error', msg: `Your message couldn’t be sent. Email ${SITE.email} directly.` }) }
  }

  return (
    <section id="contact" className="sec dark" aria-labelledby="c-h">
      <div className="wrap contact">
        <div>
          <h2 id="c-h" className="h2 reveal">Tell us about your project.</h2>
          <p className="lede reveal">Share what you do and what you need. We’ll reply with next steps.</p>
          <a className="mail reveal" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        <form className="card-form dark-form reveal" onSubmit={submit} noValidate>
          <label className="field">Name<input name="name" autoComplete="name" required /></label>
          <label className="field">Email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="field">Business name (optional)<input name="business" autoComplete="organization" /></label>
          <label className="field">Project type
            <select name="type" defaultValue={TYPES[0]}>{TYPES.map(t => <option key={t}>{t}</option>)}</select>
          </label>
          <label className="field">Project description<textarea name="message" rows={5} required /></label>
          <input className="hp" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn light-btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p className={`note ${st.s}`} role="status" aria-live="polite">{st.msg}</p>
        </form>
      </div>
    </section>
  )
}
