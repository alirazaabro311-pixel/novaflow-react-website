import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/site'

export default function Services() {
  return <>
    <PageIntro eyebrow="WHAT WE BRING TO THE TABLE" title="The right tools for" accent="what's next." description="A flexible mix of creative, technical, and strategic services designed around your goals."/>
    <section className="section"><div className="container"><div className="services-grid all-services">{services.map(service=><ServiceCard key={service.number} service={service}/>)}</div></div></section>
    <section className="closing-cta compact-cta"><div className="container closing-inner"><span className="eyebrow"><i/> LET'S FIND YOUR STARTING POINT</span><h2>Not sure what you need?<br/><span>We can figure it out.</span></h2><Link className="button button-light" to="/contact">Talk to our team <ArrowUpRight size={17}/></Link></div></section>
  </>
}