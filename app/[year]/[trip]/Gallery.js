'use client'
import { useCallback, useEffect, useState } from 'react'

export default function Gallery({ photos }) {
  const [open, setOpen] = useState(null)
  const close = () => setOpen(null)
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length])

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, step])

  const p = open === null ? null : photos[open]
  // Preload the neighbours so next/previous feel instant
  useEffect(() => {
    if (open === null) return
    ;[1, -1].forEach((d) => { new Image().src = photos[(open + d + photos.length) % photos.length].large })
  }, [open, photos])
  return (
    <>
      <div className="grid photos">
        {photos.map((ph, i) => (
          <button key={ph.key} className="thumb" onClick={() => setOpen(i)}>
            <img src={ph.thumb} alt={ph.caption} loading="lazy" />
          </button>
        ))}
      </div>
      {p && (
        <div className="lightbox" onClick={close}>
          <img src={p.large} alt={p.caption} onClick={(e) => e.stopPropagation()} />
          <div className="bar" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => step(-1)} aria-label="Previous">‹</button>
            <span>{open + 1} / {photos.length}</span>
            <button onClick={() => step(1)} aria-label="Next">›</button>
            <a href={p.download} download>Download</a>
            <button onClick={close}>Close</button>
          </div>
        </div>
      )}
    </>
  )
}
