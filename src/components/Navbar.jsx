import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Projects', '/projects']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-icon"><Sparkles size={17} /></span>
          nova<span>flow.</span>
        </Link>
        <button className="mobile-menu" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === '/'} onClick={close}>{label}</NavLink>
          ))}
          <Link className="nav-contact" to="/contact" onClick={close}>Let's talk <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  )
}