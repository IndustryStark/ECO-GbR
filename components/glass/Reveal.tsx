'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { CSSVars } from '@/lib/css'

type RevealProps = {
  as?: ElementType
  /** Stagger in milliseconds. */
  delay?: number
  className?: string
  children: ReactNode
}

/**
 * Scroll-triggered entrance. Uses IntersectionObserver rather than
 * `animation-timeline: view()` so it behaves identically across browsers.
 *
 * Fails open: if IntersectionObserver is unavailable the content is shown
 * immediately rather than staying invisible.
 */
export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true)
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const style: CSSVars = { '--reveal-delay': `${delay}ms` }

  return (
    <Tag
      ref={ref}
      data-reveal=""
      data-revealed={revealed ? 'true' : 'false'}
      style={style}
      className={cn(className)}
    >
      {children}
    </Tag>
  )
}
