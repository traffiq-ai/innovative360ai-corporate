import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Arrow from './Arrow'
import './Navbar.css'

export const navLinks = [
  { path: '/#services', label: 'Services' },
  { path: '/#work', label: 'Our work' },
  { path: '/#process', label: 'Process' },
  { path: '/about', label: 'About' },
]

export function Brand() {
  return (
    <Link className="brand" to="/">
      <img src="/favicon.svg?v=2" width="40" height="40" alt="" />
      Innovative 360 AI
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])

  function handleEscape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="navbar container">
        <Brand />
        <button className="menu-toggle" ref={toggle} type="button" aria-controls="navigation"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'is-open' : ''}>
          {navLinks.map(({ path, label }) => (
            <Link key={path} to={path} onClick={() => setOpen(false)}
              aria-current={location.pathname === path ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <Link to="/contact" className="btn">Let’s talk <Arrow /></Link>
      </div>
    </header>
  )
}
