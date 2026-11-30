import { useEffect, useState } from 'react'
import { SITE, NAV, SERVICES, WHY, STEPS, FAQS } from './data.js'
import { Browser, LiveFrame } from './components/Frame.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'))
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  })
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    const k = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <header className={`nav ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <div className="nav-in">
        <a href="#home" className="brand" aria-label={`${SITE.name} home`}><span className="mark" aria-hidden="true" />{SITE.name}</a>
        <nav id="menu" aria-label="Main" className="links">
          {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <a href="#contact" className="btn light-btn sm" onClick={() => setOpen(false)}>Let’s Talk</a>
        </nav>
        <button className="burger" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero dark">
      <div className="glow" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div>
          <h1 className="rise" style={{ '--d': 0 }}>Websites that make small businesses look as good as they are.</h1>
          <p className="lede rise" style={{ '--d': 1 }}>We design and build fast, responsive, custom websites for entrepreneurs and local businesses that want to be taken seriously online.</p>
          <div className="cta rise" style={{ '--d': 2 }}>
            <a className="btn light-btn" href="#contact">Start Your Project</a>
            <a className="btn ghost" href="#work">Explore Our Work</a>
          </div>
        </div>
        <div className="stack rise" style={{ '--d': 3 }} aria-hidden="true">
          <Browser url="apex-auto-detailing" className="b1"><LiveFrame src={SITE.apexUrl} title="" /></Browser>
          <Browser url="concept-cafe" className="b2"><Concept kind="cafe" /></Browser>
          <Browser url="concept-studio" className="b3"><Concept kind="studio" /></Browser>
        </div>
      </div>
    </section>
  )
}

function Concept({ kind }) {
  return kind === 'cafe' ? (
    <div className="cn cafe"><b>Morning Table</b><span>Bakery &amp; café</span><i /><i /><i /></div>
  ) : (
    <div className="cn studio"><b>Atelier Nine</b><span>Interior studio</span><div><i /><i /></div></div>
  )
}

function Work() {
  return (
    <section id="work" className="sec light" aria-labelledby="w-h">
      <div className="wrap">
        <h2 id="w-h" className="h2 reveal">Selected work</h2>
        <article className="feature reveal">
          <a className="shot" href={SITE.apexUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Apex Auto Detailing website">
            <Browser url="jjgstudio.github.io/apex-auto-detailing"><LiveFrame src={SITE.apexUrl} title="Apex Auto Detailing homepage preview" /></Browser>
          </a>
          <div className="feature-copy">
            <p className="tag">Auto detailing</p>
            <h3>Apex Auto Detailing</h3>
            <p>A responsive website for an auto detailing business, built to present services clearly and make it easy to get in touch.</p>
            <ul className="chips"><li>Services</li><li>Photo gallery</li><li>Testimonials</li><li>Contact details</li><li>Responsive</li><li>React</li></ul>
            <a className="btn solid" href={SITE.apexUrl} target="_blank" rel="noopener noreferrer">View website</a>
          </div>
        </article>
        <div className="concepts">
          {[['cafe', 'Morning Table', 'Bakery & café'], ['studio', 'Atelier Nine', 'Interior studio']].map(([k, t, c], i) => (
            <article key={k} className="concept reveal" style={{ '--i': i }}>
              <Browser url={`concept-${k}`}><Concept kind={k} /></Browser>
              <p className="tag">Concept project · not a real client</p>
              <h3>{t}</h3><p>{c}: a design demonstration showing layout and style direction.</p>
            </article>
          ))}
          <article className="concept slot reveal" style={{ '--i': 2 }}>
            <div className="slot-in"><p>Your project could be here.</p><a href="#contact">Start a project</a></div>
          </article>
        </div>
      </div>
    </section>
  )
}

const Services = () => (
  <section id="services" className="sec dark" aria-labelledby="s-h">
    <div className="wrap">
      <h2 id="s-h" className="h2 reveal">Everything your website needs, designed together.</h2>
      <div className="svc">
        {SERVICES.map(([t, d], i) => (
          <article key={t} className="reveal" style={{ '--i': i }}><h3>{t}</h3><p>{d}</p></article>
        ))}
      </div>
    </div>
  </section>
)

const Why = () => (
  <section className="sec light" aria-labelledby="y-h">
    <div className="wrap why">
      <h2 id="y-h" className="h2 reveal">Why work with us</h2>
      <dl>
        {WHY.map(([t, d], i) => <div key={t} className="reveal" style={{ '--i': i }}><dt>{t}</dt><dd>{d}</dd></div>)}
      </dl>
    </div>
  </section>
)

const Process = () => (
  <section id="process" className="sec dark" aria-labelledby="p-h">
    <div className="wrap">
      <h2 id="p-h" className="h2 reveal">How a project works</h2>
      <ol className="steps">
        {STEPS.map(([n, t, d], i) => (
          <li key={n} className="reveal" style={{ '--i': i }}><span className="num">{n}</span><h3>{t}</h3><p>{d}</p></li>
        ))}
      </ol>
    </div>
  </section>
)

function FAQ() {
  const [o, setO] = useState(0)
  return (
    <section className="sec light" aria-labelledby="f-h">
      <div className="wrap faq">
        <h2 id="f-h" className="h2 reveal">Questions, answered</h2>
        <div>
          {FAQS.map(([q, a], i) => (
            <div key={q} className={`qa ${o === i ? 'open' : ''}`}>
              <h3><button aria-expanded={o === i} aria-controls={`a${i}`} onClick={() => setO(o === i ? -1 : i)}>{q}<span aria-hidden="true" /></button></h3>
              <div id={`a${i}`} className="ans" role="region"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Footer = () => (
  <footer className="foot dark">
    <div className="wrap foot-grid">
      <div><a href="#home" className="brand"><span className="mark" aria-hidden="true" />{SITE.name}</a><p>Websites designed to move your business forward.</p></div>
      <nav aria-label="Footer"><h4>Explore</h4>{NAV.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
      <nav aria-label="Services"><h4>Services</h4>{SERVICES.map(([t]) => <a key={t} href="#services">{t}</a>)}</nav>
      <div><h4>Contact</h4><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
    </div>
    <p className="wrap copy">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
  </footer>
)

export default function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 700); return () => clearTimeout(t) }, [])
  useReveal()
  return (
    <div className={ready ? 'ready' : ''}>
      <div className="curtain" aria-hidden="true"><span className="mark" /></div>
      <a className="skip" href="#work">Skip to content</a>
      <Nav />
      <main><Hero /><Work /><Services /><Why /><Process /><Reviews /><FAQ /><Contact /></main>
      <Footer />
    </div>
  )
}
