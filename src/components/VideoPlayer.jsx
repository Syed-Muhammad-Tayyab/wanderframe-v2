import { useEffect, useRef, useState } from 'react'
import { video as videos } from '../lib/media'
import { prefersReducedMotion } from '../lib/gsap'

/**
 * Muted, looping clip that plays only while on screen (saves battery and data),
 * with an accessible play/pause control. Never autoplays for reduced-motion users.
 */
export default function VideoPlayer({ id = 'beach-dusk', className = '', label }) {
  const v = videos[id]
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState(prefersReducedMotion())
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) el.play().catch(() => setPlaying(false))
      else el.pause()
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [userPaused])

  const toggle = () => {
    const el = ref.current
    if (el.paused) { setUserPaused(false); el.play().catch(() => setFailed(true)) }
    else { setUserPaused(true); el.pause() }
  }

  return (
    <div className={`relative overflow-hidden bg-[var(--color-cloud)] ${className}`}>
      <video
        ref={ref}
        className="w-full h-full object-cover"
        muted loop playsInline preload="metadata"
        poster={v.poster}
        aria-label={label || v.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      >
        {v.sources.map((s) => <source key={s.src} src={s.src} type={s.type} media={s.media} />)}
      </video>
      <button
        onClick={toggle}
        className="absolute left-4 bottom-4 chip !bg-[rgb(19_32_45/.55)] !text-[var(--color-paper)] backdrop-blur-md"
        aria-pressed={playing}
        aria-label={playing ? 'Pause video' : 'Play video'}
      >
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" fill="currentColor" /><rect x="8.5" y="1" width="3.5" height="12" fill="currentColor" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1l10 6-10 6z" fill="currentColor" /></svg>
        )}
        <span className="ml-2">{playing ? 'Pause' : 'Play'}</span>
      </button>
      <span className="absolute right-4 bottom-5 t-note text-[var(--color-paper)]">No sound</span>
      {failed && <p role="alert" className="absolute inset-x-4 top-4 t-sm bg-[var(--color-ink)] text-white p-3 rounded">This video can’t play in your browser. The still image shows the same scene.</p>}
    </div>
  )
}
