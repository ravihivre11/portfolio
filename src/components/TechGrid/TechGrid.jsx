import { skills } from '../../data/skills'
export function TechGrid() { return <div className="tech-grid">{skills.map(({ name, category }) => <article className="tech-card" key={name}><span>{category}</span><strong>{name}</strong><b>↗</b></article>)}</div> }
