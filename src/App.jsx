import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/motion'
import Loader from './components/Loader'
import Navigation from './components/Navigation'
import HeroVideo from './components/HeroVideo'
import SplitStory from './components/SplitStory'
import PropertyGallery from './components/PropertyGallery'
import RoomShowcase from './components/RoomShowcase'
import ExperienceScroller from './components/ExperienceScroller'
import VisionSection from './components/VisionSection'
import DiningScroller from './components/DiningScroller'
import BookingSection from './components/BookingSection'
import FinalContact from './components/FinalContact'
import './styles/sections.css'

/** Adds .is-in to [data-reveal] / [data-split] elements as they enter view. */
function useRevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('[data-reveal], [data-split], [data-mask]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  const [ready, setReady] = useState(false)

  useRevealObserver()

  useEffect(() => {
    // fonts and images change layout heights; re-measure scroll triggers
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  const onLoaded = useCallback(() => setReady(true), [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Loader onDone={onLoaded} />
      <Navigation />
      <main id="main">
        <HeroVideo ready={ready} />
        <SplitStory />
        <PropertyGallery />
        <RoomShowcase />
        <ExperienceScroller />
        <VisionSection />
        <DiningScroller />
        <BookingSection />
      </main>
      <FinalContact />
    </>
  )
}
