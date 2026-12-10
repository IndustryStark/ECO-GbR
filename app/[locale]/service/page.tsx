import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import { company } from '@/content/company'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PageHero } from '@/components/sections/PageHero'
import { AuroraField } from '@/components/glass/AuroraField'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { Reveal } from '@/components/glass/Reveal'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { DeliveryRegion } from '@/components/sections/DeliveryRegion'
import { ContactCta } from '@/components/sections/ContactCta'
import { ClockIcon, CrateIcon, MapPinIcon, PhoneIcon } from '@/components/ui/Icon'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}

  const t = await getTranslations({ locale, namespace: 'service' })

  return {
    title: t('title'),
    description: t('lead'),
    alternates: {
      canonical: absoluteUrl(localizedPath('/service', locale)),
      languages: languageAlternates('/service'),
    },
  }
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const typedLocale: Locale = locale

  const t = await getTranslations('service')
  const tc = await getTranslations('common')
  const tn = await getTranslations('nav')
  const tr = await getTranslations('home.region')

  const blocks = [
    { title: t('orderTitle'), body: t('orderBody'), Icon: PhoneIcon },
    { title: t('deliveryTitle'), body: t('deliveryBody'), Icon: MapPinIcon },
    { title: t('pickupTitle'), body: t('pickupBody'), Icon: CrateIcon },
    { title: t('contactTitle'), body: t('contactBody'), Icon: ClockIcon },
  ]

  const faq = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4', { products: company.stats.products, categories: company.stats.categories }) },
    { q: t('faq.q5'), a: t('faq.a5') },
  ]

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        lead={t('lead')}
        breadcrumbLabel={tc('breadcrumb')}
        crumbs={[
          { label: tn('home'), href: localizedPath('/', typedLocale) },
          { label: tn('service') },
        ]}
      />

      <Section spacing="md" className="overflow-hidden">
        <AuroraField tone="light" />

        <Container size="wide" className="relative">
          <div className="grid gap-4 sm:grid-cols-2">
            {blocks.map((block, index) => (
              <Reveal key={block.title} delay={index * 90}>
                <GlassPanel radius="xl" className="h-full p-7 sm:p-8">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--brand-solid)] text-white">
                    <block.Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-7 text-[length:var(--text-md)] font-bold">
                    {block.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {block.body}
                  </p>
                </GlassPanel>
              </Reveal>
            ))}
          </div>

          <GlassPanel radius="xl" className="mt-6 p-7 sm:p-8">
            <h2 className="label-crate text-[var(--text-faint)]">
              {t('hoursTitle')}
            </h2>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-3">
              <p className="text-[length:var(--text-md)] font-bold">
                {tc('openingHours')}
              </p>
              <a
                href={company.phone.href}
                className="tabular font-display text-[length:var(--text-md)] font-bold text-[var(--brand)] hover:underline"
              >
                {company.phone.display}
              </a>
            </div>
            <p className="mt-5 border-t border-[var(--hairline)] pt-5 text-sm text-[var(--text-muted)]">
              {tr('tradeOnly')}
            </p>
          </GlassPanel>
        </Container>
      </Section>

      <ProcessSteps />
      <DeliveryRegion />

      <Section spacing="md">
        <Container size="wide">
          <h2 className="text-[length:var(--text-xl)]">{t('faqTitle')}</h2>

          <div className="mt-10 max-w-3xl divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {faq.map((entry) => (
              <details key={entry.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-[length:var(--text-md)] font-bold text-[var(--text-strong)] marker:hidden">
                  {entry.q}
                  <span
                    aria-hidden="true"
                    className="mt-1.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[var(--hairline-strong)] text-[var(--brand)] transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-[var(--text-muted)]">
                  {entry.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <ContactCta />
    </>
  )
}
