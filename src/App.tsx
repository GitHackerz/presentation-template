import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import DarkAurora from './components/background/DarkAurora'
import GridBackground from './components/background/GridBackground'
import LightAurora from './components/background/LightAurora'
import LoadingScreen from './components/layout/LoadingScreen'
import Navigation from './components/layout/Navigation'
import ProgressBar from './components/layout/ProgressBar'
import SmallScreenBlocker from './components/layout/SmallScreenBlocker'
import { usePresentation } from './hooks/usePresentation'
import { DECK_SLIDES } from './lib/slides-data'

// ─── Register your slides here ──────────────────────────────────────────────
// Add/remove entries to match your DECK_SLIDES array in lib/slides-data.ts
import SlideOne from './slides/01-Cover'
import SlideTwo from './slides/02-Slide'
import SlideThree from './slides/03-Slide'
import SlideFour from './slides/04-Conclusion'

type SlideFC = React.FC<{ step: number }>

const SLIDES: SlideFC[] = [
  SlideOne,
  SlideTwo,
  SlideThree,
  SlideFour,
]

export default function App() {
  const { slideIndex, step, goNext, goPrev, goTo, totalSlides } = usePresentation(DECK_SLIDES)
  const [ready, setReady] = useState(false)

  const currentSlide = DECK_SLIDES[slideIndex]
  const isDark = currentSlide?.dark ?? false
  const SlideComponent = SLIDES[slideIndex]

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const x = e.clientX / window.innerWidth
    if (x < 0.25) goPrev()
    else goNext()
  }, [goNext, goPrev])

  useEffect(() => {
    const handler = (e: MouseEvent) => e.preventDefault()
    document.addEventListener('contextmenu', handler)
    return () => document.removeEventListener('contextmenu', handler)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <SmallScreenBlocker />
      {!ready && <LoadingScreen onComplete={() => setReady(true)} deckName="Presentation" />}

      {ready && (
        <div
          className="w-full h-screen overflow-hidden relative select-none cursor-pointer"
          onClick={handleClick}
        >
          {/* Background */}
          {isDark ? (
            <>
              <div className="absolute inset-0" style={{ background: '#001027' }} />
              <DarkAurora />
              <GridBackground dark />
            </>
          ) : (
            <>
              <div className="absolute inset-0" style={{ background: '#F8FAFC' }} />
              <LightAurora />
              <GridBackground />
            </>
          )}

          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 pt-5 pb-0 pointer-events-none">
            {/* Optional: Replace with your own logo or remove */}
            {/* <Logo height={28} variant={isDark ? 'white' : 'color'} /> */}
            <div className="flex items-center gap-3">
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,184,179,0.08)',
                  color: isDark ? 'rgba(255,255,255,0.5)' : '#00B8B3',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,184,179,0.2)'}`,
                }}
              >
                {slideIndex + 1} / {totalSlides}
              </span>
            </div>
          </div>

          <ProgressBar slideIndex={slideIndex} totalSlides={totalSlides} />

          {/* Slide */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              {SlideComponent && <SlideComponent step={step} />}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <Navigation
            slides={DECK_SLIDES}
            slideIndex={slideIndex}
            goTo={goTo}
            goPrev={goPrev}
            goNext={goNext}
            dark={isDark}
          />
        </div>
      )}
    </MotionConfig>
  )
}
