import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return <section className="not-found"><div className="container"><span className="eyebrow"><i/> LOST IN THE FLOW</span><h1>404<span>.</span></h1><h2>This page took a different route.</h2><p>The page you're looking for doesn't exist or may have moved.</p><Link className="button button-primary" to="/"><ArrowLeft size={17}/> Back home</Link></div></section>
}