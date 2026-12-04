import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { experiences } from '../data/experiences'
import { getLandscape } from '../data/landscapes'
import { useImageReveals } from '../lib/useImageReveals'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Img from '../components/Img'

export default function Experiences() {
  const root = useRef(null)
  useImageReveals(root)

  return (
    <div ref={root}>
      <Seo title="Experiences" description="Adventure, nature, culture, history, mountains, family, luxury and photography trips, matched to the landscapes that suit them." />
      <PageHero title={['Ways to travel']} image="hilltop-viewpoint" intro="Eight kinds of trip, each matched to the landscapes that suit it best." height="h-[70svh]" />

      <nav aria-label="Jump to an experience" className="wrap py-10 border-b border-[var(--color-ink)]/10">
        <ul className="flex flex-wrap gap-2">
          {experiences.map((e) => <li key={e.slug}><a href={`#${e.slug}`} className="chip hover:!bg-[var(--color-ink)] hover:!text-white">{e.title}</a></li>)}
        </ul>
      </nav>

      <div className="wrap">
        {experiences.map((e, i) => (
          <section key={e.slug} id={e.slug} className="py-[clamp(4rem,9vw,8rem)] scroll-mt-24 grid gap-10 md:grid-cols-12 md:items-center border-b border-[var(--color-ink)]/10 last:border-0" aria-labelledby={`${e.slug}-h`}>
            <div className={`md:col-span-6 ${i % 2 ? 'md:order-2 md:col-start-7' : ''}`}>
              <Img slug={e.image} sizes="(min-width:768px) 50vw, 100vw" className="reveal-img aspect-[4/5] md:aspect-[5/6] rounded-sm" />
            </div>
            <div className={`md:col-span-5 ${i % 2 ? 'md:order-1' : 'md:col-start-8'}`}>
              <h2 id={`${e.slug}-h`} className="t-lg">{e.title}</h2>
              <p className="lede mt-6">{e.text}</p>
              <h3 className="t-sm text-[var(--color-slate)] mt-10 mb-3">Trip ideas</h3>
              <ul className="grid gap-2">
                {e.ideas.map((idea) => <li key={idea} className="flex gap-3 items-baseline"><span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0 -translate-y-0.5" aria-hidden="true" />{idea}</li>)}
              </ul>
              <h3 className="t-sm text-[var(--color-slate)] mt-10 mb-3">Best landscapes for this</h3>
              <ul className="flex flex-wrap gap-2">
                {e.landscapes.map((s) => <li key={s}><Link to={`/destinations/${s}`} className="chip hover:!bg-[var(--color-ink)] hover:!text-white">{getLandscape(s).name}</Link></li>)}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
