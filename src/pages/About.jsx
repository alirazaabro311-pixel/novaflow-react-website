import { ArrowUpRight, Compass, HeartHandshake, Lightbulb } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'

const values = [
  { icon: Compass, title: 'Purpose before pixels', text: 'We start by understanding the problem, the people, and the outcome that matters.' },
  { icon: Lightbulb, title: 'Curiosity is a superpower', text: 'Fresh perspectives and thoughtful questions lead to stronger ideas.' },
  { icon: HeartHandshake, title: 'Better, together', text: 'Open communication and collaboration make the work better at every step.' }
]

export default function About() {
  return <>
    <PageIntro eyebrow="GET TO KNOW US" title="A studio with" accent="a point of view." description="We believe the best digital work brings people, purpose, and possibility together."/>
    <section className="section"><div className="container about-story"><div className="story-art"><div className="story-orbit"/><div className="story-letter">n<span>.</span></div><div className="story-note">THINK<br/>BEYOND<br/>TODAY.</div></div><div className="story-copy"><span className="eyebrow"><i/> THE NOVAFLOW APPROACH</span><h2>Make the complex<br/><span>feel effortless.</span></h2><p>NovaFlow is a digital studio built around one simple idea: great experiences should make life easier. We combine creative thinking with practical technology to help businesses show up with confidence.</p><p>From the first conversation to the final detail, we focus on work that is clear, useful, and made to grow with you.</p><Link to="/contact" className="underlined-link">Let's work together <ArrowUpRight size={17}/></Link></div></div></section>
    <section className="values-section"><div className="container"><span className="eyebrow"><i/> WHAT WE BELIEVE</span><div className="section-heading"><h2>Good principles.<br/><span>Better outcomes.</span></h2><p>Our values aren't wall art. They're how we make decisions, solve problems, and work with people.</p></div><div className="values-grid">{values.map((v,i)=>{const Icon=v.icon;return <article className="value-card" key={v.title}><span className="value-number">0{i+1}</span><Icon size={25}/><h3>{v.title}</h3><p>{v.text}</p></article>})}</div></div></section>
  </>
}