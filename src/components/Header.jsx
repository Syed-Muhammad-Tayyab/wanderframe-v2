import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, site } from '../data/site'
import { useLenis } from '../lib/SmoothScroll'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import Logo from './Logo'
import SearchOverlay from './SearchOverlay'
import Img from './Img'

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const lenis = useLenis()
  const { pathname } = useLocation()
  // pages that open on a plain white background (no photo behind the header)
  const lightTop = pathname === '/contact'
  const menuRef = useRef(null)
  const menuBtnRef = useRef(null)
  const headerRef = useRef(null)

  // solid / hide-on-scroll
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 60)
      setHidden(y > 300 && y > last + 2)
      if (y < last - 2) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close overlays on navigation
  useEffect(() => { setMenuOpen(false); setSearchOpen(false) }, [pathname])

  // lock scroll while an overlay is open
  useEffect(() => {
    const locked = menuOpen || searchOpen
    if (lenis) { if (locked) lenis.stop(); else lenis.start() }
    document.documentElement.style.overflow = locked ? 'hidden' : ''
  }, [menuOpen, searchOpen, lenis])

  // keyboard: "/" opens search
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); setSearchOpen(true) }
      if (e.key === 'Escape' && menuOpen) { setMenuOpen(false); menuBtnRef.current?.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // entrance
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.from(headerRef.current.children, { y: -30, opacity: 0, stagger: 0.08, delay: 0.9, duration: 1.1 })
  }, { scope: headerRef })

  // menu animation
  useGSAP(() => {
    if (!menuOpen || !menuRef.current) return
    const reduce = prefersReducedMotion()
    const tl = gsap.timeline()
    tl.fromTo(menuRef.current, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: reduce ? 0 : 0.9, ease: 'expo.inOut' })
      .from(menuRef.current.querySelectorAll('.menu-link .split-inner'), { yPercent: 110, stagger: 0.06, duration: reduce ? 0 : 1 }, '-=0.35')
      .from(menuRef.current.querySelectorAll('.menu-fade'), { opacity: 0, y: 12, stagger: 0.05, duration: reduce ? 0 : 0.8 }, '-=0.8')
    menuRef.current.querySelector('a')?.focus()
  }, { dependencies: [menuOpen] })

  const closeSearch = useCallback(() => setSearchOpen(false), [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header ref={headerRef} className={`site-header ${solid && !menuOpen ? 'is-solid' : ''} ${hidden && !menuOpen ? 'is-hidden' : ''} ${menuOpen || lightTop ? 'is-light' : ''}`}>
        <Link to="/" className="brand" aria-label={`${site.name} home`}>
          <Logo /> <span>{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 t-sm">
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className="link-line">{n.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <a href={site.developerUrl} target="_blank" rel="noreferrer" className="dev-credit hidden xl:inline link-line">{site.developer}</a>
          <button className="chip !text-inherit" onClick={() => setSearchOpen(true)} aria-label="Search (press /)" aria-haspopup="dialog">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <span className="ml-2 hidden sm:inline">Search</span>
          </button>
          <button
            ref={menuBtnRef}
            className="lg:hidden chip"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div id="mobile-menu" ref={menuRef} className="fixed inset-0 z-50 bg-white overflow-y-auto" data-lenis-prevent>
          <div className="wrap pt-28 pb-10 min-h-full flex flex-col">
            <nav aria-label="Mobile">
              <ul className="grid gap-2">
                <li><NavLink to="/" end className="menu-link t-xl block"><span className="split-line"><span className="split-inner">Home</span></span></NavLink></li>
                {nav.map((n) => (
                  <li key={n.to}>
                    <NavLink to={n.to} className="menu-link t-xl block aria-[current=page]:text-[var(--color-accent)]">
                      <span className="split-line"><span className="split-inner">{n.label}</span></span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto pt-12 grid gap-6 sm:grid-cols-[1fr_auto] items-end">
              <Img slug="alpine-hut-peaks" sizes="240px" className="menu-fade w-40 aspect-[4/5] rounded-md" alt="" />
              <p className="menu-fade dev-credit">{site.developer}</p>
            </div>
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  )
}
