import { useEffect, useRef } from 'react'
import { hero } from '../content/site'
import { gsap } from '../lib/motion'
import { useIsoLayoutEffect, useMediaQuery, useReducedMotion } from '../lib/hooks'
import './HeroVideo.css'

/*
 * The supplied hero film is native 9:16 at 360×640. Stretching it across a
 * wide desktop viewport would upscale it ~4× and crop away most of each shot,
 * so on landscape screens it plays at its native ratio in a tall central frame,
 * with an ambient, blurred colour field drawn from the same frames filling
 * the rest of the viewport. On portrait screens (phones, tablets upright) the
 * film fills the screen with object-fit: cover — close to its native framing.
 *
 * Set FORCE_COVER to true to use full-bleed cover on every screen instead
 * (e.g. once a higher-resolution landscape cut of the film is available).
 */
const FORCE_COVER = true
const FRAMED_QUERY = '(min-aspect-ratio: 1/1) and (min-width: 900px)'

export default function HeroVideo({ ready }) {
  const root = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const framed = useMediaQuery(FRAMED_QUERY) && !FORCE_COVER
  const reduced = useReducedMotion()

  // Signal the loader as soon as the film can play.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const fire = () => window.dispatchEvent(new Event('hero:ready'))
    if (v.readyState >= 3) fire()
    v.addEventListener('canplay', fire, { once: true })
    v.addEventListener('error', fire, { once: true })
    if (reduced) v.pause()
    return () => {
      v.removeEventListener('canplay', fire)
      v.removeEventListener('error', fire)
    }
  }, [reduced])

  // Ambient colour field: paint the playing frame into a tiny canvas (~12fps).
  useEffect(() => {
    if (!framed) return
    const v = videoRef.current
    const c = canvasRef.current
    const ctx = c?.getContext('2d', { alpha: false })
    if (!v || !ctx) return
    let raf = 0
    let last = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(c)
    const draw = (t) => {
      raf = requestAnimationFrame(draw)
      if (!visible || t - last < 80 || v.readyState < 2) return
      last = t
      // cover-crop the portrait frame into the 16:9 canvas
      const vw = v.videoWidth
      const vh = v.videoHeight
      const sh = (vw * c.height) / c.width
      ctx.drawImage(v, 0, (vh - sh) / 2, vw, sh, 0, 0, c.width, c.height)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [framed])

  // Entrance once the loader lifts, then a gentle scroll-out.
  useIsoLayoutEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-hero-in]', { opacity: 1, filter: 'none', y: 0 })
        return
      }
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo('.hero__frame', { clipPath: 'inset(12% 12% 12% 12%)', scale: 1.06 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.8 }, 0)
        .fromTo('.hero__word', { opacity: 0, filter: 'blur(14px)', y: 18 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.8, stagger: 0.12 }, 0.35)
        .fromTo('.hero__meta', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1.2 }, 1.0)
        .fromTo('.hero__scroll', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 1.3)

      gsap.to('.hero__content', {
        yPercent: -12,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero__frame', {
        scale: 0.94,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [ready, reduced])

  return (
    <section
      ref={root}
      id="top"
      className={`hero grain ${framed ? 'hero--framed' : 'hero--cover'}`}
      data-nav-theme="dark"
      aria-label="Élan Luxuria, Jawai, Rajasthan"
    >
      {framed && <canvas ref={canvasRef} className="hero__ambient" width="48" height="27" aria-hidden="true" />}
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__frame">
        <video
          ref={videoRef}
          src={hero.video}
          poster={hero.poster}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label="Film of the villas, rooms, safaris and leopards at Élan Luxuria"
        />
      </div>

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="hero__word" data-hero-in>Élan</span>
          <span className="hero__spacer" aria-hidden="true" />
          <span className="hero__word" data-hero-in>Luxuria</span>
        </h1>
        <p className="hero__meta label" data-hero-in>{hero.location}</p>
      </div>

      <a className="hero__scroll" href="#stay" data-hero-in>
        <span className="label">Scroll to explore</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  )
}
