import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'
import VideoPlayer from '../../components/VideoPlayer'
import Frame from '../../components/Frame'
import SplitText from '../../components/SplitText'

export default function FilmSection() {
  const root = useRef(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    const q = gsap.utils.selector(root)
    gsap.fromTo(q('.film-clip'),
      { clipPath: 'inset(18% 22% 18% 22% round 10px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 4px)', ease: 'none',
        scrollTrigger: { trigger: q('.film-stage'), start: 'top 85%', end: 'center 55%', scrub: true } })
    gsap.from(q('.film-title .split-inner'), {
      yPercent: 110, stagger: 0.1,
      scrollTrigger: { trigger: q('.film-title'), start: 'top 80%' },
    })
    gsap.from(q('.film-fade'), { opacity: 0, y: 20, stagger: 0.12, scrollTrigger: { trigger: q('.film-title'), start: 'top 75%' } })
  }, { scope: root })

  return (
    <section ref={root} id="film" className="section on-glow scroll-mt-20" aria-labelledby="film-h">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-center">
        <div className="lg:pr-10">
          <h2 id="film-h" className="film-title t-xl">
            <SplitText text={['The last hour', 'on the beach']} />
          </h2>
          <p className="film-fade lede mt-8">Eight seconds of an empty shore at dusk: deck chairs, low cloud, the tide coming in. This is the kind of quiet the open coast collection is built around.</p>
          <div className="film-fade mt-10 flex flex-wrap gap-3">
            <Link to="/destinations/open-coast" className="btn">See the open coast</Link>
          </div>
        </div>
        <Frame className="film-stage p-3 md:p-5 text-[var(--color-slate)] justify-self-center w-full max-w-[30rem]">
          <div className="film-clip">
            <VideoPlayer id="beach-dusk" className="aspect-[9/16] w-full" />
          </div>
        </Frame>
      </div>
    </section>
  )
}
