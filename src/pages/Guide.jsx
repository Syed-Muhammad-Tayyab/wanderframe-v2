import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { guide } from '../data/guide'
import { getLandscape } from '../data/landscapes'
import { useImageReveals } from '../lib/useImageReveals'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Img from '../components/Img'

export default function Guide() {
  const root = useRef(null)
  const [active, setActive] = useState(guide[0].id)
  useImageReveals(root)

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
    }, { rootMargin: '-40% 0px -55% 0px' })
    guide.forEach((g) => { const el = document.getElementById(g.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <div ref={root}>
      <Seo title="Travel guide" description="Practical travel tips, seasonal recommendations, transport and safety advice for landscape travel." />
      <PageHero title={['Travel guide']} image="coast-long-exposure" intro="Practical advice for landscape travel: when to go, how to get there and how to stay safe once you do." height="h-[70svh]" />

      <div className="on-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[16rem_1fr] py-20">
          <nav aria-label="Guide sections" className="lg:sticky lg:top-28 self-start">
            <p className="t-sm text-[var(--color-slate)] mb-4">On this page</p>
            <ul className="grid gap-2 t-sm">
              {guide.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="link-line" aria-current={active === g.id ? 'location' : undefined} style={{ backgroundSize: active === g.id ? '100% 1.5px' : undefined }}>{g.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-28">
            {guide.map((g) => (
              <section key={g.id} id={g.id} className="scroll-mt-24" aria-labelledby={`${g.id}-h`}>
                <div className="grid gap-8 md:grid-cols-[1fr_14rem] md:items-end">
                  <div>
                    <h2 id={`${g.id}-h`} className="t-lg">{g.title}</h2>
                    <p className="lede mt-5 !max-w-[46ch]">{g.intro}</p>
                  </div>
                  <Img slug={g.image} sizes="224px" className="reveal-img aspect-[4/5] rounded-sm hidden md:block" alt="" />
                </div>

                {g.items && (
                  <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
                    {g.items.map((it) => (
                      <div key={it.title} className="grad-rule">
                        <dt className="t-md !text-[1.3rem]">{it.title}</dt>
                        <dd className="mt-2 text-[var(--color-slate)] m-0">{it.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {g.seasonal && (
                  <ul className="mt-10 grid gap-4 md:grid-cols-2">
                    {g.seasonal.map((s) => (
                      <li key={s.season} className="bg-white/80 rounded-xl p-6 shadow-[0_10px_40px_-20px_rgb(19_32_45/.25)]">
                        <h3 className="t-md">{s.season}</h3>
                        <p className="mt-3 text-[var(--color-slate)]">{s.text}</p>
                        <ul className="flex flex-wrap gap-2 mt-5">
                          {s.landscapes.map((ls) => <li key={ls}><Link className="chip hover:!bg-[var(--color-ink)] hover:!text-white" to={`/destinations/${ls}`}>{getLandscape(ls).name}</Link></li>)}
                        </ul>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
