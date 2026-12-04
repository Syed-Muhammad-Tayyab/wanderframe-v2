import { useCallback, useEffect, useRef, useState } from 'react'
import { getMedia } from '../lib/media'
import { useLenis } from '../lib/SmoothScroll'
import Img from './Img'

/** Editorial gallery with a keyboard-accessible lightbox. */
export default function Gallery({ slugs, title = 'Gallery' }) {
  const [open, setOpen] = useState(-1)
  const lenis = useLenis()
  const dialog = useRef(null)
  const triggers = useRef([])

  const close = useCallback(() => {
    const i = open
    setOpen(-1)
    setTimeout(() => triggers.current[i]?.focus(), 0)
  }, [open])
  const step = useCallback((d) => setOpen((i) => (i + d + slugs.length) % slugs.length), [slugs.length])

  useEffect(() => {
    if (open < 0) return
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    dialog.current?.querySelector('button')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') {
        const f = dialog.current.querySelectorAll('button')
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); lenis?.start(); document.documentElement.style.overflow = '' }
  }, [open, close, step, lenis])

  // layout rhythm: a wide lead image, then pairs
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-6" aria-label={title}>
        {slugs.map((s, i) => {
          const m = getMedia(s)
          const span = i === 0 ? 'md:col-span-4 md:row-span-2' : i % 3 === 0 ? 'md:col-span-3' : 'md:col-span-2'
          const aspect = i === 0 ? 'aspect-[4/5] md:aspect-auto md:h-full' : 'aspect-[4/5]'
          return (
            <li key={s} className={span}>
              <button
                ref={(el) => (triggers.current[i] = el)}
                className="group block w-full h-full text-left"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${m.alt}`}
              >
                <Img slug={s} sizes={i === 0 ? '(min-width:768px) 66vw, 100vw' : '(min-width:768px) 33vw, 100vw'} className={`reveal-img ${aspect} rounded-sm`} imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
              </button>
            </li>
          )
        })}
      </ul>

      {open >= 0 && (
        <div ref={dialog} role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[90] bg-white/97 flex flex-col" data-lenis-prevent>
          <div className="flex items-center justify-between p-4 md:p-6 gap-4">
            <p className="t-sm" aria-live="polite">{open + 1} of {slugs.length}</p>
            <button className="chip" onClick={close}>Close</button>
          </div>
          <div className="flex-1 min-h-0 relative px-4 md:px-20">
            <Img key={slugs[open]} slug={slugs[open]} sizes="100vw" className="w-full h-full !bg-transparent" imgStyle={{ objectFit: 'contain' }} style={{ backgroundImage: 'none' }} />
            <button className="chip absolute left-4 top-1/2 -translate-y-1/2 !bg-white shadow-md" onClick={() => step(-1)} aria-label="Previous photo">Prev</button>
            <button className="chip absolute right-4 top-1/2 -translate-y-1/2 !bg-white shadow-md" onClick={() => step(1)} aria-label="Next photo">Next</button>
          </div>
          <div className="p-4 md:p-6 grid gap-1">
            <p className="t-sm">{getMedia(slugs[open]).alt}</p>
            <p className="t-note">Photo: {getMedia(slugs[open]).credit}</p>
          </div>
        </div>
      )}
    </>
  )
}
