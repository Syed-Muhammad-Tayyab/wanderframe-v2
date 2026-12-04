import { useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import Logo from './Logo'
import { site } from '../data/site'

/** First-visit intro: viewfinder corners close in on the wordmark, then the panel lifts away. */
export default function Loader() {
  const [done, setDone] = useState(() => prefersReducedMotion() || sessionStorageGet('wf-intro'))
  const ref = useRef(null)

  useGSAP(() => {
    if (done || !ref.current) return
    const q = gsap.utils.selector(ref)
    const tl = gsap.timeline({
      onComplete: () => { sessionStorageSet('wf-intro', '1'); setDone(true) },
    })
    tl.from(q('.ld-frame'), { scale: 1.9, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .from(q('.ld-word .split-inner'), { yPercent: 110, duration: 0.9 }, '-=0.7')
      .to(q('.ld-frame'), { scale: 0.92, duration: 0.5, ease: 'power2.inOut' }, '+=0.15')
      .to(ref.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=0.1')
    // Never block the page for long, even if something stalls.
    const safety = setTimeout(() => tl.progress(1), 4000)
    return () => clearTimeout(safety)
  }, [done])

  if (done) return null
  return (
    <div ref={ref} className="fixed inset-0 z-[100] grid place-items-center bg-white" style={{ clipPath: 'inset(0 0 0% 0)' }} aria-hidden="true">
      <div className="ld-frame frame px-10 py-8 text-[var(--color-ink)]">
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        <div className="ld-word brand !text-3xl">
          <span className="w-9 h-9 inline-block"><Logo /></span>
          <span className="split-line"><span className="split-inner">{site.name}</span></span>
        </div>
      </div>
    </div>
  )
}

function sessionStorageGet(k) { try { return sessionStorage.getItem(k) } catch { return null } }
function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v) } catch { /* private mode */ } }
