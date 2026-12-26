import { ArrowRight, ArrowUpRight, MoveUpRight, Sparkles, CirclePlay } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services, projects } from '../data/site'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid-bg"/>
        <div className="container hero-layout">
          <div className="hero-content">
            <span className="eyebrow"><i/> DIGITAL STUDIO FOR AMBITIOUS BRANDS</span>
            <h1>Build what’s <span className="gradient-text">next.</span><br/>Make it <em>matter.</em></h1>
            <p className="hero-description">We turn bold ideas into meaningful digital experiences through strategy, design, and technology.</p>
            <div className="hero-buttons"><Link className="button button-primary" to="/contact">Start a project <ArrowUpRight size={17}/></Link><Link className="button button-ghost" to="/projects"><CirclePlay size={17}/> Explore our work</Link></div>
            <div className="hero-meta"><div className="mini-avatars"><span>N</span><span>✳</span><span>✦</span></div><div><b>Creative minds. Clear outcomes.</b><small>Independent thinking, collaborative delivery.</small></div></div>
          </div>
          <div className="hero-visual" aria-label="Abstract digital design illustration">
            <div className="visual-halo"/><div className="visual-ring ring-a"/><div className="visual-ring ring-b"/>
            <div className="floating-label label-one"><span className="live-dot"/> AVAILABLE FOR PROJECTS</div>
            <div className="glass-panel main-panel"><div className="panel-top"><span>CREATIVE / 001</span><span>✳</span></div><div className="panel-title">Ideas into<br/><b>impact.</b></div><div className="panel-bottom"><span>STRATEGY × DESIGN × TECH</span><MoveUpRight size={22}/></div></div>
            <div className="glass-panel mini-panel"><span className="mini-icon"><Sparkles size={17}/></span><b>Future<br/>focused.</b><small>EST. FOR GROWTH</small></div>
            <div className="floating-label label-two">✦ &nbsp; DESIGN WITH PURPOSE</div>
            <div className="visual-star">✳</div>
          </div>
        </div>
        <div className="container hero-bottom"><span>SCROLL TO EXPLORE</span><div/><span>01 — 05</span></div>
      </section>
      <section className="intro-strip"><div className="container intro-strip-inner"><span>GOOD WORK STARTS WITH</span><b>Curiosity</b><i>✳</i><b>Clarity</b><i>✳</i><b>Craft</b><i>✳</i><b>Momentum</b></div></section>
      <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow"><i/> WHAT WE DO</span><h2>Small details.<br/><span>Big picture thinking.</span></h2></div><p>We bring the right people and ideas together to create digital work that looks sharp, feels intuitive, and moves your business forward.</p></div><div className="services-grid">{services.slice(0,3).map(service=><ServiceCard key={service.number} service={service}/>)}</div><div className="section-link-wrap"><Link className="underlined-link" to="/services">Explore all services <ArrowRight size={17}/></Link></div></div></section>
      <section className="work-section"><div className="container"><div className="section-heading"><div><span className="eyebrow"><i/> SELECTED WORK</span><h2>Made to move<br/><span>things forward.</span></h2></div><p>A glimpse at the kind of thoughtful digital experiences we love to create.</p></div><div className="projects-grid">{projects.map(project=><ProjectCard key={project.title} project={project}/>)}</div><div className="section-link-wrap"><Link className="underlined-link" to="/projects">See project feed <ArrowRight size={17}/></Link></div></div></section>
      <section className="closing-cta"><div className="container closing-inner"><span className="eyebrow"><i/> YOUR NEXT MOVE STARTS HERE</span><h2>Have a good idea?<br/><span>Let's give it a future.</span></h2><Link className="button button-light" to="/contact">Tell us about it <ArrowUpRight size={17}/></Link><div className="cta-orb">✳</div></div></section>
    </>
  )
}