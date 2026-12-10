import { cn } from '@/lib/cn'
import { EcoLogo } from './EcoLogo'

type LogoProps = {
  variant?: 'light' | 'ink'
  /** Show the letterspaced GROSSHANDEL descriptor beside the mark. */
  descriptor?: boolean
  className?: string
}

/**
 * Primary lockup: the company mark, a hairline rule, and the descriptor.
 *
 * The mark already contains the "ECO" wordmark, so the lockup only adds what
 * the logo does not say — that this is a wholesaler. The descriptor is the
 * one part of the identity that is ours; the mark itself is theirs and is
 * reproduced, not redesigned.
 */
export function Logo({
  variant = 'light',
  descriptor = true,
  className,
}: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <EcoLogo className="h-9 w-auto shrink-0" />

      {descriptor && (
        // Dropped on the narrowest screens so the header can still carry the
        // call button, the language switcher and the menu trigger at 375px.
        <span className="hidden items-center gap-2.5 min-[400px]:flex">
          <span
            aria-hidden="true"
            className={cn(
              'h-7 w-px',
              variant === 'ink'
                ? 'bg-[rgba(255,255,255,0.22)]'
                : 'bg-[var(--hairline-strong)]',
            )}
          />
          <span
            className={cn(
              'label-crate leading-tight',
              variant === 'ink'
                ? 'text-[var(--text-on-ink-muted)]'
                : 'text-[var(--text-muted)]',
            )}
          >
            Grosshandel
          </span>
        </span>
      )}
    </span>
  )
}
