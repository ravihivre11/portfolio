import { Navigate, useParams } from 'react-router-dom'
import { getProject } from '../data/projects'
import { ProjectOverview } from '../components/ProjectOverview/ProjectOverview'
export function ProjectDetails() { const { id } = useParams(); const project = getProject(id); return project ? <ProjectOverview project={project} /> : <Navigate to="/" replace /> }
