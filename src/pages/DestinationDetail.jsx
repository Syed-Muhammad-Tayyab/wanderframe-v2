import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLandscape, landscapes } from '../data/landscapes'
import { getExperience } from '../data/experiences'
import { srcAt } from '../lib/media'
import { useImageReveals } from '../lib/useImageReveals'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Gallery from '../components/Gallery'
import VideoPlayer from '../components/VideoPlayer'
import LocationPanel from '../components/LocationPanel'
import Img from '../components/Img'
import Frame from '../components/Frame'
import NotFound from './NotFound'

export default function DestinationDetail() {
  const { slug } = useParams()
  const l = getLandscape(slug)
  const root = useRef(null)
  useImageReveals(root, [slug])
  if (!l) return <NotFound />

  const idx = landscapes.indexOf(l)
  const next = landscapes[(idx + 1) % landscapes.length]

  return (
    <div ref={root}>
      <Seo title={l.title} description={l.tagline} image={srcAt(l.hero, 1440)} />
      <PageHero title={l.title.split(' & ').length > 1 ? [l.title.split(' & ')[0] + ' &', l.title.split(' & ')[1]] : [l.title]} image={l.wide === l.hero ? l.hero : l.wide} intro={l.tagline}>
        <nav aria-label="Breadcrumb" className="t-sm">
          <ol className="flex gap-2">
            <li><Link className="link-line" to="/destinations">Destinations</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{l.name}</li>
          </ol>
        </nav>
      </PageHero>

      {/* Overview + facts */}
      <section className="section" aria-labelledby="ov-h">
        <div className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="ov-h" className="t-lg mb-8">Overview</h2>
            <div className="prose text-[1.15rem]">{l.overview.map((p, i) => <p key={i}>{p}</p>)}</div>
          </div>
          <aside aria-label="Key facts" className="grid gap-8 content-start border-t border-[var(--color-ink)]/12 pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <div>
              <h3 className="t-sm text-[var(--color-slate)]">Best time to visit</h3>
              <p className="t-md mt-2">{l.bestTime.summary}</p>
              <p className="mt-3 text-[1rem]">{l.bestTime.text}</p>
            </div>
            <div>
              <h3 className="t-sm text-[var(--color-slate)]">Seasons</h3>
              <ul className="flex flex-wrap gap-2 mt-3">{l.seasons.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="t-sm text-[var(--color-slate)]">Things to do</h3>
              <ul className="flex flex-wrap gap-2 mt-3">{l.activities.map((a) => <li key={a} className="chip">{a}</li>)}</ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-tight" aria-labelledby="gal-h">
        <div className="wrap">
          <h2 id="gal-h" className="t-lg mb-8">Photographs</h2>
          <Gallery slugs={l.gallery} title={`${l.name} photographs`} />
        </div>
      </section>

      {l.video && (
        <section className="section on-glow" aria-labelledby="vid-h">
          <div className="wrap grid gap-10 md:grid-cols-[1fr_minmax(0,24rem)] md:items-center">
            <div>
              <h2 id="vid-h" className="t-lg">On film</h2>
              <p className="lede mt-6">A short, silent clip from the collection. It plays while it’s on screen; use the button to pause it.</p>
            </div>
            <Frame className="p-3 text-[var(--color-slate)]"><VideoPlayer id={l.video} className="aspect-[9/16]" /></Frame>
          </div>
        </section>
      )}

      {/* Highlights */}
      <section className="section on-mist" aria-labelledby="hl-h">
        <div className="wrap">
          <h2 id="hl-h" className="t-lg mb-12">What to look for</h2>
          <ul className="grid gap-10 md:grid-cols-3">
            {l.highlights.map((h) => (
              <li key={h.title} className="grad-rule">
                <h3 className="t-md">{h.title}</h3>
                <p className="mt-3 text-[var(--color-slate)]">{h.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <h2 className="t-lg">Before you go</h2>
            <ul className="grid gap-5">
              {l.recommendations.map((r) => (
                <li key={r} className="flex gap-4 items-baseline">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] shrink-0 translate-y-[-2px]" aria-hidden="true" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <LocationPanel location={l.location} />

      {/* Experiences + nearby */}
      <section className="section" aria-labelledby="near-h">
        <div className="wrap">
          <h2 className="t-sm text-[var(--color-slate)] mb-4">Suits these trips</h2>
          <ul className="flex flex-wrap gap-2 mb-20">
            {l.experiences.map((s) => {
              const e = getExperience(s)
              return <li key={s}><Link to={`/experiences#${s}`} className="chip hover:!bg-[var(--color-ink)] hover:!text-white">{e.title}</Link></li>
            })}
          </ul>

          <h2 id="near-h" className="t-lg mb-10">Pairs well with</h2>
          <ul className="grid gap-8 md:grid-cols-2">
            {l.nearby.map((s) => {
              const n = getLandscape(s)
              return (
                <li key={s}>
                  <Link to={`/destinations/${s}`} className="group grid grid-cols-[8rem_1fr] sm:grid-cols-[11rem_1fr] gap-6 items-center">
                    <Img slug={n.hero} sizes="180px" className="aspect-square rounded-sm" />
                    <span>
                      <span className="t-md block group-hover:text-[var(--color-accent)] transition-colors">{n.title}</span>
                      <span className="block mt-2 text-[1rem] text-[var(--color-slate)]">{n.tagline}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Next */}
      <Link to={`/destinations/${next.slug}`} className="group relative block text-white h-[60svh] min-h-[380px] overflow-hidden" aria-label={`Next destination: ${next.title}`}>
        <Img slug={next.wide} sizes="100vw" className="absolute inset-0 w-full h-full" imgClassName="transition-transform duration-[1.6s] group-hover:scale-105" />
        <div className="absolute inset-0 bg-[var(--color-ink)]/45 group-hover:bg-[var(--color-ink)]/25 transition-colors duration-700" />
        <div className="relative h-full wrap flex flex-col justify-center">
          <span className="t-sm">Next destination</span>
          <span className="t-xl mt-3 max-w-[14ch]">{next.title}</span>
        </div>
      </Link>
    </div>
  )
}
