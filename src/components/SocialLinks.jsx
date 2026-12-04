import { Github, Linkedin } from 'lucide-react'
import { profile } from '../data/portfolio'

const ICONS = { github: Github, linkedin: Linkedin }

export default function SocialLinks({ className = '', onPlaceholder }) {
  return (
    <div className={`social-links ${className}`}>
      {profile.socials.map((social) => {
        const Icon = ICONS[social.id] || Github

        if (social.href) {
          return (
            <a
              key={social.id}
              className="social-link"
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.label}
              title={social.label}
            >
              <Icon size={18} />
            </a>
          )
        }

        return (
          <button
            key={social.id}
            type="button"
            className="social-link is-placeholder"
            aria-label={`${social.label} — profile link coming soon`}
            title={`Add your ${social.label} URL in src/data/portfolio.js`}
            onClick={() =>
              onPlaceholder?.(
                `Add your ${social.label} profile URL in src/data/portfolio.js (profile.socials).`,
              )
            }
          >
            <Icon size={18} />
          </button>
        )
      })}
    </div>
  )
}
