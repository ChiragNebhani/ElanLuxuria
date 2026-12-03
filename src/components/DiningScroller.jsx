import { useRef } from 'react'
import { dining } from '../content/site'
import { scrollToTarget } from '../lib/motion'
import { useMediaQuery, useScrollSteps } from '../lib/hooks'
import ResponsiveImage from './ResponsiveImage'
import DisplayHeading from './DisplayHeading'

const pad = (n) => String(n).padStart(2, '0')

/**
 * 07 — Dining. Desktop: sticky split, the photograph on the left changes with
 * the course on the right (breakfast → lunch → dinner). Mobile: each course is
 * its own image + text block.
 */
export default function DiningScroller() {
  const root = useRef(null)
  const desktop = useMediaQuery('(min-width: 900px)')
  const courses = dining.courses
  const [active, stepTop] = useScrollSteps(root, courses.length, desktop)

  return (
    <section
      ref={root}
      id="dining"
      className={`dining ${desktop ? 'dining--sticky' : 'dining--stack'}`}
      style={{ '--steps': courses.length }}
      data-nav-theme="light"
      aria-labelledby="dining-title"
    >
      <div className="dining__stage">
        <div className="dining__media">
          {courses.map((c, i) => (
            <div
              key={c.name}
              style={{ "--z": i + 1 }}
              className={`layer ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
              aria-hidden={desktop && i !== active}
            >
              <div className="layer__img media">
                <ResponsiveImage name={c.name} alt={c.alt} focus={c.focus} sizes="(min-width: 900px) 50vw, 100vw" />
              </div>
            </div>
          ))}
        </div>

        <div className="dining__text">
          <p className="label label--rule" data-reveal>{dining.label}</p>
          <DisplayHeading lines={dining.heading} id="dining-title" />
          <ol className="dining__courses">
            {courses.map((c, i) => (
              <li key={c.name} className={`course ${i === active ? 'is-active' : ''}`}>
                {!desktop && (
                  <div className="course__img media" data-mask>
                    <ResponsiveImage name={c.name} alt={c.alt} focus={c.focus} sizes="100vw" />
                  </div>
                )}
                <h3>
                  <button
                    className="course__title"
                    tabIndex={desktop ? 0 : -1}
                    aria-expanded={desktop ? i === active : undefined}
                    onClick={() => desktop && scrollToTarget(stepTop(i))}
                  >
                    <span className="course__num">{pad(i + 1)}</span>
                    {c.title}
                  </button>
                </h3>
                <div className="course__body">
                  <p className="prose">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
