import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../lib/hooks'

/**
 * Background video that only fetches its source when it approaches the
 * viewport, plays while visible and pauses when off-screen. With reduced
 * motion the poster frame is shown instead of playback.
 */
export default function LazyVideo({ src, poster, className = '', style, label }) {
  const ref = useRef(null)
  const [load, setLoad] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true)
          near.disconnect()
        }
      },
      { rootMargin: '100% 0px' },
    )
    near.observe(v)
    const vis = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduced) v.play().catch(() => {})
      else v.pause()
    })
    vis.observe(v)
    return () => {
      near.disconnect()
      vis.disconnect()
    }
  }, [reduced])

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      poster={poster}
      src={load && !reduced ? src : undefined}
      autoPlay={!reduced}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      disablePictureInPicture
    />
  )
}
