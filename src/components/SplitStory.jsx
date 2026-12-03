import { useRef } from 'react'
import { intro } from '../content/site'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { useIsoLayoutEffect } from '../lib/hooks'
import ResponsiveImage from './ResponsiveImage'
import DisplayHeading, { Arrow } from './DisplayHeading'

/** 02 — Your home in Jawai: 50/50 split, image left, text right. */
export default function SplitStory() {
  const root = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.split__media img',
        { scale: 1.18, yPercent: -6 },
        {
          scale: 1.02,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="stay" className="split" data-nav-theme="light" aria-labelledby="stay-title">
      <div className="split__media media" data-mask>
        <ResponsiveImage
          name={intro.image.name}
          alt={intro.image.alt}
          focus={intro.image.focus}
          sizes="(min-width: 900px) 50vw, 100vw"
        />
      </div>
      <div className="split__text">
        <p className="label label--rule split__label" data-reveal>{intro.label}</p>
        <DisplayHeading lines={intro.heading} id="stay-title" />
        <p className="prose split__body" data-reveal>{intro.body}</p>
        <a className="link-line split__cta" href={intro.cta.href} data-reveal>
          {intro.cta.label} <Arrow />
        </a>
      </div>
    </section>
  )
}
