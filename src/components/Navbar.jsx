import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import { useDeck } from '../deck-context'
import '../styles/navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const deck = useDeck()
  const active = deck?.activeId ?? 'home'

  const goTo = (id) => (event) => {
    event.preventDefault()
    setOpen(false)
    deck?.go(id)
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="nav-shell">
        <nav className="nav container" aria-label="Primary">
          <a
            className="nav-logo"
            href="#home"
            aria-label={`${profile.name} — home`}
            onClick={goTo('home')}
          >
            <span className="nav-logo-mark">{profile.initials}</span>
            <span className="nav-logo-text">
              {profile.firstName}
              <span className="nav-logo-dot">.</span>
            </span>
          </a>

          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={active === link.id ? 'is-active' : ''}
                  aria-current={active === link.id ? 'page' : undefined}
                  onClick={goTo(link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a className="nav-cta" href="#contact" onClick={goTo('contact')}>
              Let&apos;s talk
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.ul
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
            >
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + index * 0.045 }}
                >
                  <a
                    href={`#${link.id}`}
                    className={active === link.id ? 'is-active' : ''}
                    aria-current={active === link.id ? 'page' : undefined}
                    onClick={goTo(link.id)}
                  >
                    <span className="mobile-index">0{index + 1}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <a
              className="btn btn--primary mobile-cta"
              href="#contact"
              onClick={goTo('contact')}
            >
              Start a conversation
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
