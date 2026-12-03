import { useRef } from 'react'
import { experiences } from '../content/site'
import { scrollToTarget } from '../lib/motion'
import { useMediaQuery, useScrollSteps } from '../lib/hooks'
import ResponsiveImage from './ResponsiveImage'
import DisplayHeading from './DisplayHeading'

const pad = (n) => String(n).padStart(2, '0')

/**
 * 05 — Experiences. A full-viewport sticky stage: as the visitor scrolls, the
 * next photograph wipes up over the current one and the number, title and
 * description change with it — image → image → image. Uses CSS sticky, so
 * native wheel and touch scrolling are never hijacked.
 */
export default function ExperienceScroller() {
  const root = useRef(null)
  const items = experiences.items
  const [active, stepTop] = useScrollSteps(root, items.length)
  const portrait = useMediaQuery('(max-aspect-ratio: 4/5)')

  return (
    <section id="experiences" className="exp" data-nav-theme="dark" aria-labelledby="exp-title">
      <header className="exp__intro">
        <p className="label label--rule" data-reveal>{experiences.label}</p>
        <DisplayHeading lines={experiences.heading} id="exp-title" />
      </header>

      <div ref={root} className="exp__track" style={{ '--steps': items.length }}>
        <div className="exp__stage grain">
          {items.map((item, i) => (
            <div
              key={item.name}
              style={{ "--z": i + 1 }}
              className={`layer exp__layer ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
              aria-hidden={i !== active}
            >
              <div className="layer__img media">
                <ResponsiveImage
                  name={item.name}
                  alt={item.alt}
                  focus={portrait ? item.focusMobile : item.focus}
                  sizes="100vw"
                />
              </div>
            </div>
          ))}
          <div className="exp__shade" aria-hidden="true" />

          <div className="exp__copy">
            <p className="exp__count label" aria-hidden="true">
              <span className="exp__count-roll">
                {items.map((it, i) => (
                  <span key={it.name} className={i === active ? 'is-active' : ''}>{pad(i + 1)}</span>
                ))}
              </span>
              <span className="exp__count-total">/ {pad(items.length)}</span>
            </p>
            <div className="exp__texts">
              {items.map((item, i) => (
                <article key={item.name} className={`exp__text ${i === active ? 'is-active' : ''}`} aria-hidden={i !== active}>
                  <h3 className="exp__title">{item.title}</h3>
                  <p className="exp__desc">{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <ol className="exp__index" aria-label="Experiences">
            {items.map((item, i) => (
              <li key={item.name}>
                <button
                  className={i === active ? 'is-active' : ''}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => scrollToTarget(stepTop(i))}
                >
                  <span>{item.title}</span>
                  <i aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>

          <div className="exp__progress" aria-hidden="true"><i /></div>
        </div>
      </div>
    </section>
  )
}
