import { useState } from 'react'
import { Link } from 'react-router-dom'
import Arrow from '../components/Arrow'
import Products, { Device, projects } from './Products'
import './Home.css'

const services = [
  {
    name: 'Mobile apps',
    icon: <><rect x="10" y="3" width="20" height="34" rx="5" /><path d="M17 32h6" /></>,
    copy: 'Native and cross-platform apps for iOS and Android, from prototype to store release.',
  },
  {
    name: 'Web apps',
    icon: <><rect x="3" y="6" width="34" height="28" rx="4" /><path d="M3 14h34M9 10h.2M14 10h.2M17 20l-4 4 4 4M23 20l4 4-4 4" /></>,
    copy: 'Customer portals, dashboards, and internal tools that connect to the systems you use.',
  },
  {
    name: 'AI integration',
    icon: <path d="M17 6c1.8 10.5 4.5 13.2 15 15-10.5 1.8-13.2 4.5-15 15-1.8-10.5-4.5-13.2-15-15 10.5-1.8 13.2-4.5 15-15ZM32 2v10M27 7h10M32 29v7M28.5 32.5h7" />,
    copy: 'Transcription, search, and drafting tools that put your team in control of the final result.',
  },
  {
    name: 'UI/UX design',
    icon: <><path d="M20 3 2 13l18 10 18-10L20 3ZM3 21l17 9 17-9M3 28l17 9 17-9" /></>,
    copy: 'Interactive prototypes and interface design so you can test key tasks before development.',
  },
]

const milestones = [
  {
    version: 'First version',
    description: 'We build a working app from your requirements. You have two weeks to test it and send us your feedback.',
    payment: 'Due after review',
  },
  {
    version: 'Revised version',
    description: 'We deliver your requested changes within one week of receiving your feedback. You then have another two weeks to review the update.',
    payment: 'Due on delivery',
  },
  {
    version: 'Final version',
    description: 'We make your final changes and deliver the completed app.',
    payment: 'Due on delivery',
  },
]

const process = [
  ['Define the first release', 'We walk through the task your customer or team needs to complete. Together we choose the features that belong in the first release and agree on a scope, timeline, and budget.'],
  ['Design and prototype', 'Try the main screens in a clickable prototype. We watch where people get stuck, refine the interface, and confirm the flow before we build.'],
  ['Build and test', 'We develop in small releases you can try on your own devices. We connect the app to your systems and test how it handles real data, errors, and interruptions.'],
  ['Launch and improve', 'We prepare the app for the stores or deploy it to the web. After launch, we review feedback with you and plan fixes and updates around what people actually use.'],
]

function AppPreview() {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  function changePreview(step) {
    setIndex(current => (current + step + projects.length) % projects.length)
  }

  return (
    <figure className="preview" aria-label="Featured apps">
      <div className="preview-stage">
        <img className="loop" src="/images/studio-loop.webp" width="1254" height="1254" fetchpriority="high" alt="" />
        <Device project={project} key={project.id} featured />
      </div>
      <figcaption>
        <button type="button" aria-label="Previous app" onClick={() => changePreview(-1)}><Arrow direction="left" /></button>
        <div aria-live="polite" aria-atomic="true">
          <Link to={`/work/${project.id}`}>
            <img src={project.icon} width="24" height="24" alt="" />
            {project.name}
            <span>{project.status || project.category}</span>
          </Link>
        </div>
        <button type="button" aria-label="Next app" onClick={() => changePreview(1)}><Arrow direction="right" /></button>
      </figcaption>
    </figure>
  )
}

export default function Home() {
  return (
    <>
      <section className="container hero">
        <div className="hero-copy">
          <p className="eyebrow">App development studio</p>
          <h1>We build apps<br />people <em>love.</em></h1>
          <p className="lead">We design and build custom mobile and web apps for startups and established businesses, from prototype to launch.</p>
          <div className="actions">
            <Link to="/contact" className="btn btn-accent">Start a project <Arrow /></Link>
            <Link to="/#work" className="text-link">View our work <Arrow direction="down" /></Link>
          </div>
        </div>
        <AppPreview />
      </section>

      <section className="services" id="services" aria-label="Services">
        <div className="container service-list">
          {services.map(service => (
            <article key={service.name}>
              <svg width="38" height="38" viewBox="0 0 40 40" strokeWidth="2.2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
                {service.icon}
              </svg>
              <h2>{service.name}</h2>
              <p>{service.copy}</p>
            </article>
          ))}
        </div>
        <section className="container pricing" id="pricing" aria-labelledby="pricing-heading">
          <div>
            <h2 id="pricing-heading">iOS app and static website</h2>
            <p className="price-total">$3,000 <span>fixed price</span></p>
            <p className="lead">You get three versions of your app and two rounds of feedback.</p>
            <p className="hosting">The price covers your custom domain and hosting fees for the first year. We set up Amazon S3, Amazon CloudFront, and an SSL certificate if required.</p>
            <p className="backend-note">Backend services cost extra.</p>
            <Link to="/contact" className="btn btn-accent">Start a project <Arrow /></Link>
          </div>
          <ol aria-label="Payment schedule">
            {milestones.map(({ version, description, payment }, i) => (
              <li key={version}>
                <span className="stage-number" aria-hidden="true">0{i + 1}</span>
                <h3>{version}</h3>
                <p>{description}</p>
                <p className="installment"><strong>$1,000</strong> {payment}</p>
              </li>
            ))}
          </ol>
        </section>
      </section>

      <Products />

      <section id="process" className="container section process" aria-labelledby="process-heading">
        <h2 id="process-heading">How we work</h2>
        <div>
          {process.map(([step, text], i) => (
            <details key={step} open={i === 0}>
              <summary><span>0{i + 1}</span>{step}</summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
