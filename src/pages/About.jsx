import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { allMedia } from '../lib/media'
import { useImageReveals } from '../lib/useImageReveals'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Img from '../components/Img'
import Frame from '../components/Frame'

const aims = [
  { title: 'Show places as they are', text: 'Real photographs, credited to the people who made them, with no stock scenes standing in for destinations.' },
  { title: 'Plan around light and season', text: 'Help travellers arrive when a landscape is at its best, and avoid the weeks when it isn’t.' },
  { title: 'Encourage careful travel', text: 'Practical safety advice and simple habits that keep wild places wild.' },
  { title: 'Only publish what can be checked', text: 'Destination details are added when they are verified, never guessed.' },
]

export default function About() {
  const root = useRef(null)
  useImageReveals(root)
  const credits = [...new Set(Object.values(allMedia).map((m) => m.credit))]

  return (
    <div ref={root}>
      <Seo title="About" description="Wanderframe is a travel guide organised by landscape, built around real photographs." />
      <PageHero title={['A window', 'onto the view']} image="window-to-meadow" intro="Wanderframe is a travel guide organised by landscape rather than by country." />

      <section className="section" aria-labelledby="story-h">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <h2 id="story-h" className="t-lg max-w-[12ch]">Why landscape first</h2>
          <div className="prose text-[1.15rem]">
            <p>People rarely remember a trip by its postcode. They remember the gold of a forest road in October, the cold of a lake at six in the morning, a field of deer turning to look at them at dusk.</p>
            <p>Wanderframe groups travel around those moments. Each collection begins with photographs, then explains when that landscape is at its best, what to do there and how to travel through it carefully.</p>
            <p>The photographs are the guide. Every image on the site is credited, and none of them is a stand-in for somewhere it isn’t.</p>
          </div>
        </div>
      </section>

      <section className="section on-mist" aria-labelledby="mv-h">
        <h2 id="mv-h" className="sr-only">Mission and vision</h2>
        <div className="wrap grid gap-16 md:grid-cols-2">
          <div>
            <h3 className="t-sm text-[var(--color-slate)]">Mission</h3>
            <p className="t-md mt-4 max-w-[24ch]">Help people choose trips by the landscape and light they want to experience.</p>
          </div>
          <div>
            <h3 className="t-sm text-[var(--color-slate)]">Vision</h3>
            <p className="t-md mt-4 max-w-[24ch]">Travel that leaves people more attentive to places, and places no worse for the visit.</p>
          </div>
        </div>
        <div className="wrap mt-24">
          <h2 className="t-lg mb-10">What we aim to do</h2>
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {aims.map((a) => (
              <li key={a.title} className="grad-rule">
                <h3 className="t-md !text-[1.35rem]">{a.title}</h3>
                <p className="mt-3 text-[var(--color-slate)]">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="cred-h">
        <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <Frame className="p-3 text-[var(--color-slate)]">
            <Img slug="goldfinches-thistle" sizes="(min-width:1024px) 50vw, 100vw" className="reveal-img aspect-[4/3] rounded-sm" />
          </Frame>
          <div>
            <h2 id="cred-h" className="t-lg">Photographers</h2>
            <p className="mt-5 text-[var(--color-slate)]">The images on Wanderframe are by:</p>
            <ul className="mt-6 grid gap-1 t-sm sm:grid-cols-2">{credits.map((c) => <li key={c}>{c}</li>)}</ul>
            <Link to="/contact" className="btn mt-10">Get in touch</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
