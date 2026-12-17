import { useLayoutEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import { Project, projects } from './pages/Products'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import SmsTerms from './pages/SmsTerms'

const titles = {
  '/': 'Custom Mobile & Web App Development',
  '/about': 'About the Studio',
  '/contact': 'Start a Project',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms of Service',
  '/sms-terms': 'SMS Terms of Service',
  '/careers': 'Careers',
  '/press': 'Press',
  '/cookies': 'Cookie Policy',
  ...Object.fromEntries(projects.map(p => [`/work/${p.id}`, p.name])),
}

function PageNavigation() {
  const location = useLocation()
  useLayoutEffect(() => {
    document.title = `${titles[location.pathname] || 'Page not found'} | Innovative 360 AI`
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [location])
  return null
}

function MessagePage() {
  const { pathname } = useLocation()
  return (
    <section className="container section page-intro">
      <h1>{titles[pathname] || 'Page not found'}</h1>
      <p className="lead">{titles[pathname] ? 'This page is coming soon.' : 'We couldn’t find that page.'}</p>
      <Link to="/" className="btn">Go home</Link>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <PageNavigation />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Navigate replace to="/#work" />} />
          <Route path="/work/:id" element={<Project />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/sms-terms" element={<SmsTerms />} />
          <Route path="*" element={<MessagePage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
