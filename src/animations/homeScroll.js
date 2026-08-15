import { gsap, ScrollTrigger } from './gsap'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function createHomeScrollAnimations(scope) {
  if (reducedMotion()) return () => {}

  const context = gsap.context(() => {
    const hero = scope.querySelector('#home')
    const projects = scope.querySelector('#projects')
    const skills = scope.querySelector('#skills')
    const contact = scope.querySelector('#contact')
    const projectCards = gsap.utils.toArray('.project-card')
    const skillCards = gsap.utils.toArray('.tech-card')

    // The departure from the hero is directly tied to scroll distance.
    gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    })
      .to('.hero-copy', { yPercent: -16, opacity: 0.28, ease: 'none' }, 0)
      .to('.hero-eyebrow', { yPercent: -30, opacity: 0, ease: 'none' }, 0)
      .to('.portrait-frame', { y: -38, rotation: -5, opacity: 0.58, ease: 'none' }, 0)
      .to('.code-visual', { x: 42, autoAlpha: 0, ease: 'none' }, 0)
      .to('.hero-footnote', { opacity: 0, ease: 'none' }, 0)

    // The project heading and cards reveal continuously rather than playing once.
    gsap.fromTo('.section-heading > *', { y: 56, opacity: 0 }, {
      y: 0, opacity: 1, stagger: 0.12, ease: 'none',
      scrollTrigger: { trigger: projects, start: 'top 82%', end: 'top 42%', scrub: true, invalidateOnRefresh: true },
    })
    gsap.fromTo(projectCards, { yPercent: 16, opacity: 0 }, {
      yPercent: -5, opacity: 2, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: projects, start: 'top 62%', end: 'bottom 25%', scrub: true, invalidateOnRefresh: true },
    })
    gsap.to('.project-art', {
      yPercent: -8, ease: 'none',
      scrollTrigger: { trigger: projects, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    })

    gsap.fromTo('.skills > .section-index, .skills-intro > *', { y: 58, opacity: 0 }, {
      y: 0, opacity: 1, stagger: 0.12, ease: 'none',
      scrollTrigger: { trigger: skills, start: 'top 82%', end: 'top 42%', scrub: true, invalidateOnRefresh: true },
    })
    gsap.fromTo('.selector', { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: skills, start: 'top 64%', end: 'top 43%', scrub: true, invalidateOnRefresh: true },
    })
    gsap.fromTo(skillCards, { y: 42, opacity: 0 }, {
      y: 0, opacity: 1, stagger: 0.06, ease: 'none',
      scrollTrigger: { trigger: '.tech-grid', start: 'top 84%', end: 'top 28%', scrub: true, invalidateOnRefresh: true },
    })

    gsap.fromTo('.contact-content > *, .contact > .section-index', { y: 70, opacity: 0 }, {
      y: 0, opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: contact, start: 'top 82%', end: 'top 32%', scrub: true, invalidateOnRefresh: true },
    })
    gsap.fromTo('.crowd i', { y: 36, opacity: 0, scaleY: 0.86 }, {
      y: 0, opacity: 1, scaleY: 1, stagger: 0.08, transformOrigin: 'bottom center', ease: 'none',
      scrollTrigger: { trigger: contact, start: 'top 68%', end: 'top 22%', scrub: true, invalidateOnRefresh: true },
    })

    // The indicator is a true full-page scroll progress value, not a timed animation.
    gsap.to('.hero-scroll-progress', {
      scaleY: 1, transformOrigin: 'top', ease: 'none',
      scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: true },
    })
  }, scope)

  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh, { once: true })
  requestAnimationFrame(refresh)
  return () => { window.removeEventListener('load', refresh); context.revert() }
}
