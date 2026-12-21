import { Link, useLocation } from 'react-router-dom'
import { Brand, navLinks } from './Navbar'
import Arrow from './Arrow'
import { projects } from '../pages/Products'
import './Footer.css'

export default function Footer() {
  const { pathname } = useLocation()
  return (
    <footer className="site-footer">
      <div className="container">
        {pathname !== '/contact' && (
          <div className="footer-cta">
            <h2>Have an app in mind?</h2>
            <Link to="/contact" className="btn btn-accent">Start a project <Arrow /></Link>
          </div>
        )}
        <div className="footer-main">
          <div>
            <Brand />
            <p>App development studio<br />Los Angeles, California</p>
          </div>
          <div>
            <h3>Studio</h3>
            {navLinks.map(({ path, label }) => <Link to={path} key={path}>{label}</Link>)}
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h3>Products</h3>
            {projects.map(project => (
              <a key={project.id} href={project.site}>
                {project.name}{project.id === 'campaigns' && ' sign-in'}
              </a>
            ))}
          </div>
          <div>
            <h3>Legal</h3>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of service</Link>
            <Link to="/sms-terms">SMS terms</Link>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Innovative 360 AI. All rights reserved.</p>
      </div>
    </footer>
  )
}
