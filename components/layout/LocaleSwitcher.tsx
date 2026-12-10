'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { locales, type Locale } from '@/i18n/routing'
import { localizedPath, matchPathname } from '@/lib/paths'
import { cn } from '@/lib/cn'

const LABELS: Record<Locale, string> = { de: 'DE', tr: 'TR', en: 'EN' }
const FULL: Record<Locale, string> = {
  de: 'Deutsch',
  tr: 'Türkçe',
  en: 'English',
}

type LocaleSwitcherProps = {
  tone?: 'light' | 'ink'
  className?: string
}

/**
 * Switching language keeps you on the same page — `/tr/urunler/kaese` becomes
 * `/en/products/kaese`, not the homepage. Rendered as real links so it works
 * without JavaScript and so search engines can follow the alternates.
 */
export function LocaleSwitcher({ tone = 'ink', className }: LocaleSwitcherProps) {
  const t = useTranslations('nav')
  const active = useLocale()
  const pathname = usePathname()
  const match = matchPathname(pathname)

  return (
    <nav
      aria-label={t('language')}
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full p-0.5',
        tone === 'ink'
          ? 'bg-[rgba(255,255,255,0.07)] ring-1 ring-[var(--hairline-ink)]'
          : 'bg-[var(--surface-sunken)] ring-1 ring-[var(--hairline)]',
        className,
      )}
    >
      {locales.map((locale) => {
        const href = match
          ? localizedPath(match.template, locale, match.params)
          : localizedPath('/', locale)
        const isActive = locale === active

        return (
          <Link
            key={locale}
            href={href}
            hrefLang={locale}
            lang={locale}
            aria-current={isActive ? 'true' : undefined}
            title={FULL[locale]}
            className={cn(
              'label-crate rounded-full px-2.5 py-1.5 leading-none transition-colors duration-200',
              isActive
                ? tone === 'ink'
                  ? 'bg-[rgba(255,255,255,0.16)] text-white'
                  : 'bg-[var(--color-navy-900)] text-white'
                : tone === 'ink'
                  ? 'text-[var(--text-on-ink-muted)] hover:text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-strong)]',
            )}
          >
            {LABELS[locale]}
            <span className="sr-only"> — {FULL[locale]}</span>
          </Link>
        )
      })}
    </nav>
  )
}
