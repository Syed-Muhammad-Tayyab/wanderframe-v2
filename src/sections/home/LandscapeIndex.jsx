import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { landscapes } from '../../data/landscapes'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'
import Img from '../../components/Img'

/*
  Signature moment: the section pins, and each landscape opens from a small
  viewfinder in the centre to full bleed as you scroll. The index on the left
  tracks which landscape you're looking at.
*/
export default function LandscapeIndex() {
  const root = useRef(null)
  const reduce = prefersReducedMotion()

  useGSAP(() => {
    if (reduce) return
    const q = gsap.utils.selector(root)
    const layers = q('.li-layer')
    const captions = q('.li-caption')
    const marks = q('.li-mark')

    const FULL = 'inset(0% 0% 0% 0% round 0px)'
    const PREVIEW = 'inset(34% 39% 34% 39% round 6px)'
    const CLOSED = 'inset(50% 50% 50% 50% round 6px)'
    gsap.set(layers, { clipPath: CLOSED })
    gsap.set(layers[0], { clipPath: FULL })
    gsap.set(layers[1], { clipPath: PREVIEW })
    gsap.set(q('.li-layer img'), { scale: 1.35 })
    gsap.set(q('.li-layer')[0].querySelector('img'), { scale: 1 })
    gsap.set(captions, { autoAlpha: 0, y: 40 })
    gsap.set(captions[0], { autoAlpha: 1, y: 0 })
    gsap.set(marks[0], { opacity: 1 })

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * (landscapes.length - 1) * 1.1}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: { snapTo: 1 / (landscapes.length - 1), duration: { min: 0.2, max: 0.7 }, ease: 'power2.inOut', delay: 0.05 },
      },
    })

    layers.forEach((layer, i) => {
      if (i === 0) return
      const at = i - 1
      tl.to(layer, { clipPath: FULL, duration: 1, ease: 'power2.inOut' }, at)
        .to(layer.querySelector('img'), { scale: 1, duration: 1, ease: 'power2.out' }, at)
        .to(layers[i - 1].querySelector('img'), { scale: 0.92, duration: 1 }, at)
        .to(captions[i - 1], { autoAlpha: 0, y: -40, duration: 0.35 }, at)
        .to(captions[i], { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }, at + 0.5)
        .to(marks[i - 1], { opacity: 0.35, duration: 0.3 }, at + 0.3)
        .to(marks[i], { opacity: 1, duration: 0.3 }, at + 0.5)
      // the following landscape appears in the viewfinder as a preview
      if (layers[i + 1]) tl.fromTo(layers[i + 1], { clipPath: CLOSED }, { clipPath: PREVIEW, duration: 0.6, ease: 'power2.out', immediateRender: false }, at + 0.4)
    })
    tl.to({}, { duration: 0.15 })
  }, { scope: root })

  if (reduce) {
    return (
      <section className="section" aria-labelledby="li-h">
        <div className="wrap">
          <h2 id="li-h" className="t-xl mb-12">Five landscapes</h2>
          <ul className="grid gap-12">
            {landscapes.map((l) => (
              <li key={l.slug} className="grid gap-6 md:grid-cols-2 md:items-end">
                <Img slug={l.wide} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] rounded-md" />
                <div>
                  <h3 className="t-lg">{l.title}</h3>
                  <p className="lede mt-4">{l.tagline}</p>
                  <Link to={`/destinations/${l.slug}`} className="btn mt-6">Explore {l.name.toLowerCase()}</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-[var(--color-ink)] text-white" aria-labelledby="li-h">
      <h2 id="li-h" className="sr-only">Five landscapes</h2>

      {landscapes.map((l, i) => (
        <div key={l.slug} className="li-layer absolute inset-0 will-change-[clip-path]" style={{ zIndex: i + 1 }}>
          <Img slug={l.wide} sizes="100vw" className="w-full h-full" imgClassName="will-change-transform" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgb(19 32 45 / .78) 0%, rgb(19 32 45 / .25) 55%, rgb(19 32 45 / .1) 100%)' }} />
        </div>
      ))}

      <div className="absolute inset-0 z-20 wrap flex flex-col justify-between pt-[calc(var(--header-h)+2rem)] pb-10 pointer-events-none">
        <ol className="grid gap-1 t-sm" aria-label="Landscapes">
          {landscapes.map((l) => (
            <li key={l.slug} className="li-mark flex items-center gap-3 opacity-35">
              <span className="w-6 h-[1.5px] bg-current" aria-hidden="true" />
              <span>{l.name}</span>
            </li>
          ))}
        </ol>

        <div className="relative min-h-[16rem] md:min-h-[18rem]">
          {landscapes.map((l) => (
            <div key={l.slug} className="li-caption absolute inset-x-0 bottom-0 pointer-events-auto">
              <h3 className="t-xl max-w-[12ch]">{l.title}</h3>
              <div className="mt-6 flex flex-wrap items-end gap-6 justify-between">
                <p className="lede">{l.tagline}</p>
                <Link to={`/destinations/${l.slug}`} className="btn">Explore {l.name.toLowerCase()}</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
