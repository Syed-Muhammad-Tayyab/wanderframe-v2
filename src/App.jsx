import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Header from './components/Header'
import Footer from './components/Footer'
import Loader from './components/Loader'
import { useLenis } from './lib/SmoothScroll'
import { ScrollTrigger, prefersReducedMotion } from './lib/gsap'
import Home from './pages/Home'

const Destinations = lazy(() => import('./pages/Destinations'))
const DestinationDetail = lazy(() => import('./pages/DestinationDetail'))
const Experiences = lazy(() => import('./pages/Experiences'))
const Guide = lazy(() => import('./pages/Guide'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoading() {
  return (
    <div className="min-h-[100svh] grid place-items-center" role="status">
      <span className="t-note">Loading page…</span>
    </div>
  )
}

function Page({ children }) {
  const reduce = prefersReducedMotion()
  return (
    <motion.div
      initial={{ opacity: reduce ? 1 : 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.25 } }}
      exit={{ opacity: reduce ? 1 : 0, transition: { duration: 0.35 } }}
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[70] pointer-events-none " style={{ background: 'var(--grad-sunrise)' }}
          initial={{ scaleY: 1, transformOrigin: '50% 0%' }}
          animate={{ scaleY: 0, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 } }}
          exit={{ scaleY: 1, transformOrigin: '50% 100%', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
        />
      )}
      <Suspense fallback={<PageLoading />}>{children}</Suspense>
    </motion.div>
  )
}

function useScrollOnNavigate(location) {
  const lenis = useLenis()
  return () => {
    const go = (y) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y))
    go(0)
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (location.hash) {
        const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
        if (el) setTimeout(() => { if (lenis) lenis.scrollTo(el, { offset: -90 }); else el.scrollIntoView({ behavior: 'smooth' }) }, 600)
      }
    })
  }
}

export default function App() {
  const location = useLocation()
  const onExitComplete = useScrollOnNavigate(location)

  // deep links with a #hash on first load
  useEffect(() => {
    if (!location.hash) return
    const t = setTimeout(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(), 900)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // refresh trigger positions once late images/fonts settle
  useEffect(() => {
    const r = () => ScrollTrigger.refresh()
    window.addEventListener('load', r)
    document.fonts?.ready.then(r)
    return () => window.removeEventListener('load', r)
  }, [])

  return (
    <>
      <Loader />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Home /></Page>} />
            <Route path="/destinations" element={<Page><Destinations /></Page>} />
            <Route path="/destinations/:slug" element={<Page><DestinationDetail /></Page>} />
            <Route path="/experiences" element={<Page><Experiences /></Page>} />
            <Route path="/guide" element={<Page><Guide /></Page>} />
            <Route path="/about" element={<Page><About /></Page>} />
            <Route path="/contact" element={<Page><Contact /></Page>} />
            <Route path="*" element={<Page><NotFound /></Page>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}
