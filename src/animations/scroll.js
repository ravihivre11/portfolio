import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let lenisInstance = null

export function scrollToTarget(target) {
  const element = typeof target === 'string' ? document.querySelector(target) : target
  if (!element) return
  if (lenisInstance) lenisInstance.scrollTo(element, { offset: -12, duration: 1.05 })
  else element.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function createSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, autoRaf: false })
  lenisInstance = lenis
  const tick = (time) => lenis.raf(time * 1000)
  const update = () => ScrollTrigger.update()

  lenis.on('scroll', update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  requestAnimationFrame(() => ScrollTrigger.refresh())

  return () => {
    gsap.ticker.remove(tick)
    lenis.off('scroll', update)
    lenis.destroy()
    if (lenisInstance === lenis) lenisInstance = null
  }
}
