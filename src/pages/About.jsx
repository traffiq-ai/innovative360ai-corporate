import { Link } from 'react-router-dom'
import Arrow from '../components/Arrow'
import './About.css'

export default function About() {
  return (
    <div className="container section about">
      <section className="page-intro">
        <p className="eyebrow">About the studio</p>
        <h1>Innovative <em>360 AI</em></h1>
        <p className="lead">We’re an app development studio in Los Angeles. We help businesses turn the way they work into software their customers and teams can use every day.</p>
        <Link className="btn btn-accent" to="/contact">Talk to us <Arrow /></Link>
      </section>
      <img src="/images/studio-loop.webp" alt="" width="1254" height="1254" />
      <section className="approach">
        <h2>We build our own apps, too.</h2>
        <div>
          <p>We know what it takes to make an app useful after the first download. In <Link to="/work/effortarc">EffortArc</Link>, that means letting a runner see how their effort changed over a workout. In <Link to="/work/medrecord">MedRecord</Link>, it means making a draft easy for a clinician to check before signing.</p>
          <p>We start your project the same way. Show us the task people repeat, the screen they struggle with, or the spreadsheet they’ve outgrown. We’ll prototype a better way to do it, then build and test it with you.</p>
          <Link className="text-link" to="/#process">How we work <Arrow /></Link>
        </div>
      </section>
    </div>
  )
}
