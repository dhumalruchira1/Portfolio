import { useState } from 'react'
import {
  CheckCircle2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SocialLinks from './SocialLinks'
import { profile } from '../data/portfolio'
import '../styles/contact.css'

const EMPTY = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const next = {}

    if (!form.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (!form.subject.trim()) next.subject = 'Add a subject.'
    if (form.message.trim().length < 10) {
      next.message = 'Tell me a little more (at least 10 characters).'
    }

    setErrors(next)
    if (Object.keys(next).length) return

    setForm(EMPTY)
    setSent(true)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something together."
              description="Have a project, an internship or an idea worth discussing? My inbox is open."
            />

            <ul className="contact-list">
              <li>
                <span className="contact-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact-label">Email</span>
                  {profile.email ? (
                    <a href={`mailto:${profile.email}`} className="contact-value">
                      {profile.email}
                    </a>
                  ) : (
                    <p className="contact-empty">Add your email in src/data/portfolio.js</p>
                  )}
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact-label">Location</span>
                  {profile.location ? (
                    <p className="contact-value">{profile.location}</p>
                  ) : (
                    <p className="contact-empty">Add your city in src/data/portfolio.js</p>
                  )}
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">
                  <Sparkles size={18} />
                </span>
                <div>
                  <span className="contact-label">Availability</span>
                  <p className="contact-value">{profile.availability}</p>
                </div>
              </li>
            </ul>

            <div className="contact-social">
              <span className="contact-label">Find me online</span>
              <SocialLinks />
            </div>

            <div className="contact-note glass">
              <p>
                Prefer email? Reach out directly and I&apos;ll get back to you as soon
                as I can.
              </p>
            </div>
          </div>

          <Reveal delay={0.12} y={32}>
            {sent ? (
              <div className="contact-success glass" role="status">
                <span className="contact-success-icon">
                  <CheckCircle2 size={26} />
                </span>
                <h3>Message composed</h3>
                <p>
                  This is a front-end demo form, so nothing has been sent yet. Connect
                  an email service or backend to start receiving messages.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => setSent(false)}
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form className="contact-form glass" onSubmit={onSubmit} noValidate>
                <div className="form-grid">
                  <label className="field">
                    <span className="field-label">Name</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <em className="field-error">{errors.name}</em>}
                  </label>

                  <label className="field">
                    <span className="field-label">Email</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <em className="field-error">{errors.email}</em>}
                  </label>

                  <label className="field field--wide">
                    <span className="field-label">Subject</span>
                    <input
                      type="text"
                      name="subject"
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={update('subject')}
                      aria-invalid={Boolean(errors.subject)}
                    />
                    {errors.subject && <em className="field-error">{errors.subject}</em>}
                  </label>

                  <label className="field field--wide">
                    <span className="field-label">Message</span>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell me about your idea, role or project…"
                      value={form.message}
                      onChange={update('message')}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <em className="field-error">{errors.message}</em>}
                  </label>
                </div>

                <button type="submit" className="btn btn--primary form-submit">
                  Send message
                  <Send size={16} />
                </button>
                <p className="form-note">
                  Front-end demo form — messages aren&apos;t delivered until you connect
                  an email service.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
