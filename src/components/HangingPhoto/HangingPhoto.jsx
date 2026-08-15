import { useEffect, useRef } from 'react'
import { gsap } from '../../animations/gsap'
import profilePlaceholder from '../../assets/images/profile-placeholder.jpg'
import raviOriginal from '../../assets/images/ravi-original.jpg'

export function HangingPhoto() {
  const card = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const swing = gsap.to(card.current, {
      rotation: -1.5,
      duration: 2.8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })

    const moveX = gsap.quickTo(card.current, 'x', {
      duration: 0.55,
      ease: 'power3.out',
    })

    const moveY = gsap.quickTo(card.current, 'y', {
      duration: 0.55,
      ease: 'power3.out',
    })

    const tilt = gsap.quickTo(card.current, 'rotation', {
      duration: 0.55,
      ease: 'power3.out',
      overwrite: 'auto',
    })

    const onMove = (event) => {
      const rect = card.current.getBoundingClientRect()

      const x =
        (event.clientX - (rect.left + rect.width / 2)) /
        window.innerWidth

      const y =
        (event.clientY - (rect.top + rect.height / 2)) /
        window.innerHeight

      moveX(x * 18)
      moveY(y * 12)
      tilt(2 + x * 7)
    }

    const onLeave = () => {
      moveX(0)
      moveY(0)
      tilt(2)
    }

    card.current.addEventListener('pointermove', onMove)
    card.current.addEventListener('pointerleave', onLeave)

    return () => {
      swing.kill()
      card.current?.removeEventListener('pointermove', onMove)
      card.current?.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={card}
      className="portrait-system"
      aria-label="Portrait placeholder for Ravi Hivre"
    >
      <span className="portrait-string" aria-hidden="true" />

      <div className="portrait-frame">
        <div className="portrait-photo-stack">
          <img
            className="portrait-cartoon"
            src={profilePlaceholder}
            alt="Cartoon portrait placeholder"
          />

          <img
            className="portrait-original"
            src={raviOriginal}
            alt="Ravi Hivre"
          />
        </div>

        <span className="portrait-caption">
          RAVI HIVRE
          <br />
          PUNE, IN
        </span>
      </div>
    </div>
  )
}