'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { isOpenAt } from '@/content/company'
import { cn } from '@/lib/cn'

type OpenStatusProps = {
  tone?: 'light' | 'ink'
  className?: string
  /** Show the "Mo–Fr 8–17" text alongside the live dot. */
  withHours?: boolean
}

/**
 * Live "open now" indicator.
 *
 * The dot is deliberately client-only: rendering it on the server would bake a
 * timestamp into static HTML and flip to a hydration mismatch the moment the
 * page is cached across the 17:00 boundary. The opening hours text renders
 * immediately either way, so nothing useful is withheld before mount.
 */
export function OpenStatus({
  tone = 'ink',
  className,
  withHours = true,
}: OpenStatusProps) {
  const t = useTranslations('common')
  const [open, setOpen] = useState<boolean | null>(null)

  useEffect(() => {
    const update = () => setOpen(isOpenAt(new Date()))
    update()
    // Re-check each minute so a page left open does not go stale.
    const timer = window.setInterval(update, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <span
      className={cn(
        'label-crate inline-flex items-center gap-2',
        tone === 'ink' ? 'text-[var(--text-on-ink-muted)]' : 'text-[var(--text-muted)]',
        className,
      )}
    >
      {/*
        Open leads with the live green state; closed leads with the HOURS.
        When we are closed, the useful information is "when can I reach them"
        — a line that opens with GESCHLOSSEN makes the hero's last impression
        a closed door.
      */}
      {open === true && (
        <>
          <span className="relative inline-flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-emerald-400">{t('openNow')}</span>
          {withHours && (
            <>
              <span aria-hidden="true">·</span>
              <span>{t('openingHours')}</span>
            </>
          )}
        </>
      )}

      {open === false && (
        <>
          {withHours && (
            <>
              <span>{t('openingHours')}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="normal-case tracking-normal">{t('closedNow')}</span>
        </>
      )}

      {open === null && withHours && <span>{t('openingHours')}</span>}
    </span>
  )
}
