import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Education from './Education'
import Certifications from './Certifications'
import Contact from './Contact'
import Footer from './Footer'
import BackToTop from './BackToTop'
import { DeckContext } from '../deck-context'
import '../styles/deck.css'

const SLIDES = [
  { id: 'home', label: 'Home', Component: Hero },
  { id: 'about', label: 'About', Component: About },
  { id: 'skills', label: 'Skills', Component: Skills },
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'education', label: 'Education', Component: Education },
  { id: 'certifications', label: 'Certifications', Component: Certifications },
  { id: 'contact', label: 'Contact', Component: Contact },
  { id: 'outro', label: 'Outro', Component: Footer },
]

const COMPACT_QUERY = '(max-width: 900px)'
const LOCK_MS = 900
const WHEEL_THRESHOLD = 48
const clamp = (value) => Math.min(SLIDES.length - 1, Math.max(0, value))

const slideIndexFromHash = () => {
  const id = decodeURIComponent(window.location.hash.slice(1))
  const found = SLIDES.findIndex((slide) => slide.id === id)
  return found < 0 ? 0 : found
}

export default function Deck() {
  const [index, setIndex] = useState(slideIndexFromHash)
  const [compact, setCompact] = useState(() => window.matchMedia(COMPACT_QUERY).matches)
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth)

  const deckRef = useRef(null)
  const lockRef = useRef(false)
  const accRef = useRef(0)
  const lockTimer = useRef(null)

  useEffect(() => {
    const query = window.matchMedia(COMPACT_QUERY)
    const onChange = () => setCompact(query.matches)
    onChange()
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('deck-mode', !compact)
    return () => document.documentElement.classList.remove('deck-mode')
  }, [compact])

  useEffect(() => () => window.clearTimeout(lockTimer.current), [])

  // Keep the URL hash in sync with the active slide so links and Back work
  useEffect(() => {
    const id = SLIDES[index].id
    const current = decodeURIComponent(window.location.hash.slice(1))
    if (current === id) return
    if (!window.location.hash && index === 0) return
    window.history.pushState(null, '', `#${id}`)
  }, [index])

  // Follow browser history and manual hash changes
  useEffect(() => {
    const syncFromHash = () => {
      const next = slideIndexFromHash()
      setIndex(next)
      if (compact) {
        document.getElementById(SLIDES[next].id)?.scrollIntoView({ block: 'start' })
      }
    }

    window.addEventListener('popstate', syncFromHash)
    window.addEventListener('hashchange', syncFromHash)
    return () => {
      window.removeEventListener('popstate', syncFromHash)
      window.removeEventListener('hashchange', syncFromHash)
    }
  }, [compact])

  // On small screens, open the slide named in the URL on first load
  useEffect(() => {
    if (!compact || !window.location.hash) return
    const next = slideIndexFromHash()
    if (next > 0) {
      document.getElementById(SLIDES[next].id)?.scrollIntoView({ block: 'start' })
    }
    // Runs only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const lock = useCallback(() => {
    lockRef.current = true
    window.clearTimeout(lockTimer.current)
    lockTimer.current = window.setTimeout(() => {
      lockRef.current = false
    }, LOCK_MS)
  }, [])

  const go = useCallback(
    (target) => {
      const next = typeof target === 'number' ? target : SLIDES.findIndex((slide) => slide.id === target)
      if (next < 0 || next >= SLIDES.length) return
      setIndex(next)

      if (compact) {
        window.setTimeout(() => {
          document.getElementById(SLIDES[next].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 60)
      }
    },
    [compact],
  )

  const step = useCallback(
    (direction) => {
      if (compact || lockRef.current) return
      lock()
      accRef.current = 0
      setIndex((current) => clamp(current + direction))
    },
    [compact, lock],
  )

  // Wheel + touch swipe navigation (slides mode only)
  useEffect(() => {
    if (compact) return undefined
    const node = deckRef.current
    if (!node) return undefined

    const onWheel = (event) => {
      const slide = event.target instanceof Element ? event.target.closest('.deck-slide') : null
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      if (!delta) return

      if (slide) {
        const withinScroll =
          (delta > 0 && slide.scrollTop + slide.clientHeight < slide.scrollHeight - 2) ||
          (delta < 0 && slide.scrollTop > 2)
        if (withinScroll) return
      }

      event.preventDefault()
      if (lockRef.current) return

      accRef.current += delta
      if (Math.abs(accRef.current) < WHEEL_THRESHOLD) return

      const direction = accRef.current > 0 ? 1 : -1
      accRef.current = 0
      lock()
      setIndex((current) => clamp(current + direction))
    }

    let touchX = 0
    let touchY = 0
    const onTouchStart = (event) => {
      const point = event.changedTouches[0]
      touchX = point.clientX
      touchY = point.clientY
    }
    const onTouchEnd = (event) => {
      const point = event.changedTouches[0]
      const dx = point.clientX - touchX
      const dy = point.clientY - touchY
      if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.4) return
      step(dx < 0 ? 1 : -1)
    }

    node.addEventListener('wheel', onWheel, { passive: false })
    node.addEventListener('touchstart', onTouchStart, { passive: true })
    node.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      node.removeEventListener('wheel', onWheel)
      node.removeEventListener('touchstart', onTouchStart)
      node.removeEventListener('touchend', onTouchEnd)
    }
  }, [compact, lock, step])

  // Keyboard navigation
  useEffect(() => {
    if (compact) return undefined
    const onKey = (event) => {
      const target = event.target
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]')) {
        return
      }

      const key = event.key
      if (key === ' ' && target instanceof Element && target.closest('button, a, [role="button"], [role="tab"]')) {
        return
      }
      if (key === 'ArrowRight' || key === 'ArrowDown' || key === 'PageDown' || (key === ' ' && !event.shiftKey)) {
        event.preventDefault()
        step(1)
      } else if (key === 'ArrowLeft' || key === 'ArrowUp' || key === 'PageUp' || (key === ' ' && event.shiftKey)) {
        event.preventDefault()
        step(-1)
      } else if (key === 'Home') {
        event.preventDefault()
        step(-SLIDES.length)
      } else if (key === 'End') {
        event.preventDefault()
        step(SLIDES.length)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [compact, step])

  // Track the visible slide while the deck is stacked vertically on small screens
  useEffect(() => {
    if (!compact) return undefined
    const slides = Array.from(deckRef.current?.querySelectorAll('.deck-slide') ?? [])
    if (!slides.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const next = Number(entry.target.dataset.index)
          if (!Number.isNaN(next)) setIndex(next)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    slides.forEach((slide) => observer.observe(slide))
    return () => observer.disconnect()
  }, [compact])

  // Reset the inner scroll position when a slide becomes active
  useEffect(() => {
    if (compact) return
    const slides = deckRef.current?.querySelectorAll('.deck-slide')
    const activeSlide = slides?.[index]
    if (activeSlide) activeSlide.scrollTop = 0
  }, [index, compact])

  const onAnchorClick = (event) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null
    if (!anchor) return

    const href = anchor.getAttribute('href') || ''
    if (!href.startsWith('#') || href.length < 2) return

    const id = href.slice(1)
    if (!SLIDES.some((slide) => slide.id === id)) return

    event.preventDefault()
    go(id)
  }

  const value = useMemo(
    () => ({
      index,
      activeId: SLIDES[index].id,
      count: SLIDES.length,
      go,
      compact,
    }),
    [index, go, compact],
  )

  return (
    <DeckContext.Provider value={value}>
      <Navbar />
      <main
        ref={deckRef}
        className={`deck ${compact ? 'is-compact' : ''}`}
        onClickCapture={onAnchorClick}
      >
        <motion.div
          className="deck-track"
          initial={false}
          animate={{ x: compact ? 0 : -index * viewportWidth }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          {SLIDES.map(({ id, label, Component }, i) => (
            <div
              key={id}
              className={`deck-slide ${id === 'outro' ? 'deck-slide--outro' : ''}`}
              data-index={i}
              aria-label={`${label} slide`}
            >
              <Component />
            </div>
          ))}
        </motion.div>

        <div className={`deck-controls ${compact ? 'deck-controls--compact' : ''}`}>
          {!compact && index === 0 && (
            <p className="deck-hint" aria-hidden="true">
              <span className="deck-hint-key">←</span>
              <span className="deck-hint-key">→</span>
              Scroll or use arrow keys to move between slides
            </p>
          )}

          {!compact && (
            <div className="deck-dots" role="tablist" aria-label="Slides">
              {SLIDES.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to ${slide.label}`}
                  className={`deck-dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => go(i)}
                >
                  <span className="deck-dot-label">{slide.label}</span>
                  <span className="deck-dot-mark" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}

          <div className="deck-nav">
            <span className="deck-count" aria-hidden="true">
              <strong>0{index + 1}</strong>
              <span>/ 0{SLIDES.length}</span>
            </span>
            <button
              type="button"
              className="deck-arrow"
              onClick={() => (compact ? go(index - 1) : step(-1))}
              disabled={index === 0}
              aria-label="Previous section"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              className="deck-arrow"
              onClick={() => (compact ? go(index + 1) : step(1))}
              disabled={index === SLIDES.length - 1}
              aria-label="Next section"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </main>
      {compact && <BackToTop />}
    </DeckContext.Provider>
  )
}
