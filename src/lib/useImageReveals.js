import { gsap, useGSAP, prefersReducedMotion } from './gsap'

/** Opens every `.reveal-img` in scope from a thin viewfinder slit as it enters the viewport. */
export function useImageReveals(scope, deps = []) {
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.utils.toArray('.reveal-img', scope.current).forEach((el) => {
      gsap.fromTo(el,
        { clipPath: 'inset(12% 12% 12% 12%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
      const img = el.querySelector('img')
      if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 2, ease: 'expo.out', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 88%' } })
    })
  }, { scope, dependencies: deps, revertOnUpdate: true })
}
