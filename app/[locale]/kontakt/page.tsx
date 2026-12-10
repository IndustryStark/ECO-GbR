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
import { ContactForm } from '@/components/contact/ContactForm'
import { OpenStatus } from '@/components/layout/OpenStatus'
import { ButtonLink } from '@/components/ui/Button'
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/components/ui/Icon'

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

  const t = await getTranslations({ locale, namespace: 'contact' })

  return {
    title: t('title'),
    description: t('lead'),
    alternates: {
      canonical: absoluteUrl(localizedPath('/kontakt', locale)),
      languages: languageAlternates('/kontakt'),
    },
  }
}

export default async function KontaktPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const typedLocale: Locale = locale

  const t = await getTranslations('contact')
  const tc = await getTranslations('common')
  const tn = await getTranslations('nav')

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${company.legalName}, ${formattedAddress}`,
  )}`

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        lead={t('lead')}
        breadcrumbLabel={tc('breadcrumb')}
        crumbs={[
          { label: tn('home'), href: localizedPath('/', typedLocale) },
          { label: tn('contact') },
        ]}
      >
        <div className="mt-9">
          <OpenStatus tone="ink" />
        </div>
      </PageHero>

      <Section spacing="md" className="overflow-hidden">
        <AuroraField tone="light" />

        <Container size="wide" className="relative">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            {/* Direct channels first — the phone is genuinely the fastest route. */}
            <div className="flex flex-col gap-4">
              <GlassPanel radius="xl" className="p-6 sm:p-8">
                <h2 className="label-crate text-[var(--text-faint)]">
                  {t('directTitle')}
                </h2>

                <div className="mt-6 flex flex-col gap-3">
                  <ButtonLink
                    href={company.phone.href}
                    variant="primary"
                    size="lg"
                    className="w-full justify-start"
                  >
                    <PhoneIcon className="h-4.5 w-4.5" />
                    {company.phone.display}
                  </ButtonLink>

                  <ButtonLink
                    href={company.whatsapp.href}
                    variant="outline"
                    size="lg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full justify-start"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    {tc('whatsapp')}
                  </ButtonLink>

                  <ButtonLink
                    href={company.emailHref}
                    variant="outline"
                    size="lg"
                    className="w-full justify-start"
                  >
                    <MailIcon className="h-4.5 w-4.5" />
                    <span className="truncate">{company.email}</span>
                  </ButtonLink>
                </div>

                <dl className="mt-8 space-y-4 border-t border-[var(--hairline)] pt-7">
                  <div>
                    <dt className="label-crate flex items-center gap-2 text-[var(--text-faint)]">
                      <PhoneIcon className="h-3.5 w-3.5 text-[var(--brand)]" />
                      {tc('mobile')}
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                      {company.mobile.map((entry) => (
                        <a
                          key={entry.href}
                          href={entry.href}
                          className="tabular text-sm font-medium hover:text-[var(--brand)]"
                        >
                          {entry.display}
                        </a>
                      ))}
                    </dd>
                  </div>
                </dl>
              </GlassPanel>

              <GlassPanel radius="xl" className="p-6 sm:p-8">
                <h2 className="label-crate flex items-center gap-2 text-[var(--text-faint)]">
                  <MapPinIcon className="h-3.5 w-3.5 text-[var(--brand)]" />
                  {t('addressTitle')}
                </h2>
                <address className="mt-5 not-italic leading-relaxed">
                  <strong className="font-bold">{company.legalName}</strong>
                  <br />
                  {company.address.street}
                  <br />
                  {company.address.postalCode} {company.address.city}
                  <br />
                  {company.address.country}
                </address>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex font-display text-sm font-semibold text-[var(--brand)] hover:underline"
                >
                  {t('routeLink')} →
                </a>
              </GlassPanel>

              <GlassPanel radius="xl" className="p-6 sm:p-8">
                <h2 className="label-crate flex items-center gap-2 text-[var(--text-faint)]">
                  <ClockIcon className="h-3.5 w-3.5 text-[var(--brand)]" />
                  {t('hoursTitle')}
                </h2>
                <dl className="mt-5 space-y-2.5">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                    <dt className="text-sm text-[var(--text-muted)]">
                      {t('hoursWeekdays')}
                    </dt>
                    <dd className="tabular text-sm font-medium">
                      {company.openingHours.opens} – {company.openingHours.closes}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-sm text-[var(--text-muted)]">
                      {t('hoursWeekend')}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--text-faint)]">
                      {t('hoursClosed')}
                    </dd>
                  </div>
                </dl>
              </GlassPanel>
            </div>

            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  )
}
