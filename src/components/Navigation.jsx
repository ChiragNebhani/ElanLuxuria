import { useEffect, useRef, useState } from 'react'
import { nav, navImages, contact } from '../content/site'
import { gsap, ScrollTrigger, lockScroll, unlockScroll, scrollToTarget, prefersReducedMotion } from '../lib/motion'
import { useIsoLayoutEffect } from '../lib/hooks'
import ResponsiveImage from './ResponsiveImage'
import './Navigation.css'

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState('dark')
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [hover, setHover] = useState(nav[0].id)
  const overlay = useRef(null)
  const toggle = useRef(null)
  const tl = useRef(null)
  const pendingTarget = useRef(null)

  // Smooth in-page anchors everywhere on the site.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a || a.closest('.menu')) return
      const id = a.getAttribute('href')
      if (id.length < 2 || !document.querySelector(id)) return
      e.preventDefault()
      scrollToTarget(id)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Contrast follows the section under the bar; hide on scroll down, show on scroll up.
  useEffect(() => {
    const triggers = [...document.querySelectorAll('[data-nav-theme]')].map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 40px',
        end: 'bottom 40px',
        onToggle: (self) => self.isActive && setTheme(el.dataset.navTheme),
      }),
    )
    let lastY = window.scrollY
    const dir = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        setSolid(y > window.innerHeight * 0.85)
        if (Math.abs(y - lastY) > 6) {
          setHidden(y > window.innerHeight && y > lastY)
          lastY = y
        }
      },
    })
    return () => {
      triggers.forEach((t) => t.kill())
      dir.kill()
    }
  }, [])

  // Menu open / close timeline (reversed on close).
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const fast = prefersReducedMotion()
      tl.current = gsap
        .timeline({
          paused: true,
          defaults: { ease: 'expo.inOut' },
          onReverseComplete: () => {
            overlay.current.style.visibility = 'hidden'
            if (pendingTarget.current) {
              scrollToTarget(pendingTarget.current, { immediate: fast })
              pendingTarget.current = null
            }
          },
        })
        .set(overlay.current, { visibility: 'visible' })
        .fromTo(overlay.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: fast ? 0.01 : 1.1 })
        .fromTo('.menu__link-inner', { yPercent: 110 }, { yPercent: 0, duration: fast ? 0.01 : 1, stagger: 0.05, ease: 'expo.out' }, fast ? 0 : 0.45)
        .fromTo('.menu__media', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: fast ? 0.01 : 1.2 }, fast ? 0 : 0.4)
        .fromTo('.menu__foot', { opacity: 0 }, { opacity: 1, duration: 0.6 }, fast ? 0 : 0.8)
    }, overlay)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!tl.current) return
    if (open) {
      lockScroll()
      tl.current.timeScale(1).play()
      const first = overlay.current.querySelector('a')
      setTimeout(() => first?.focus({ preventScroll: true }), 500)
    } else {
      tl.current.timeScale(1.5).reverse()
      unlockScroll()
    }
  }, [open])

  // Escape + focus trap while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
      if (e.key === 'Tab') {
        const nodes = [toggle.current, ...overlay.current.querySelectorAll('a, button')]
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    pendingTarget.current = `#${id}`
    setOpen(false)
  }

  const cls = ['site-header', `site-header--${open ? 'dark' : theme}`, hidden && !open && 'is-hidden', solid && !open && 'is-solid', open && 'is-open']
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={cls}>
        <a className="brand" href="#top" aria-label="Élan Luxuria — back to top" onClick={(e) => open && go(e, 'top')}>
          <img className="brand__mark" src="/media/logo/elanluxuria-mark.webp" alt="" width="504" height="199" />
          <span className="brand__name">Élan Luxuria</span>
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-toggle__text">
            <span data-state="closed">Menu</span>
            <span data-state="open">Close</span>
          </span>
          <span className="menu-toggle__icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <div
        id="site-menu"
        ref={overlay}
        className="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="menu__nav" aria-label="Primary">
          <ol>
            {nav.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`menu__link ${hover === item.id ? 'is-hover' : ''}`}
                  onClick={(e) => go(e, item.id)}
                  onMouseEnter={() => setHover(item.id)}
                  onFocus={() => setHover(item.id)}
                >
                  <span className="menu__link-inner">
                    <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="menu__text">{item.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="menu__media" aria-hidden="true">
          {nav.map((item) => (
            <div key={item.id} className={`menu__img ${hover === item.id ? 'is-active' : ''}`}>
              <ResponsiveImage name={navImages[item.id]} alt="" sizes="(min-width: 900px) 32vw, 1px" />
            </div>
          ))}
        </div>

        <div className="menu__foot">
          <span className="label">{contact.locality}</span>
          {contact.phone && (
            <a className="label link-line" href={contact.phone.href}>
              {contact.phone.display}
            </a>
          )}
        </div>
      </div>
    </>
  )
}
