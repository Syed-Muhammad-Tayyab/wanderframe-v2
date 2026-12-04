import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Img from '../components/Img'

export default function NotFound() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden text-white" aria-labelledby="nf-h">
      <Seo title="Page not found" />
      <meta name="robots" content="noindex" />
      <Img slug="treeline-reflection" sizes="100vw" className="absolute inset-0 w-full h-full" alt="" />
      <div className="absolute inset-0 bg-[var(--color-ink)]/55" />
      <div className="relative wrap min-h-[100svh] flex flex-col justify-center">
        <h1 id="nf-h" className="t-xl max-w-[14ch]">This page isn’t on the map</h1>
        <p className="lede mt-6">The link may be old or mistyped. Start again from the destinations.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/destinations" className="btn">Browse destinations</Link>
          <Link to="/" className="btn btn-ghost">Go to the home page</Link>
        </div>
      </div>
    </section>
  )
}
