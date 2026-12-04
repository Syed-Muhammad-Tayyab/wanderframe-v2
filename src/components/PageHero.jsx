import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import Img from './Img'
import SplitText from './SplitText'

/** Inner-page opener: large title over a full-bleed photograph that settles in and drifts on scroll. */
export default function PageHero({ title, intro, image, children, height = 'h-[82svh]' }) {
  const root = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const q = gsap.utils.selector(root)
    const tl = gsap.timeline({ delay: 0.35 })
    tl.fromTo(q('.ph-media'), { clipPath: 'inset(8% 6% 8% 6%)', scale: 1.12 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.8, ease: 'expo.inOut' })
      .from(q('.ph-title .split-inner'), { yPercent: 115, stagger: 0.1, duration: 1.3 }, 0.6)
      .from(q('.ph-fade'), { opacity: 0, y: 16, duration: 1 }, 1)
    gsap.to(q('.ph-media img'), { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
  }, { scope: root })

  return (
    <section ref={root} className={`relative text-white ${height} min-h-[520px] overflow-hidden`} aria-labelledby="page-title">
      <Img slug={image} priority sizes="100vw" className="ph-media absolute inset-0 w-full h-full" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgb(19 32 45 / .5) 0%, rgb(19 32 45 / .05) 35%, rgb(19 32 45 / .8) 100%)' }} />
      <div className="relative h-full wrap flex flex-col justify-end pb-14">
        <h1 id="page-title" className="ph-title t-xl max-w-[14ch]"><SplitText text={title} /></h1>
        {intro && <p className="ph-fade lede mt-6">{intro}</p>}
        {children && <div className="ph-fade mt-6">{children}</div>}
      </div>
    </section>
  )
}
