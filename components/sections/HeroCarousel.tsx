'use client'

import { useEffect, useState, type ReactNode } from 'react'

type HeroCarouselProps = {
  label: string
  pauseLabel: string
  playLabel: string
  /** Server-rendered cards. Kept on the server so no image work reaches the bundle. */
  children: ReactNode
}

/**
 * The rail along the bottom of the hero: one continuous drift through all
 * twenty-two product groups.
 *
 * The movement is a CSS translation of a track that holds the cards twice, so
 * the loop is seamless rather than a jump back to the start. That only works
 * if every card occupies exactly the same width including its gap — hence
 * `margin-right` on the cards rather than `gap` on the track, which would
 * leave the seam half a gap short.
 *
 * WCAG 2.2.2 requires a way to stop anything that moves by itself for more
 * than five seconds, so there is a real pause button and not just a
 * hover-to-pause that a keyboard or touch user cannot reach. It also stops on
 * hover, on focus anywhere inside the rail, and never starts at all for a
 * visitor who has asked for reduced motion — for them the rail becomes an
 * ordinary horizontal scroller.
 */
export function HeroCarousel({
  label,
  pauseLabel,
  playLabel,
  children,
}: HeroCarouselProps) {
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)

    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const running = playing && !held && !reduced

  return (
    <div
      role="region"
      aria-label={label}
      className="relative mt-12 sm:mt-14"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <div data-hero="rail" className="hero-rail" data-running={running ? 'true' : 'false'}>
        <div className="hero-rail-track">
          {children}
          {/* The second pass exists only so the loop has somewhere to go. It is
              hidden from assistive tech and taken out of the tab order, or every
              category would be announced and tabbed through twice. */}
          <div className="contents" aria-hidden="true" inert>
            {children}
          </div>
        </div>
      </div>

      <div className="mt-5 px-[max(1.25rem,calc((100vw-84rem)/2))]">
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-pressed={!playing}
          aria-label={playing ? pauseLabel : playLabel}
          className="hero-rail-button"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5">
              <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5">
              <path d="M7 4.8v14.4L19.5 12 7 4.8Z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
