import { useState } from 'react'
import Arrow from '../components/Arrow'
import ProtectedEmail, { emailForAction } from '../components/ProtectedEmail'
import './Contact.css'

export default function Contact() {
  const [status, setStatus] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const address = emailForAction(event)
    if (!address) return
    const data = new FormData(event.currentTarget)
    const subject = `Project inquiry — ${data.get('project')}`
    const body = `${data.get('message').trim()}\r\n\r\n${data.get('name').trim()}\r\n${data.get('email').trim()}`

    if (event.nativeEvent.submitter?.value === 'copy') {
      try {
        await navigator.clipboard.writeText(`${subject}\n\n${body}`)
        setStatus('Brief copied. Paste it into an email to ' + address + '.')
      } catch {
        setStatus('Couldn’t copy automatically. Select your project details and copy them into your email.')
      }
      return
    }

    setStatus('Send the draft in your email app. If it didn’t open, copy the brief and email us directly.')
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="container section contact">
      <div className="page-intro">
        <p className="eyebrow">Get in touch</p>
        <h1>Start a <em>project.</em></h1>
        <p className="lead">What should your app help people do? Tell us who it’s for and what you’d like to build first.</p>
        <ProtectedEmail className="text-link" />
      </div>

      <form className="brief" onSubmit={handleSubmit} onChange={() => setStatus('')}>
        <label>Your name
          <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength="80" />
        </label>
        <label>Email
          <input name="email" type="email" autoComplete="email" required maxLength="180" />
        </label>
        <label className="full">What do you need?
          <select name="project">
            <option>Not sure yet</option>
            <option>Mobile app</option>
            <option>Web app</option>
            <option>Mobile and web apps</option>
            <option>AI integration</option>
            <option>UI/UX design</option>
            <option>Updates to an existing app</option>
          </select>
        </label>
        <label className="full">Project details
          <textarea name="message" required rows="5" maxLength="800" placeholder="What’s the idea? Include any timing or budget you have in mind."
            onChange={event => event.target.setCustomValidity(event.target.value.trim() ? '' : 'Please describe your project.')} />
        </label>
        <p className="full">Review and send the draft in your email app, or copy the brief to use in webmail.</p>
        <div className="actions full">
          <button className="btn btn-accent" type="submit" value="draft">Open email draft <Arrow /></button>
          <button className="text-link" type="submit" value="copy">Copy brief</button>
        </div>
        <p className="full" role="status">{status}</p>
      </form>
    </section>
  )
}
