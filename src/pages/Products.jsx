import { Link, Navigate, useParams } from 'react-router-dom'
import Arrow from '../components/Arrow'
import './Products.css'

export const projects = [
  {
    id: 'effortarc',
    name: 'EffortArc',
    category: 'Fitness',
    platform: 'iPhone & Apple Watch',
    preview: '/effortarc/hiking.png',
    previewAlt: 'EffortArc showing a live hiking workout with heart rate zones and GPS distance',
    screen: '/effortarc/workout.png',
    alt: 'EffortArc run summary with a heart rate graph and time in each training zone',
    summary: 'A workout tracker that turns live heart rate readings into a clear picture of training intensity and recovery.',
    question: 'How hard was that run?',
    description: 'A single average can hide the difference between a steady jog and a series of sprints. We built EffortArc to show runners where their effort changed, how long they spent in each zone, and how quickly their heart rate came down.',
    features: [
      ['Choose how to track', 'Start with an iPhone or Apple Watch. For live heart rate on iPhone, connect a Bluetooth sensor or use supported AirPods through Apple Health.'],
      ['Review a workout', 'Trace a point on the chart to see the exact reading. The same screen breaks down time in each zone and recovery after the finish.'],
      ['Plan the next session', 'A weekly planner in EffortArc Pro adapts to the equipment available at home or in the gym. Animated demonstrations guide each exercise.'],
    ],
  },
  {
    id: 'medrecord',
    name: 'MedRecord',
    category: 'Healthcare',
    platform: 'iPhone & iPad',
    preview: '/medrecord/journey/shots/1-schedule.jpg',
    previewAlt: 'MedRecord daily schedule showing two sample appointments',
    screen: '/medrecord/journey/shots/3-record.jpg',
    alt: 'MedRecord recording screen for a sample appointment with consent confirmed',
    summary: 'An iPhone and iPad app that helps clinicians turn a recorded visit into a draft note they can check, sign, and share.',
    question: 'How can a clinician spend less time typing?',
    description: 'We built MedRecord around the steps of a physical therapy or chiropractic visit. Clinicians can record a conversation with consent, review a draft against its source, and hand the signed note to their practice’s existing record system.',
    features: [
      ['Prepare for the visit', 'The daily schedule brings appointments, intake, and consent together. Clinicians can see which steps are still open before they start recording.'],
      ['Draft on the device', 'Transcription runs on the iPhone or iPad. On supported devices, Apple Intelligence drafts the note for the clinician to review.'],
      ['Check the details', 'MedRecord highlights statements that need a closer look. The clinician edits and signs the note before copying it into the practice’s record system.'],
    ],
  },
]

export function Device({ project, featured = false }) {
  return (
    <div className="device">
      <div className="device-frame">
        <img src={featured ? project.preview : project.screen} alt={featured ? project.previewAlt : project.alt} />
      </div>
    </div>
  )
}

export default function Products() {
  return (
    <section id="work" className="container section work" aria-labelledby="work-heading">
      <h2 id="work-heading">Selected work</h2>
      <div className="projects">
        {projects.map(project => (
          <Link className="project" to={`/work/${project.id}`} key={project.id}>
            <div className={`project-art ${project.id}`}>
              <img src={`/${project.id}/icon.png`} width="70" height="70" alt="" />
              <Device project={project} />
            </div>
            <div className="project-heading">
              <h3>{project.name}</h3><Arrow />
            </div>
            <p>{project.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function Project() {
  const { id } = useParams()
  const project = projects.find(item => item.id === id)
  if (!project) return <Navigate replace to="/#work" />
  return (
    <article className="container section project-detail">
      <div className="page-intro">
        <Link to="/#work" className="text-link"><Arrow direction="left" /> All work</Link>
        <p className="eyebrow">{project.category} · {project.platform}</p>
        <h1>{project.name}</h1>
        <p className="lead">{project.summary}</p>
        <div className="actions">
          <Link className="btn btn-accent" to="/contact">Start a project <Arrow /></Link>
          <a className="text-link" href={`/${id}/#help`}>App support <Arrow /></a>
        </div>
      </div>
      <div className={`project-preview ${id}`}>
        <Device project={project} />
      </div>
      <div className="project-story">
        <h2>{project.question}</h2>
        <p className="lead">{project.description}</p>
        {project.features.map(([title, text]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
        {id === 'medrecord'
          ? <a className="text-link" href="/medrecord/journey/">Follow a sample visit <Arrow /></a>
          : <a className="text-link" href="/effortarc/#features">Explore EffortArc features <Arrow /></a>}
      </div>
    </article>
  )
}
