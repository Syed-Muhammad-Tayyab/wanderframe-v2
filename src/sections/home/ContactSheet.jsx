import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { allMedia, srcAt } from '../../lib/media'
import { useInView, useMediaQuery } from '../../lib/useMedia'
import { ScrollTrigger, useGSAP, prefersReducedMotion } from '../../lib/gsap'
import Img from '../../components/Img'

const PhotoRing = lazy(() => import('../../three/PhotoRing'))

const collectionRoute = {
  peaks: '/destinations/high-peaks',
  lakes: '/destinations/still-waters',
  coast: '/destinations/open-coast',
  forests: '/destinations/autumn-forests',
  wild: '/destinations/wild-meadows',
  about: '/about',
}

function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch { return false }
}

export default function ContactSheet() {
  const root = useRef(null)
  const scrollRef = useRef(0)
  const near = useInView(root, { rootMargin: '400px', once: true })
  const visible = useInView(root, { rootMargin: '0px' })
  const small = useMediaQuery('(max-width: 767px)')
  const [hovered, setHovered] = useState(null)
  const navigate = useNavigate()
  const use3D = useMemo(() => !prefersReducedMotion() && webglAvailable(), [])

  const items = useMemo(
    () => Object.values(allMedia).map((m) => ({ ...m, src: srcAt(m.slug, small ? 480 : 960), to: collectionRoute[m.collection] })),
    [small],
  )

  useGSAP(() => {
    if (!use3D) return
    const st = ScrollTrigger.create({
      trigger: root.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => { scrollRef.current = self.progress },
    })
    return () => st.kill()
  }, { scope: root })

  const current = hovered !== null ? items[hovered] : null

  return (
    <section ref={root} className="section relative" aria-labelledby="cs-h">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="cs-h" className="t-xl max-w-[11ch]">Every frame, in the round</h2>
        <p className="max-w-[38ch] text-[var(--color-slate)]">
          {use3D ? 'Drag to turn the ring. Select a photograph to open the landscape it belongs to.' : 'Every photograph on the site. Select one to open the landscape it belongs to.'}
        </p>
      </div>

      {use3D ? (
        <>
          <div className="relative mt-10 h-[62svh] min-h-[380px] max-h-[760px]">
            {near && (
              <Suspense fallback={<p className="absolute inset-0 grid place-items-center t-note">Loading photographs…</p>}>
                <PhotoRing
                  items={items}
                  active={visible}
                  hovered={hovered}
                  onHover={setHovered}
                  onSelect={(it) => navigate(it.to)}
                  scrollRef={scrollRef}
                />
              </Suspense>
            )}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
          </div>
          <p className="wrap mt-4 t-sm min-h-[1.5em] text-[var(--color-slate)]" aria-hidden="true">
            {current ? `${current.alt}. Photo: ${current.credit}` : ' '}
          </p>
          <nav aria-label="All photographs" className="sr-only">
            <ul>{items.map((it) => <li key={it.slug}><Link to={it.to}>{it.alt}</Link></li>)}</ul>
          </nav>
        </>
      ) : (
        <ul className="wrap mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {items.map((it) => (
            <li key={it.slug}>
              <Link to={it.to} className="block">
                <Img slug={it.slug} sizes="(min-width:1024px) 20vw, 50vw" className="aspect-[4/5] rounded-md" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
