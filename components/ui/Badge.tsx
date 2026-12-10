import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type BadgeProps = {
  tone?: 'light' | 'ink' | 'brand'
  className?: string
  children: ReactNode
}

export function Badge({ tone = 'light', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'label-crate inline-flex items-center gap-2 rounded-full px-3 py-1.5',
        tone === 'light' &&
          'border border-[var(--hairline)] bg-[var(--surface-raised)] text-[var(--text-muted)]',
        tone === 'ink' &&
          'border border-[var(--hairline-ink)] bg-[rgba(255,255,255,0.06)] text-[var(--text-on-ink-muted)]',
        tone === 'brand' && 'bg-[var(--brand-solid)] text-white',
        className,
      )}
    >
      {children}
    </span>
  )
}
