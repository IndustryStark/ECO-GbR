import { useTranslations } from 'next-intl'

export function SkipLink() {
  const t = useTranslations('nav')

  return (
    <a
      href="#main"
      className="sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-[var(--radius-sm)] focus:bg-[var(--brand-solid)] focus:px-4 focus:py-3 focus:font-display focus:text-sm focus:font-semibold focus:text-white"
    >
      {t('skipToContent')}
    </a>
  )
}
