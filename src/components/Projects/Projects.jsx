import { projects } from '../../data/projects'
import { ProjectCard } from '../ProjectCard/ProjectCard'

export function Projects() {
 return <section className="panel projects" id="projects"><div className="section-heading"><p className="section-index">02 — SELECTED WORK</p><h2>Things I&apos;m<br /><em>building.</em></h2><p>Projects grounded in curiosity, utility, and careful interaction.</p></div><div className="project-list">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div></section>
}
