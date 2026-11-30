import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase.js'

const clientId = () => {
  try {
    let id = localStorage.getItem('fl_client')
    if (!id) { id = crypto.randomUUID(); localStorage.setItem('fl_client', id) }
    return id
  } catch { return crypto.randomUUID() }
}

function Stars({ value, size = 18 }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(n => (
        <svg key={n} width={size} height={size} viewBox="0 0 24 24" className={n <= value ? 'on' : ''} aria-hidden="true">
          <path d="m12 2.8 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.7l-5.8 3.1 1.1-6.5L2.6 9.7l6.5-.9z" />
        </svg>
      ))}
    </span>
  )
}

export default function Reviews() {
  const [list, setList] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [state, setState] = useState({ s: 'idle', msg: '' })
  const opened = useRef(Date.now())

  useEffect(() => {
    if (!supabase) { setLoaded(true); return }
    supabase.from('reviews').select('id,created_at,name,rating,body').order('created_at', { ascending: false }).limit(12)
      .then(({ data }) => { setList(data || []); setLoaded(true) })
  }, [])

  const avg = list.length ? list.reduce((a, r) => a + r.rating, 0) / list.length : 0

  async function submit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') || '').trim()
    const body = String(f.get('body') || '').trim()
    if (f.get('website')) return setState({ s: 'sent', msg: 'Thanks for your review.' }) // honeypot: pretend success
    if (!rating) return setState({ s: 'error', msg: 'Choose a star rating first.' })
    if (!name) return setState({ s: 'error', msg: 'Enter the name to show with your review.' })
    if (body.length < 10) return setState({ s: 'error', msg: 'Write at least 10 characters.' })
    if (Date.now() - opened.current < 4000) return setState({ s: 'error', msg: 'Please take a moment to write your review.' })
    setState({ s: 'sending', msg: '' })
    const { error } = await supabase.from('reviews').insert({ name: name.slice(0, 60), rating, body: body.slice(0, 1000), client_id: clientId() })
    if (error) {
      const limited = /rate_limited/.test(error.message)
      return setState({ s: 'error', msg: limited ? 'A review was already sent from this browser recently. Please try again tomorrow.' : 'Your review couldn’t be sent. Try again in a moment.' })
    }
    e.currentTarget.reset(); setRating(0)
    setState({ s: 'sent', msg: 'Thanks. Your review will appear once it has been approved.' })
  }

  return (
    <section id="reviews" className="sec light" aria-labelledby="rev-h">
      <div className="wrap">
        <h2 id="rev-h" className="h2 reveal">Client reviews</h2>
        <p className="lede reveal">Worked with us? Leave a rating. Reviews are checked before they’re published.</p>
        <div className="rev-grid">
          <div className="rev-list">
            {list.length > 0 && (
              <p className="rev-sum reveal"><strong>{avg.toFixed(1)}</strong> <Stars value={Math.round(avg)} /> <span>{list.length} review{list.length > 1 ? 's' : ''}</span></p>
            )}
            {loaded && list.length === 0 && (
              <div className="empty reveal">
                <Stars value={0} size={26} />
                <h3>No reviews yet</h3>
                <p>Be the first to share your experience with Foldline Studio.</p>
              </div>
            )}
            {list.map((r, i) => (
              <figure key={r.id} className="review reveal" style={{ '--i': i }}>
                <Stars value={r.rating} />
                <blockquote>{r.body}</blockquote>
                <figcaption>{r.name}</figcaption>
              </figure>
            ))}
          </div>

          <form className="card-form reveal" onSubmit={submit} noValidate>
            <h3>Leave a review</h3>
            <fieldset className="rate" onMouseLeave={() => setHover(0)}>
              <legend>Your rating</legend>
              {[1, 2, 3, 4, 5].map(n => (
                <label key={n} onMouseEnter={() => setHover(n)}>
                  <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} />
                  <svg width="30" height="30" viewBox="0 0 24 24" className={n <= (hover || rating) ? 'on' : ''}>
                    <title>{n} star{n > 1 ? 's' : ''}</title>
                    <path d="m12 2.8 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.7l-5.8 3.1 1.1-6.5L2.6 9.7l6.5-.9z" />
                  </svg>
                </label>
              ))}
            </fieldset>
            <label className="field">Name shown with your review
              <input name="name" maxLength={60} autoComplete="name" required />
            </label>
            <label className="field">Your review
              <textarea name="body" rows={5} minLength={10} maxLength={1000} required />
            </label>
            <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="btn solid" disabled={!supabase || state.s === 'sending'}>{state.s === 'sending' ? 'Sending…' : 'Submit review'}</button>
            {!supabase && <p className="note">Reviews aren’t connected yet. Add your Supabase keys to enable submissions.</p>}
            <p className={`note ${state.s}`} role="status" aria-live="polite">{state.msg}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
