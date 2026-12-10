'use client'

import { useEffect, useState, type ReactNode } from 'react'

/**
 * The hero's three-beat entrance: the goods, then the words, then the rail.
 *
 * This only sets a stage number. Every element it governs is already in the
 * server-rendered HTML — the CSS in `globals.css` animates it in. That
 * ordering matters: the headline is the page's h1, so it must exist for a
 * crawler and for anyone without JavaScript regardless of what the animation
 * does. Without `data-js` on the root, none of the hiding rules apply and the
 * hero simply renders complete.
 *
 * Anyone who has asked for reduced motion jumps straight to the last stage.
 */
const TEXT_AT = 700
const RAIL_AT = 1250

export function HeroStage({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const [stage, setStage] = useState(1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage(3)
      return
    }

    const timers = [
      window.setTimeout(() => setStage(2), TEXT_AT),
      window.setTimeout(() => setStage(3), RAIL_AT),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [])

  return (
    <div data-hero-stage={String(stage)} className={className}>
      {children}
    </div>
  )
}
