import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'
import { useMediaQuery } from '../../lib/useMedia'
import { asset, video } from '../../lib/media'
import Img from '../../components/Img'
import SplitText from '../../components/SplitText'
import Magnetic from '../../components/Magnetic'

export default function Hero() {
  const root = useRef(null)
  const isMobile = useMediaQuery('(max-width: 767px)')
  const v = video['beach-dusk']

  useGSAP(() => {
    const reduce = prefersReducedMotion()
    const q = gsap.utils.selector(root)
    let seen = null
    try { seen = sessionStorage.getItem('wf-intro') } catch { /* storage blocked */ }
    const intro = seen ? 0.2 : 2.2 // wait for the loader on first visit

    if (!reduce) {
      const tl = gsap.timeline({ delay: intro })
      tl.fromTo(q('.hero-media'), { scale: 1.18 }, { scale: 1, duration: 2.6, ease: 'expo.out' })
        .fromTo(q('.hero-frame'), { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: 'expo.inOut' }, 0)
        .from(q('.hero-title .split-inner'), { yPercent: 115, stagger: 0.12, duration: 1.4 }, 0.35)
        .from(q('.hero-fade'), { opacity: 0, y: 24, stagger: 0.1, duration: 1.2 }, 0.9)

      // scroll: media drifts slower than the page, headline lifts and fades
      gsap.to(q('.hero-parallax'), {
        yPercent: 18, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(q('.hero-copy'), {
        yPercent: -30, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: '70% top', scrub: true },
      })
    }
  }, { scope: root, dependencies: [isMobile] })

  return (
    <section ref={root} className="relative h-[100svh] min-h-[620px] overflow-hidden text-white" aria-labelledby="hero-title" style={{ '--frame-inset': 'clamp(0.9rem, 2.4vw, 2.25rem)' }}>
      <div className="hero-parallax absolute inset-0 will-change-transform">
        <div className="hero-media absolute inset-0 will-change-transform">
          {isMobile ? (
            <video
              className="w-full h-full object-cover"
              autoPlay={!prefersReducedMotion()} muted loop playsInline preload="metadata"
              poster={v.poster} aria-label={v.alt}
            >
              <source src={asset('/media/video/beach-dusk-720.webm')} type="video/webm" />
              <source src={asset('/media/video/beach-dusk-720.mp4')} type="video/mp4" />
            </video>
          ) : (
            <Img slug="mountain-cloud-summit" priority sizes="100vw" className="w-full h-full" />
          )}
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgb(19 32 45 / .4) 0%, rgb(19 32 45 / 0) 28%, rgb(19 32 45 / .15) 55%, rgb(19 32 45 / .85) 100%)' }} />

      {/* viewfinder that tightens on load */}
      <div className="hero-frame frame absolute pointer-events-none z-[2]" style={{ inset: 'calc(var(--header-h) + 0.25rem) var(--frame-inset) var(--frame-inset)' }} aria-hidden="true">
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
      </div>

      <div className="hero-copy relative z-[3] h-full wrap flex flex-col justify-end pb-[clamp(3.5rem,9vh,7rem)]">
        <h1 id="hero-title" className="hero-title t-mega">
          <SplitText text={['Travel by', 'landscape.']} />
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="hero-fade lede text-white/90">
            Five kinds of country, photographed honestly. Choose the light you want to stand in, then plan the trip around it.
          </p>
          <div className="hero-fade flex flex-wrap gap-3">
            <Magnetic><Link to="/destinations" className="btn">Browse destinations</Link></Magnetic>
            <Magnetic><a href="#film" className="btn btn-ghost">Watch the film</a></Magnetic>
          </div>
        </div>
      </div>

      <div className="hero-fade absolute left-1/2 -translate-x-1/2 bottom-3 z-[3] hidden md:block" aria-hidden="true">
        <span className="scroll-hint-line block !h-10" />
      </div>
    </section>
  )
}
