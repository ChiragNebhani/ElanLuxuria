import { useEffect, useState } from 'react'
import { lockScroll, unlockScroll, prefersReducedMotion } from '../lib/motion'
import './Loader.css'

/**
 * Short opening frame: the leopard mark sharpens out of a soft blur while the
 * hero video buffers, then the curtain lifts. Never waits longer than ~2.6s.
 */
export default function Loader({ onDone }) {
  const [phase, setPhase] = useState('in') // in → out → gone

  useEffect(() => {
    const reduced = prefersReducedMotion()
    lockScroll()
    const minTime = reduced ? 250 : 1300
    const maxTime = 2600
    const start = performance.now()
    let finished = false

    const finish = () => {
      if (finished) return
      finished = true
      const wait = Math.max(0, minTime - (performance.now() - start))
      setTimeout(() => {
        setPhase('out')
        unlockScroll()
        onDone()
        setTimeout(() => setPhase('gone'), reduced ? 300 : 1300)
      }, wait)
    }

    const heroVideo = document.querySelector('.hero video')
    if (heroVideo && heroVideo.readyState >= 3) finish()
    window.addEventListener('hero:ready', finish, { once: true })
    const cap = setTimeout(finish, maxTime)
    return () => {
      clearTimeout(cap)
      window.removeEventListener('hero:ready', finish)
    }
  }, [onDone])

  if (phase === 'gone') return null
  return (
    <div className={`loader loader--${phase}`} aria-hidden="true">
      <div className="loader__inner">
        <img className="loader__mark" src="/media/logo/elanluxuria-mark.webp" alt="" width="504" height="199" />
        <p className="loader__name">Élan Luxuria</p>
        <span className="loader__line" />
      </div>
    </div>
  )
}
