import SocialLinks from './SocialLinks'
import { navLinks, profile } from '../data/portfolio'
import '../styles/footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="outro" className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="footer-logo" href="#home">
              <span className="nav-logo-mark">{profile.initials}</span>
              <span>{profile.name}</span>
            </a>
            <p className="footer-tagline">{profile.subtitle}</p>
            <span className="footer-role">{profile.role}</span>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col--social">
            <h4>Elsewhere</h4>
            <SocialLinks />
            <a className="footer-mail" href="#contact">
              Start a conversation
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {profile.name}. All rights reserved.
          </span>
          <span>Designed &amp; built with React, Vite &amp; Framer Motion.</span>
        </div>
      </div>
    </footer>
  )
}
