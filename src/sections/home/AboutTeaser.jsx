import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'
import Img from '../../components/Img'
import Frame from '../../components/Frame'

export default function AboutTeaser() {
  const root = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const q = gsap.utils.selector(root)
    gsap.fromTo(q('.at-img'), { clipPath: 'circle(18% at 50% 50%)' }, {
      clipPath: 'circle(75% at 50% 50%)', ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'center 45%', scrub: true },
    })
    gsap.fromTo(q('.at-img img'), { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
  }, { scope: root })

  return (
    <section ref={root} className="section" aria-labelledby="at-h">
      <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <Frame className="p-3 md:p-5 text-[var(--color-slate)]">
          <Img slug="window-to-meadow" sizes="(min-width:1024px) 55vw, 100vw" className="at-img aspect-[10/7] rounded-sm" />
        </Frame>
        <div>
          <h2 id="at-h" className="t-lg max-w-[14ch]">A guide that starts with the view</h2>
          <div className="prose mt-6 text-[var(--color-slate)]">
            <p>Most travel sites start with a map. Wanderframe starts with a feeling: the cold of a lake at dawn, gold larches on a forest road, deer crossing a field at dusk.</p>
            <p>Pick the landscape first. The destinations, seasons and practical advice follow from there.</p>
          </div>
          <Link to="/about" className="btn btn-ghost mt-8">Read about Wanderframe</Link>
        </div>
      </div>
    </section>
  )
}
