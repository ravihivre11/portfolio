import { useState } from 'react'
import { gsap } from '../../animations/gsap'
import { TechGrid } from '../TechGrid/TechGrid'

const tabs = ['Resume', 'Certifications', 'Tech Stack']

export function Skills() {
  const [active, setActive] = useState('Tech Stack')

  const select = (tab) => {
    setActive(tab)
    if (tab !== 'Tech Stack') {
      gsap.fromTo('.skills-message', { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' })
    }
  }

  return (
    <section className="panel skills" id="skills">
      <p className="section-index">03 — CAPABILITIES</p>
      <div className="skills-intro">
        <h2>Portfolio<br /><em>Showcase</em></h2>
        <p>Explore my journey through my resume, certifications, and technical expertise.</p>
      </div>

      <div className="selector" role="tablist" aria-label="Portfolio categories">
        {tabs.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === tab}
            className={active === tab ? 'active' : ''}
            onClick={() => select(tab)}
            key={tab}
          >
            {tab}
            {tab === 'Resume' && <small>PDF ready</small>}
            {tab === 'Certifications' && <small>image ready</small>}
          </button>
        ))}
      </div>

      {active === 'Tech Stack' && <TechGrid />}

      {active === 'Resume' && (
        <div className="skills-message document-message" role="tabpanel">
          <strong>Resume</strong>
          <div className="document-actions">
            <a href="/resume/ravi-hivre-resume.pdf" target="_blank" rel="noreferrer">View PDF ↗</a>
            <a href="/resume/ravi-hivre-resume.pdf" download="Ravi-Hivre-Resume.pdf">Download PDF ↓</a>
          </div>
        </div>
      )}

      {active === 'Certifications' && (
        <div className="skills-message certification-message" role="tabpanel">
          <strong>Certifications</strong>
          <img
            className="certification-image"
            src="/certifications/ravi-hivre-certification.jpg"
            alt="Ravi Hivre certification"
          />
        </div>
      )}
    </section>
  )
}
