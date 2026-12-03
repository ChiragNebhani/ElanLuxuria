import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches

let lenis = null

/**
 * Smooth wheel/trackpad scrolling via Lenis, driven by GSAP's ticker so
 * ScrollTrigger and Lenis share one frame loop. Touch scrolling stays native.
 * Skipped entirely when the visitor prefers reduced motion.
 */
export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (time) => lenis && lenis.raf(time * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(raf)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToTarget(target, { offset = 0, immediate = false } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (el == null && typeof target !== 'number') return
  if (lenis) {
    lenis.scrollTo(el ?? target, { offset, duration: immediate ? 0 : 1.6, immediate, force: true })
  } else {
    const top = typeof target === 'number' ? target : el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: prefersReducedMotion() || immediate ? 'auto' : 'smooth' })
  }
}

export const lockScroll = () => {
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}
export const unlockScroll = () => {
  document.documentElement.style.overflow = ''
  lenis?.start()
}
