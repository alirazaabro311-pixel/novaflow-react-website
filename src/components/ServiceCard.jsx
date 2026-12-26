import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service }) {
  const Icon = service.icon
  return (
    <article className="service-card">
      <div className="service-card-top"><span className="service-icon"><Icon size={22}/></span><span className="service-number">{service.number}</span></div>
      <h3>{service.title}</h3><p>{service.text}</p>
      <div className="tag-list">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <Link to="/contact" className="card-link">Discuss a project <ArrowUpRight size={16}/></Link>
    </article>
  )
}