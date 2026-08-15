import { useEffect, useRef } from 'react'
import { gsap } from '../../animations/gsap'

export function CrowdAnimation() {
  const crowd = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const people = gsap.utils.toArray(crowd.current.querySelectorAll('i'))
    const tweens = people.map((person, index) => gsap.to(person, { rotation: index % 2 ? 1.2 : -1, transformOrigin: 'bottom center', duration: 1.4 + index * 0.11, delay: index * 0.08, ease: 'sine.inOut', yoyo: true, repeat: -1 }))
    return () => tweens.forEach((tween) => tween.kill())
  }, [])
  return <div ref={crowd} className="crowd" aria-label="Decorative illustrated crowd"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
}
