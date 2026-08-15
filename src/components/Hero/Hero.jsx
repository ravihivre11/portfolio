import { useLayoutEffect, useRef } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { gsap } from '../../animations/gsap'
import { HangingPhoto } from '../HangingPhoto/HangingPhoto'
import { CodeVisual } from '../CodeVisual/CodeVisual'

export function Hero() {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
      const header = document.querySelector('.site-header')
      if (header) timeline.from(header, { y: -18, opacity: 0, duration: 0.35 })
      timeline.from('.hero-eyebrow', { y: 14, opacity: 0, duration: 0.32 }, '-=0.1')
        .from('.hero-copy .section-index', { y: 16, opacity: 0, duration: 0.28 }, '-=0.15')
        .from('.hero h1', { y: 54, opacity: 0, duration: 0.58 }, '-=0.1')
        .from('.hero-intro', { y: 18, opacity: 0, duration: 0.34 }, '-=0.32')
        .from('.round-link', { y: 12, opacity: 0, duration: 0.3 }, '-=0.18')
        .from('.portrait-system', { y: -32, rotation: -5, opacity: 0, duration: 0.65 }, '-=0.5')
        .from('.code-visual', { y: 35, rotation: -10, opacity: 0, duration: 0.48 }, '-=0.35')
        .from('.hero-footnote', { opacity: 0, duration: 0.2 }, '-=0.15')
    }, root)
    return () => context.revert()
  }, [])

  return <section ref={root} className="panel hero" id="home">
    <div className="hero-eyebrow"><span /> COMPUTER ENGINEERING STUDENT · PUNE, INDIA</div>
    <div className="hero-copy">
      <p className="section-index">01 — INTRODUCTION</p>
      <h1>Software<br /><em>Developer</em></h1>
      <p className="hero-intro">I&apos;m Ravi, a Computer Engineering student building interactive web experiences and practical projects across frontend, AI, and software.</p>
      <a className="round-link" href="#projects">Explore work <ArrowDownRight size={18} /></a>
    </div>
    <HangingPhoto />
    <CodeVisual />
    <p className="hero-footnote">SCROLL TO EXPLORE <span className="hero-scroll-track"><i className="hero-scroll-progress" /></span></p>
  </section>
}
