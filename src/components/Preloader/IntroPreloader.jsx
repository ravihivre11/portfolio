import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../animations/gsap'
import './intro-preloader.css'

const greetings = ['RAVI', 'रवि', 'راوی', 'రవి', 'ਰਵੀ', 'રવિ']

export function IntroPreloader({ onComplete }) {
  const root = useRef(null)
  const greeting = useRef(null)

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (reducedMotion) {
      document.body.style.overflow = previousOverflow
      onComplete()
      return undefined
    }

    const context = gsap.context(() => {
      const word = greeting.current
      const setWord = (value) => { word.textContent = value }
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          document.body.style.overflow = previousOverflow
          onComplete()
        },
      })

      timeline
        .from('.intro-surface', { opacity: 0, scale: 0.985, duration: 0.28 })

      greetings.forEach((value) => {
        timeline
          .call(() => {
            setWord(value)
            gsap.set(word, { opacity: 0, y: 12 })
          })
          .to(word, { opacity: 1, y: 0, duration: 0.12 })
          .to(word, { opacity: 0, y: -9, duration: 0.12 }, '+=0.11')
      })

      timeline
        .to('.intro-surface', { clipPath: 'ellipse(0% 140% at 100% 50%)', duration: 0.50, ease: 'power4.inOut' }, '+=0.08')
        .call(() => {
          setWord('Ciao')
          gsap.set(word, { opacity: 0, y: 12 })
        })
        .to(word, { color: '#f5f5f5', opacity: 1, y: 0, duration: 0.10 })
        .to(word, { opacity: 0, y: -8, duration: 0.2 }, '+=0.25')
        .to(root.current, { opacity: 0, duration: 0.3, ease: 'power2.inOut' }, '+=0.05')
    }, root)

    return () => {
      context.revert()
      document.body.style.overflow = previousOverflow
    }
  }, [onComplete])

  return (
    <section ref={root} className="intro-preloader" aria-label="Loading portfolio" aria-live="polite">
      <div className="intro-surface">
        <p ref={greeting} className="intro-greeting">ravi</p>
      </div>
    </section>
  )
}
