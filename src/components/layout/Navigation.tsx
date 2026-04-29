import { useState } from 'react'
import type { SlideConfig } from '../../lib/slides-data'

interface NavigationProps {
  slides: SlideConfig[]
  slideIndex: number
  goTo: (index: number) => void
  goPrev: () => void
  goNext: () => void
  dark?: boolean
}

export default function Navigation({ slides, slideIndex, goTo, goPrev, goNext, dark = false }: NavigationProps) {
  const [hoveredDot, setHoveredDot] = useState<number | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const btnClass = `w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
    dark
      ? 'text-white/40 hover:text-white hover:bg-white/10'
      : 'text-px-muted hover:text-px-teal hover:bg-px-teal/10'
  }`

  return (
    <div data-navigation className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-2">
      <button onClick={goPrev} className={btnClass} aria-label="Previous slide">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 8L6 4L10 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="flex flex-col gap-[6px]">
        {slides.map((slide, i) => {
          const isActive = i === slideIndex
          return (
            <div key={slide.id} className="relative flex items-center">
              {hoveredDot === i && (
                <div className="absolute right-8 whitespace-nowrap bg-px-navy text-white text-[10px] font-medium px-2 py-1 rounded-md pointer-events-none">
                  {slide.label}
                </div>
              )}
              <button
                onClick={() => goTo(i)}
                onMouseEnter={() => setHoveredDot(i)}
                onMouseLeave={() => setHoveredDot(null)}
                className="transition-all duration-200"
                aria-label={slide.label}
              >
                <div
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? 8 : 5,
                    height: isActive ? 8 : 5,
                    background: isActive ? '#00B8B3' : dark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.2)',
                    boxShadow: isActive ? '0 0 6px rgba(0,184,179,0.5)' : 'none',
                  }}
                />
              </button>
            </div>
          )
        })}
      </div>

      <button onClick={goNext} className={btnClass} aria-label="Next slide">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button onClick={toggleFullscreen} className={`mt-2 ${btnClass}`} aria-label="Toggle fullscreen">
        {isFullscreen ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4.5 1.5H1.5v3M7.5 1.5h3v3M4.5 10.5H1.5v-3M7.5 10.5h3v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1.5 4.5V1.5h3M7.5 1.5h3v3M10.5 7.5v3h-3M4.5 10.5h-3v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </div>
  )
}
