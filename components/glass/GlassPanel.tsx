import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type GlassTone = 'light' | 'ink'
export type GlassRadius = 'sm' | 'md' | 'lg' | 'xl'

const RADIUS: Record<GlassRadius, string> = {
  sm: 'rounded-[var(--radius-sm)]',
  md: 'rounded-[var(--radius-md)]',
  lg: 'rounded-[var(--radius-lg)]',
  xl: 'rounded-[var(--radius-xl)]',
}

type GlassPanelProps = {
  as?: ElementType
  tone?: GlassTone
  radius?: GlassRadius
  /** Adds the fine noise overlay. Skip it on very small panels. */
  grain?: boolean
  className?: string
  children?: ReactNode
}

/**
 * The one glass surface used everywhere.
 *
 * Budget note: `backdrop-filter` is expensive and compositor-bound. Keep to
 * roughly six of these per viewport and never animate the blur itself —
 * animate transform/opacity instead.
 */
export function GlassPanel({
  as: Tag = 'div',
  tone = 'light',
  radius = 'lg',
  grain = true,
  className,
  children,
}: GlassPanelProps) {
  return (
    <Tag
      className={cn(
        tone === 'ink' ? 'glass-ink' : 'glass',
        RADIUS[radius],
        grain && 'grain',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
