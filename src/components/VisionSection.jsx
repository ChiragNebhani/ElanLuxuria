import { useRef } from 'react'
import { vision } from '../content/site'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { useIsoLayoutEffect } from '../lib/hooks'
import LazyVideo from './LazyVideo'
import DisplayHeading from './DisplayHeading'

/** 06 — Rooted by nature: a quiet, full-bleed film moment. */
export default function VisionSection() {
  const root = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.vision__video',
        { scale: 1.14, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="story" className="vision grain" data-nav-theme="dark" aria-labelledby="vision-title">
      <div className="vision__media" aria-hidden="false">
        <LazyVideo
          className="vision__video"
          src={vision.video}
          poster={vision.poster}
          label="Film of a host welcoming guests through the gates and villas of Élan Luxuria"
        />
      </div>
      <div className="vision__shade" aria-hidden="true" />
      <div className="vision__content">
        <p className="label label--rule" data-reveal>{vision.label}</p>
        <DisplayHeading lines={vision.heading} id="vision-title" />
        <p className="prose prose--light vision__body" data-reveal>{vision.body}</p>
      </div>
    </section>
  )
}
