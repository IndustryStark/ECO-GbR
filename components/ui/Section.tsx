import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SectionProps = {
  id?: string
  tone?: 'light' | 'ink'
  spacing?: 'sm' | 'md' | 'mdSnugBottom' | 'lg'
  className?: string
  children: ReactNode
  'aria-labelledby'?: string
}

const SPACING = {
  sm: 'py-14 sm:py-18',
  md: 'py-20 sm:py-28',
  /** For a section whose successor carries its own full top pad. */
  mdSnugBottom: 'pt-20 pb-10 sm:pt-28 sm:pb-14',
  lg: 'py-24 sm:py-36',
} as const

export function Section({
  id,
  tone = 'light',
  spacing = 'md',
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative isolate',
        SPACING[spacing],
        tone === 'ink' && 'bg-[var(--surface-ink)] text-[var(--text-on-ink)]',
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  )
}

type EyebrowProps = {
  children: ReactNode
  tone?: 'light' | 'ink'
  className?: string
}

/** The recurring freight-label eyebrow: red bullet + letterspaced caps. */
export function Eyebrow({ children, tone = 'light', className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'label-crate flex items-center gap-2.5',
        tone === 'ink' ? 'text-[var(--text-on-ink-muted)]' : 'text-[var(--text-muted)]',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'inline-block h-[7px] w-[7px] rotate-45',
          tone === 'ink' ? 'bg-[var(--brand-on-ink)]' : 'bg-[var(--brand)]',
        )}
      />
      {children}
    </p>
  )
}
