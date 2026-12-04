import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { experiences } from '../../data/experiences'
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'
import Img from '../../components/Img'

/** Desktop: the section pins and the row of experiences scrolls sideways. Touch: native swipe with snap. */
export default function ExperienceRail() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth
      const tween = gsap.to(track.current, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: () => `+=${distance()}`,
          pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
        },
      })
      // each image drifts inside its frame for depth
      gsap.utils.toArray('.xr-img img', root.current).forEach((img) => {
        gsap.fromTo(img, { xPercent: -8, scale: 1.18 }, {
          xPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.closest('.xr-card'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
      return () => ScrollTrigger.refresh()
    })
  }, { scope: root })

  return (
    <section ref={root} className="relative overflow-hidden on-mist lg:h-[100svh] lg:flex lg:flex-col lg:justify-center py-24 lg:py-0" aria-labelledby="xr-h">
      <div className="wrap lg:absolute lg:top-[calc(var(--header-h)+1.5rem)] lg:inset-x-0 flex items-end justify-between gap-6 mb-10 lg:mb-0">
        <h2 id="xr-h" className="t-lg">Ways to travel</h2>
        <Link to="/experiences" className="t-sm link-line shrink-0">All experiences</Link>
      </div>

      <div className="overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-[var(--gutter)] lg:snap-none [scrollbar-width:none]">
        <ul ref={track} className="flex gap-5 lg:gap-8 w-max px-[var(--gutter)] lg:pt-24 will-change-transform">
          {experiences.map((e) => (
            <li key={e.slug} className="xr-card snap-start w-[78vw] sm:w-[22rem] lg:w-[26rem] shrink-0">
              <Link to={`/experiences#${e.slug}`} className="group block">
                <Img slug={e.image} sizes="(min-width: 1024px) 420px, 78vw" className="xr-img aspect-[4/5] rounded-md" alt="" />
                <h3 className="t-md mt-5 transition-colors group-hover:text-[var(--color-slate)]">{e.title}</h3>
                <p className="mt-2 text-[var(--color-slate)] max-w-[34ch] text-[1rem] leading-snug">{e.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
