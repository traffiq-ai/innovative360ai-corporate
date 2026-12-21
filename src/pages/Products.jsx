import { Link, Navigate, useParams } from 'react-router-dom'
import Arrow from '../components/Arrow'
import CampaignPreview from '../components/CampaignPreview'
import unburnIcon from '../assets/unburn/icon-256.png'
import unburnToday from '../assets/unburn/1-today.jpg'
import unburnTrends from '../assets/unburn/2-trends.jpg'
import './Products.css'

export const projects = [
  {
    id: 'unburn',
    name: 'UnBurn',
    category: 'Wellbeing',
    platform: 'Coming soon to iPhone',
    status: 'Coming soon',
    icon: unburnIcon,
    preview: unburnToday,
    previewAlt: 'UnBurn showing a sample burnout index and a suggestion to sort today’s tasks',
    screen: unburnTrends,
    alt: 'UnBurn showing a sample 90-day trend with a peak in late November',
    summary: 'A private, 30-second daily check-in helps you spot patterns in work stress and pick one small step for today.',
    question: 'Was it a tough day or a tough month?',
    description: 'A rough Monday can color your whole week. UnBurn brings two weeks of check-ins together so you can see how things have changed and what’s been weighing on you.',
    features: [
      ['Check in on your iPhone', 'Record how you’re feeling and, if you like, what made work difficult. Your check-ins stay on your phone.'],
      ['See the pattern', 'The burnout index reflects your last 14 days. UnBurn Pro adds longer views so you can look back over 30 or 90 days.'],
      ['Try one small change', 'If your workload keeps coming up, today’s step might be to decide which tasks to do, defer, or drop.'],
    ],
    site: 'https://unburn.innovative360ai.com/',
    action: 'Explore UnBurn',
    more: ['Take the free 2-minute check', 'https://unburn.innovative360ai.com/check/'],
  },
  {
    id: 'campaigns',
    name: 'Campaigns',
    category: 'Marketing',
    platform: 'Invite-only web platform',
    status: 'Invite only',
    icon: '/favicon.svg?v=2',
    summary: 'A marketing platform where teams plan campaigns, compare ads, and see which videos lead to app downloads.',
    question: 'Which ad led to more downloads?',
    description: 'In the seven-day example above, the studio video gets more clicks. Switch to downloads and the trail video comes out ahead. We built Campaigns so teams can see that difference before choosing their next ad.',
    features: [
      ['Plan together', 'Draft paid and organic campaigns, then compare estimated audience sizes before publishing a Meta ad.'],
      ['Compare ads side by side', 'See spend and clicks alongside first-time downloads that Apple attributes to each ad. When Apple hasn’t reported a count, Campaigns marks it as pending.'],
      ['Follow results over time', 'See ad performance and App Store trends in a daily report, along with views and watch time for YouTube videos and Shorts.'],
    ],
    site: 'https://campaigns.innovative360ai.com/',
    action: 'Sign in to Campaigns',
  },
  {
    id: 'effortarc',
    name: 'EffortArc',
    category: 'Fitness',
    platform: 'iPhone & Apple Watch',
    icon: '/effortarc/icon.png',
    site: '/effortarc/',
    more: ['Explore EffortArc features', '/effortarc/#features'],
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
    icon: '/medrecord/icon.png',
    site: '/medrecord/',
    more: ['Follow a sample visit', '/medrecord/journey/'],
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

export function Device({ project, featured = false, interactive = false }) {
  if (project.id === 'campaigns') return <CampaignPreview interactive={interactive} />
  return (
    <div className={`device ${project.id}-device`}>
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
              {project.id !== 'campaigns' && <img src={project.icon} width="70" height="70" alt="" />}
              <Device project={project} />
            </div>
            <div className="project-heading">
              <h3>{project.name}</h3>
              {project.status && <span>{project.status}</span>}
              <Arrow />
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
          {project.action ? (
            <>
              <a className="btn btn-accent" href={project.site}>{project.action} <Arrow /></a>
              <Link className="text-link" to="/contact">Start a project <Arrow /></Link>
            </>
          ) : (
            <>
              <Link className="btn btn-accent" to="/contact">Start a project <Arrow /></Link>
              <a className="text-link" href={`${project.site}#help`}>App support <Arrow /></a>
            </>
          )}
        </div>
      </div>
      <div className={`project-preview ${id}`}>
        <Device project={project} interactive />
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
        {project.more && <a className="text-link" href={project.more[1]}>{project.more[0]} <Arrow /></a>}
      </div>
    </article>
  )
}
