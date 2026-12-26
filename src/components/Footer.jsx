import { ArrowUpRight, Instagram, Linkedin, Github } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div><Link to="/" className="brand footer-brand">nova<span>flow.</span></Link><p>Thoughtful digital experiences.<br />Built for what comes next.</p></div>
          <div className="footer-cta"><span>HAVE A PROJECT IN MIND?</span><Link to="/contact">Let's create something <ArrowUpRight size={18} /></Link></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} NovaFlow Studio. All rights reserved.</span><div className="socials"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={17}/></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="https://github.com/" aria-label="GitHub"><Github size={17}/></a></div><span>Made with intention <b>✳</b></span></div>
      </div>
    </footer>
  )
}