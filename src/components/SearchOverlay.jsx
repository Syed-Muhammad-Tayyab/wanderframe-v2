import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { search, suggestions } from '../lib/search'
import Img from './Img'

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('')
  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const id = useId()
  const results = search(q)

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    setTimeout(() => inputRef.current?.focus(), 50)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll('a,button,input')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Search Wanderframe"
      className="fixed inset-0 z-[80] overflow-y-auto"
      style={{ background: 'rgb(255 255 255 / .96)', backdropFilter: 'blur(10px)' }}
      data-lenis-prevent
    >
      <div className="wrap pt-28 pb-16">
        <div className="flex items-start justify-between gap-6">
          <label htmlFor={id} className="t-md">Search destinations, experiences and the guide</label>
          <button className="btn btn-ghost !py-2 !px-4" onClick={onClose}>Close</button>
        </div>
        <input
          id={id}
          ref={inputRef}
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try ‘lake’ or ‘autumn’"
          autoComplete="off"
          className="input t-xl mt-8 !border-b-2"
          style={{ fontFamily: 'var(--font-display)' }}
          aria-describedby={`${id}-status`}
        />
        <p id={`${id}-status`} className="t-note mt-4" aria-live="polite">
          {q.trim() ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Start typing to search.'}
        </p>

        {!q.trim() && (
          <div className="mt-6 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>
            ))}
          </div>
        )}

        {q.trim() && results.length === 0 && (
          <p className="mt-10 lede">Nothing matches “{q}”. Try a landscape, a season or an activity, like “forest”, “summer” or “swimming”.</p>
        )}

        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {results.map((r) => (
            <li key={r.to}>
              <Link to={r.to} onClick={onClose} className="group flex items-center gap-5 p-3 -m-3 rounded-lg hover:bg-[var(--color-cloud)]">
                <Img slug={r.image} sizes="96px" className="w-20 h-20 shrink-0 rounded-md" />
                <span>
                  <span className="t-note block">{r.type}</span>
                  <span className="t-md block group-hover:text-[var(--color-accent)] transition-colors">{r.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
