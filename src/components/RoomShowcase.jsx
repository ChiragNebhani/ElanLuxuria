import { useRef } from 'react'
import { rooms } from '../content/site'
import { scrollToTarget } from '../lib/motion'
import { useMediaQuery, useReducedMotion, useScrollSteps } from '../lib/hooks'
import ResponsiveImage from './ResponsiveImage'
import DisplayHeading from './DisplayHeading'

const pad = (n) => String(n).padStart(2, '0')

/**
 * 04 — Rooms & villas. Desktop: a sticky split where scrolling advances
 * through the room photographs (each wipes up over the last) while the text
 * holds still. Mobile: text, then a swipeable strip of the same photographs.
 */
export default function RoomShowcase() {
  const root = useRef(null)
  const desktop = useMediaQuery('(min-width: 900px)')
  const reduced = useReducedMotion()
  const sticky = desktop
  const [active, stepTop] = useScrollSteps(root, rooms.images.length, sticky)

  return (
    <section
      ref={root}
      id="rooms"
      className={`rooms ${sticky ? 'rooms--sticky' : 'rooms--stack'} ${reduced ? 'is-reduced' : ''}`}
      style={{ '--steps': rooms.images.length }}
      data-nav-theme="light"
      aria-labelledby="rooms-title"
    >
      <div className="rooms__stage">
        <div className="rooms__media" aria-live="off">
          {rooms.images.map((img, i) => (
            <figure
              key={img.name}
              style={{ "--z": i + 1 }}
              className={`layer ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
              aria-hidden={sticky && i !== active}
            >
              <div className="layer__img media">
                <ResponsiveImage
                  name={img.name}
                  alt={img.alt}
                  focus={img.focus}
                  sizes="(min-width: 900px) 55vw, 85vw"
                />
              </div>
              <figcaption className="rooms__caption label">
                {pad(i + 1)} — {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="rooms__text">
          <p className="label label--rule" data-reveal>{rooms.label}</p>
          <DisplayHeading lines={rooms.heading} id="rooms-title" />
          <p className="prose" data-reveal>{rooms.body}</p>
          <ul className="rooms__details" data-reveal>
            {rooms.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          {sticky && (
            <ol className="rooms__index" aria-label="Room photographs">
              {rooms.images.map((img, i) => (
                <li key={img.name}>
                  <button
                    className={i === active ? 'is-active' : ''}
                    aria-current={i === active ? 'true' : undefined}
                    onClick={() => scrollToTarget(stepTop(i))}
                  >
                    <span className="rooms__index-num">{pad(i + 1)}</span>
                    <span>{img.caption}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
