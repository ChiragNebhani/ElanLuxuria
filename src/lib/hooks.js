import { useEffect, useLayoutEffect, useState } from 'react'
import { ScrollTrigger, reducedMotionQuery } from './motion'

export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatches(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return matches
}

export const useReducedMotion = () => useMediaQuery(reducedMotionQuery)

/**
 * Maps scroll progress through a tall "sticky stage" section to a step index.
 * Returns [activeIndex, scrollToStep]. Also writes the section's progress to
 * the CSS custom property --progress on the section element.
 */
export function useScrollSteps(sectionRef, count, enabled = true) {
  const [active, setActive] = useState(0)

  useIsoLayoutEffect(() => {
    const el = sectionRef.current
    if (!el || !enabled) return
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate(self) {
        el.style.setProperty('--progress', self.progress.toFixed(4))
        const i = Math.min(count - 1, Math.floor(self.progress * count * 0.9999))
        setActive((prev) => (prev === i ? prev : i))
      },
    })
    return () => st.kill()
  }, [sectionRef, count, enabled])

  /** Absolute scroll position at which step i becomes fully active. */
  const stepTop = (i) => {
    const el = sectionRef.current
    if (!el) return 0
    const top = el.getBoundingClientRect().top + window.scrollY
    const distance = el.offsetHeight - window.innerHeight
    return top + (distance * (i + 0.5)) / count
  }

  return [active, stepTop]
}
