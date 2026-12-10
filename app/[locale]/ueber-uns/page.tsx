import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import { company, formattedAddress } from '@/content/company'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PageHero } from '@/components/sections/PageHero'
import { AuroraField } from '@/components/glass/AuroraField'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { Reveal } from '@/components/glass/Reveal'
import { ContactCta } from '@/components/sections/ContactCta'
import { EcoLogo } from '@/components/brand/EcoLogo'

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

  const t = await getTranslations({ locale, namespace: 'about' })

  return {
    title: t('title'),
    description: t('lead'),
    alternates: {
      canonical: absoluteUrl(localizedPath('/ueber-uns', locale)),
      languages: languageAlternates('/ueber-uns'),
    },
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const typedLocale: Locale = locale

  const t = await getTranslations('about')
  const tp = await getTranslations('home.pillars')
  const tc = await getTranslations('common')
  const tn = await getTranslations('nav')

  const values = [
    { title: tp('qualityTitle'), body: tp('qualityBody') },
    { title: tp('priceTitle'), body: tp('priceBody') },
    { title: tp('serviceTitle'), body: tp('serviceBody') },
    { title: tp('deliveryTitle'), body: tp('deliveryBody') },
  ]

  const facts = [
    { label: t('factLocation'), value: formattedAddress },
    {
      label: t('factWarehouse'),
      // next-intl formats the number per locale (1.500 / 1,500).
      value: t('factWarehouseValue', { sqm: company.facility.warehouseSqm }),
    },
    { label: t('factEmployees'), value: String(company.stats.employees) },
    {
      label: t('factRange'),
      value: `${company.stats.products} ${tc('articles')} · ${company.stats.categories} ${tc('categories')}`,
    },
    { label: t('factCustomers'), value: t('factCustomersValue') },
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
          { label: tn('about') },
        ]}
      />

      <Section spacing="md" className="overflow-hidden">
        <AuroraField tone="light" />

        <Container size="wide" className="relative">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
            <div className="max-w-2xl space-y-6 text-[length:var(--text-md)] leading-relaxed text-[var(--text-muted)]">
              <p>{t('bodyOne')}</p>
              <p>{t('bodyTwo')}</p>
              <p>{t('bodyThree')}</p>
            </div>

            <div className="space-y-4">
              <GlassPanel radius="xl" className="p-6 sm:p-7">
                <h2 className="label-crate text-[var(--text-faint)]">
                  {t('factsTitle')}
                </h2>
                <dl className="mt-5 divide-y divide-[var(--hairline)]">
                  {facts.map((fact) => (
                    <div key={fact.label} className="py-3.5">
                      <dt className="label-crate text-[var(--text-faint)]">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium leading-relaxed">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </GlassPanel>

              <GlassPanel radius="xl" className="p-6 sm:p-7">
                <h2 className="label-crate text-[var(--text-faint)]">
                  {t('partnersTitle')}
                </h2>
                <ul className="mt-5 space-y-3">
                  {company.partners.map((partner) => (
                    <li key={partner} className="flex items-center gap-3">
                      <EcoLogo className="h-6 w-auto shrink-0" />
                      <span className="font-display text-sm font-semibold">
                        {partner}
                      </span>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="md" className="bg-[var(--surface-sunken)]">
        <Container size="wide">
          <h2 className="text-[length:var(--text-xl)]">{t('valuesTitle')}</h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <GlassPanel radius="lg" className="h-full p-6">
                  <span className="label-crate tabular text-[var(--brand)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 text-[length:var(--text-md)] font-bold">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {value.body}
                  </p>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <ContactCta />
    </>
  )
}
