import { useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { landscapes, seasons } from '../data/landscapes'
import { useImageReveals } from '../lib/useImageReveals'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Img from '../components/Img'

const listJoin = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0])
const allActivities = [...new Set(landscapes.flatMap((l) => l.activities))].sort()

export default function Destinations() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const season = params.get('season') || ''
  const activity = params.get('activity') || ''
  const root = useRef(null)

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const results = useMemo(() => {
    const term = q.toLowerCase().trim()
    return landscapes.filter((l) => {
      if (season && !l.seasons.includes(season)) return false
      if (activity && !l.activities.includes(activity)) return false
      if (term) {
        const hay = [l.title, l.tagline, ...l.overview, ...l.activities, ...l.seasons].join(' ').toLowerCase()
        if (!term.split(/\s+/).every((t) => hay.includes(t))) return false
      }
      return true
    })
  }, [q, season, activity])

  useImageReveals(root, [results.length, q, season, activity])
  const filtered = q || season || activity

  return (
    <>
      <Seo title="Destinations" description="Browse Wanderframe destinations by landscape, season and activity." />
      <PageHero title={['Destinations']} image="autumn-forest-road" intro="Five landscape collections. Filter by season or activity, or search for what you want to see." height="h-[70svh]" />

      <div ref={root} className="on-mist">
        <section className="wrap pt-14 pb-6" aria-label="Filter destinations">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end">
            <div className="field">
              <label htmlFor="dest-q">Search</label>
              <input id="dest-q" type="search" className="input t-md" placeholder="e.g. swimming, dusk, gold" value={q} onChange={(e) => set('q', e.target.value)} />
            </div>
            <div className="grid gap-4">
              <fieldset>
                <legend className="t-sm mb-2">Season</legend>
                <div className="flex flex-wrap gap-2">
                  <button className="chip" aria-pressed={!season} onClick={() => set('season', '')}>Any season</button>
                  {seasons.map((s) => <button key={s} className="chip" aria-pressed={season === s} onClick={() => set('season', season === s ? '' : s)}>{s}</button>)}
                </div>
              </fieldset>
              <div className="flex flex-wrap items-center gap-3">
                <label htmlFor="dest-act" className="t-sm">Activity</label>
                <select id="dest-act" className="chip bg-transparent pr-8" value={activity} onChange={(e) => set('activity', e.target.value)}>
                  <option value="">Any activity</option>
                  {allActivities.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className="t-sm mt-8 flex flex-wrap gap-4">
            <p role="status" aria-live="polite">{results.length} of {landscapes.length} destinations</p>
            {filtered && <button className="link-line" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>Clear filters</button>}
          </div>
        </section>

        <section className="wrap pb-28" aria-label="Results">
          {results.length === 0 ? (
            <div className="py-20 max-w-xl">
              <p className="t-md">No destination matches these filters.</p>
              <p className="mt-3">Try another season or activity, or clear the filters to see all five landscapes.</p>
              <button className="btn mt-6" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
            </div>
          ) : (
            <ul className="grid gap-x-8 gap-y-16 md:grid-cols-12">
              {results.map((l, i) => {
                const wide = i % 3 === 0
                return (
                  <li key={l.slug} className={wide ? 'md:col-span-12' : 'md:col-span-6'}>
                    <Link to={`/destinations/${l.slug}`} className="group grid gap-6">
                      <Img slug={wide ? l.wide : l.hero} sizes={wide ? '100vw' : '(min-width:768px) 50vw, 100vw'} className={`reveal-img rounded-sm ${wide ? 'aspect-[4/5] md:aspect-[21/9]' : 'aspect-[4/5]'}`} imgClassName="transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
                      <div className={wide ? 'md:grid md:grid-cols-[1fr_1fr] md:items-end gap-8' : ''}>
                        <h2 className="t-lg group-hover:text-[var(--color-slate)] transition-colors">{l.title}</h2>
                        <div className={wide ? '' : 'mt-3'}>
                          <p className="max-w-[44ch]">{l.tagline}</p>
                          <p className="t-note mt-3">Best in {listJoin(l.seasons).toLowerCase()}. {l.activities.join(', ')}.</p>
                        </div>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
