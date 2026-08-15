import { ArrowLeft, ArrowUpRight, Code2, Globe2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ProjectOverview({ project }) {
  return <main className={`project-page accent-${project.accent}`}>
    <Link className="back-link" to="/" onClick={() => sessionStorage.setItem('portfolio-return-target', 'projects')}><ArrowLeft size={17}/> Back to work</Link>
    <section className="case-hero">
      <div><p className="section-index">PROJECT {project.number} — {project.category}</p><h1>{project.title}</h1><p>{project.description}</p></div>
      <div className="case-art"><span>{project.subtitle}</span></div>
    </section>
    <section className="case-content">
      <div><p className="section-index">OVERVIEW</p><h2>Built with intent.<br /><em>More details soon.</em></h2></div>
      <div className="case-copy">
        <p>The project case study is structured and ready for Ravi&apos;s final implementation details, technology choices, and visual assets.</p>
        <dl><dt>Project status</dt><dd>{project.status}</dd><dt>Technology</dt><dd>To be confirmed</dd></dl>
        <div className="project-links" aria-label={`${project.title} links`}>
          <p className="section-index">LINKS</p>
          {project.live && <a className="external-link" href={project.live} target="_blank" rel="noreferrer"><Globe2 size={17}/> Visit live site <ArrowUpRight size={17}/></a>}
          <a className="external-link" href="https://github.com/ravihivre11" target="_blank" rel="noreferrer"><Code2 size={17}/> View GitHub profile <ArrowUpRight size={17}/></a>
        </div>
      </div>
    </section>
  </main>
}
