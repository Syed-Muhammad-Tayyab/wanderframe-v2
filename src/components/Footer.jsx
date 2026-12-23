import { Link } from 'react-router-dom'
import { nav, site } from '../data/site'
import { landscapes } from '../data/landscapes'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer-bright pt-24 pb-10 overflow-hidden" aria-labelledby="footer-h">
      <h2 id="footer-h" className="sr-only">Site footer</h2>
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="brand"><Logo /> {site.name}</Link>
            <p className="mt-5 max-w-[30ch] text-[var(--color-slate)]">A travel guide organised by landscape, built around photographs.</p>
          </div>
          <nav aria-label="Destinations">
            <p className="t-sm mb-4 text-[var(--color-slate)]">Destinations</p>
            <ul className="grid gap-2 t-sm">
              {landscapes.map((l) => <li key={l.slug}><Link className="link-line" to={`/destinations/${l.slug}`}>{l.name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Footer">
            <p className="t-sm mb-4 text-[var(--color-slate)]">Explore</p>
            <ul className="grid gap-2 t-sm">
              {nav.map((n) => <li key={n.to}><Link className="link-line" to={n.to}>{n.label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <p className="t-sm mb-4 text-[var(--color-slate)]">Contact</p>
            <ul className="grid gap-2 t-sm">
              {site.contact.email && <li><a className="link-line" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>}
              {site.contact.phone && <li><a className="link-line" href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>{site.contact.phone}</a></li>}
              <li><Link className="link-line" to="/contact">Send a message</Link></li>
              {site.social.map((s) => <li key={s.href}><a className="link-line" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}
            </ul>
          </div>
        </div>

        <p className="t-mega grad-text mt-24 select-none whitespace-nowrap !text-[clamp(3rem,17.5vw,17rem)]" aria-hidden="true">
          {site.name}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between t-note">
          <p>© {year} {site.name}. Photographs remain the property of their credited photographers.</p>
          <p>Developed by <a href={site.developerUrl} target="_blank" rel="noreferrer" className="link-line underline underline-offset-4">{site.developerName}</a></p>
        </div>
      </div>
    </footer>
  )
}
