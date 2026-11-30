import { useEffect, useRef, useState } from 'react'

export function Browser({ url, children, className = '' }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{url}</span></div>
      <div className="browser-body">{children}</div>
    </div>
  )
}

// Renders a live, non-interactive preview of a real site, scaled to fit its container.
export function LiveFrame({ src, title }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0.4)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1280))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} className="live" style={{ '--s': scale }}>
      <iframe src={src} title={title} loading="lazy" tabIndex={-1} aria-hidden="true" />
    </div>
  )
}
