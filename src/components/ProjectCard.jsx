import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.tone}`}><div className="project-window"><div className="window-dots"><i/><i/><i/></div><div className="mock-lines"><b/><b/><b/></div><div className="mock-orb"/></div><span className="project-stamp">N<span>.</span></span></div>
      <div className="project-info"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div><span className="project-arrow"><ArrowUpRight size={19}/></span></div>
      <p>{project.description}</p>
    </article>
  )
}