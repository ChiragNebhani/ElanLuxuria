import { useRef, useState } from 'react'
import { property } from '../content/site'
import manifest from '../content/media-manifest.json'
import { gsap, ScrollTrigger } from '../lib/motion'
import { useIsoLayoutEffect } from '../lib/hooks'
import ResponsiveImage from './ResponsiveImage'
import DisplayHeading from './DisplayHeading'

const pad = (n) => String(n).padStart(2, '0')

/**
 * 03 — The property. On wide screens the section pins and the photographs
 * travel horizontally like a contact strip, each image drifting slightly
 * inside its frame. On small screens / reduced motion it becomes a vertical
 * editorial sequence with masked reveals.
 */
export default function PropertyGallery() {
  const root = useRef(null)
  const track = useRef(null)
  const [current, setCurrent] = useState(1)
  const total = property.images.length

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (min-aspect-ratio: 1/1) and (prefers-reduced-motion: no-preference)', () => {
      const section = root.current
      const strip = track.current
      const distance = () => strip.scrollWidth - window.innerWidth
      const setHeight = () => {
        section.style.height = `${distance() + window.innerHeight}px`
      }
      setHeight()
      ScrollTrigger.addEventListener('refreshInit', setHeight)
      section.classList.add('gallery--horizontal')

      const move = gsap.to(strip, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            section.style.setProperty('--progress', self.progress.toFixed(4))
          },
        },
      })

      const frames = gsap.utils.toArray('.gallery__item', strip)
      frames.forEach((frame, i) => {
        gsap.fromTo(
          frame.querySelector('img'),
          { xPercent: -7 },
          {
            xPercent: 7,
            ease: 'none',
            scrollTrigger: { trigger: frame, containerAnimation: move, start: 'left right', end: 'right left', scrub: true },
          },
        )
        ScrollTrigger.create({
          trigger: frame,
          containerAnimation: move,
          start: 'left center',
          end: 'right center',
          onToggle: (self) => self.isActive && setCurrent(i + 1),
        })
      })

      return () => {
        ScrollTrigger.removeEventListener('refreshInit', setHeight)
        section.style.height = ''
        section.classList.remove('gallery--horizontal')
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="gallery grain" data-nav-theme="dark" aria-labelledby="property-title">
      <div className="gallery__pin">
        <div className="gallery__track" ref={track}>
          <div className="gallery__intro">
            <p className="label label--rule" data-reveal>{property.label}</p>
            <DisplayHeading lines={property.heading} id="property-title" />
            <p className="prose prose--light" data-reveal>{property.lede}</p>
          </div>

          <ul className="gallery__list">
            {property.images.map((img, i) => {
              const m = manifest.images[img.name]
              const landscape = m.w > m.h * 1.15
              return (
                <li
                  key={img.name}
                  className={`gallery__item ${landscape ? 'is-landscape' : 'is-portrait'} pos-${i % 3}`}
                  style={{ '--ar': `${m.w} / ${m.h}` }}
                >
                  <figure>
                    <div className="gallery__frame media" data-mask>
                      <ResponsiveImage
                        name={img.name}
                        alt={img.alt}
                        focus={img.focus}
                        sizes="(min-width: 900px) 45vw, 92vw"
                      />
                    </div>
                    <figcaption className="gallery__caption">
                      <span className="gallery__num">{pad(i + 1)}</span>
                      <span>{img.caption}</span>
                    </figcaption>
                  </figure>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="gallery__hud" aria-hidden="true">
          <span className="label">
            <span className="gallery__count">{pad(current)}</span> / {pad(total)}
          </span>
          <span className="gallery__bar"><i /></span>
          <span className="label">Jawai · Rajasthan</span>
        </div>
      </div>
    </section>
  )
}
