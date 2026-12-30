import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Download,
} from 'lucide-react'
import useTypewriter from '../hooks/useTypewriter'
import LazyHeroScene from './LazyHeroScene'
import SocialLinks from './SocialLinks'
import { profile } from '../data/portfolio'
import '../styles/hero.css'

export default function Hero() {
  const typed = useTypewriter(profile.roles)
  const [notice, setNotice] = useState('')
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const showNotice = (message) => {
    setNotice(message)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setNotice(''), 6000)
  }

  const onResumeClick = (event) => {
    if (!profile.resumeUrl) {
      event.preventDefault()
      showNotice('Add your resume PDF to /public, then set profile.resumeUrl in src/data/portfolio.js.')
    }
  }

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-badge-dot" aria-hidden="true" />
            {profile.availability}
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I&apos;m <span className="hero-name">Ruchira Dhumal</span>
          </motion.h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {profile.subtitle}
          </motion.p>

          <motion.div
            className="hero-type"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
          >
            <span className="sr-only">{profile.role}</span>
            <span className="hero-type-prefix" aria-hidden="true">
              Currently
            </span>
            <span className="hero-type-word" aria-hidden="true">
              {typed}
            </span>
            <span className="hero-caret" aria-hidden="true" />
          </motion.div>

          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {profile.description}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36 }}
          >
            <a className="btn btn--primary" href="#projects">
              Explore my work
              <ArrowDown size={17} />
            </a>
            <a
              className="btn btn--ghost"
              href={profile.resumeUrl || '#resume'}
              onClick={onResumeClick}
            >
              <Download size={17} />
              Download resume
            </a>
          </motion.div>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.46 }}
          >
            <SocialLinks onPlaceholder={showNotice} />
            <span className="hero-meta-line" aria-hidden="true" />
            <a className="hero-meta-link" href="#contact">
              Say hello
              <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {notice && (
            <motion.p
              className="notice"
              role="status"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {notice}
            </motion.p>
          )}
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-visual-glow" aria-hidden="true" />
          <div className="hero-scene" aria-hidden="true">
            <LazyHeroScene />
          </div>
          <div className="hero-frame" aria-hidden="true" />
          <motion.span
            className="hero-chip hero-chip--one"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Code2 size={14} />
            React · Node
          </motion.span>
          <motion.span
            className="hero-chip hero-chip--two"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            <BrainCircuit size={14} />
            AI &amp; ML
          </motion.span>
          <motion.span
            className="hero-chip hero-chip--three"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          >
            <Cloud size={14} />
            AWS Cloud
          </motion.span>
        </motion.div>
      </div>

      <a className="hero-scroll" href="#about" aria-label="Scroll to about section">
        <span>Scroll to explore</span>
        <ArrowUpRight size={15} className="hero-scroll-icon" />
      </a>
    </section>
  )
}
