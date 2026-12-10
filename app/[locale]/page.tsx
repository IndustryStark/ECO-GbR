import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { notFound } from 'next/navigation'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import { Hero } from '@/components/sections/Hero'
import { TwoWorlds } from '@/components/sections/TwoWorlds'
import { Audiences } from '@/components/sections/Audiences'
import { DeliveryRegion } from '@/components/sections/DeliveryRegion'
import { ContactCta } from '@/components/sections/ContactCta'
import { company } from '@/content/company'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}

  const t = await getTranslations({ locale, namespace: 'meta' })

  return {
    title: `${t('siteName')} — ${t('tagline')}`,
    description: t('description', { products: company.stats.products, categories: company.stats.categories }),
    alternates: {
      canonical: absoluteUrl(localizedPath('/', locale)),
      languages: languageAlternates('/'),
    },
  }
}

/**
 * Five sections, each with one distinct job:
 * promise (Hero) → structure (TwoWorlds) → "for people like me" (Audiences)
 * → "they are near me" (DeliveryRegion, the page's one dramatic moment)
 * → call (ContactCta).
 *
 * It used to be ten. CategoryMarquee, PillarStrip, CategoryGrid, StatsBand
 * and ProcessSteps were cut on an art-direction review: between them they
 * enumerated the same 22 categories five times and restated the same two
 * numbers three times, so nothing was emphatic. The full grid lives on
 * /sortiment, the process line lives inside the contact CTA, and each number
 * is now said exactly once.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return (
    <>
      <Hero />
      <TwoWorlds />
      <Audiences />
      <DeliveryRegion />
      <ContactCta />
    </>
  )
}
