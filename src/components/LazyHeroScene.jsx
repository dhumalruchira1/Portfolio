import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const HeroScene = lazy(() => import('./HeroScene'))

// Loads Three.js and the 3D scene only after the hero visual is near the viewport.
export default function LazyHeroScene() {
  const holderRef = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (active) return undefined
    const node = holderRef.current
    if (!node) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setActive(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true)
          observer.disconnect()
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [active])

  return (
    <div ref={holderRef} className="hero-scene-holder">
      {active && (
        <Suspense fallback={<div className="hero-scene-fallback" aria-hidden="true" />}>
          <HeroScene />
        </Suspense>
      )}
    </div>
  )
}
