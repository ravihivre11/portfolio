import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Flip, gsap } from '../../animations/gsap'

export function ProjectCard({ project }) {
  const card = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const element = card.current
    const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      .to(element, { y: -6, duration: 0.38 }, 0)
      .to(element.querySelector('.art-orb'), { scale: 1.32, x: 20, y: -12, duration: 0.48 }, 0)
      .to(element.querySelector('.art-panel'), { rotation: 2, x: 24, y: 14, duration: 0.44 }, 0)
      .to(element.querySelector('.art-line'), { rotation: -11, x: 25, duration: 0.45 }, 0)
      .to(element.querySelector('.project-open'), { x: -4, y: -4, duration: 0.35 }, 0)
    const enter = () => timeline.play()
    const leave = () => timeline.reverse()
    element.addEventListener('pointerenter', enter)
    element.addEventListener('pointerleave', leave)
    return () => { timeline.kill(); element.removeEventListener('pointerenter', enter); element.removeEventListener('pointerleave', leave) }
  }, [])

  const enterProject = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate(`/projects/${project.id}`)
      return
    }

    const source = card.current
    const rect = source.getBoundingClientRect()
    const overlay = document.createElement('div')
    overlay.className = `project-transition accent-${project.accent}`
    overlay.innerHTML = `<span class="project-transition-number">${project.number}</span><div class="project-transition-orb"></div><div class="project-transition-copy"><p>${project.category}</p><h1>${project.title}</h1><span>${project.subtitle}</span></div>`
    Object.assign(overlay.style, {
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      borderRadius: getComputedStyle(source).borderRadius,
    })
    document.body.appendChild(overlay)

    const state = Flip.getState(overlay)
    gsap.set(overlay, { left: 0, top: 0, width: '100vw', height: '100vh', borderRadius: 0 })

    const transition = Flip.from(state, { duration: 0.7, ease: 'power4.inOut', absolute: true })
    transition
      .eventCallback('onComplete', () => {
        navigate(`/projects/${project.id}`)
        gsap.to(overlay, { opacity: 0, duration: 0.28, delay: 0.08, ease: 'power2.out', onComplete: () => overlay.remove() })
      })
  }

  return <article ref={card} className={`project-card accent-${project.accent}`}><div className="project-card-top"><span>{project.number}</span><span>{project.category}</span></div><div className="project-art" aria-hidden="true"><span className="art-orb" /><span className="art-panel">{project.subtitle}</span><span className="art-line" /></div><div className="project-card-bottom"><div><h3>{project.title}</h3><p>{project.description}</p></div><Link to={`/projects/${project.id}`} onClick={enterProject} className="project-open" aria-label={`View ${project.title} project`}><ArrowUpRight size={20} /></Link></div></article>
}
