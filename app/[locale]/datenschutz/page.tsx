import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, defaultLocale, type Locale } from '@/i18n/routing'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import { company } from '@/content/company'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PageHero } from '@/components/sections/PageHero'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { LegalReviewNotice } from '@/components/legal/LegalReviewNotice'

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

  const t = await getTranslations({ locale, namespace: 'legal' })

  return {
    title: t('privacyTitle'),
    alternates: {
      canonical: absoluteUrl(localizedPath('/datenschutz', locale)),
      languages: languageAlternates('/datenschutz'),
    },
    robots: { index: false, follow: true },
  }
}

export default async function DatenschutzPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const typedLocale: Locale = locale

  const t = await getTranslations('legal')
  const tc = await getTranslations('common')
  const tn = await getTranslations('nav')
  const tf = await getTranslations('footer')

  /* Wording carried over from the Datenschutzerklaerung of eco-grosshandel.de,
     minus the sections that describe processing this site does not do: there
     is no newsletter, no shop and no cookie to consent to. A privacy policy
     that over-declares is as wrong as one that under-declares. */
  const sections = [
    { title: t('privacyGeneralTitle'), body: t('privacyGeneralBody') },
    { title: t('privacyHostingTitle'), body: t('privacyHostingBody') },
    { title: t('privacyFormTitle'), body: t('privacyFormBody') },
    { title: t('privacyFontsTitle'), body: t('privacyFontsBody') },
    { title: t('privacyRetentionTitle'), body: t('privacyRetentionBody') },
    { title: t('privacyRightsTitle'), body: t('privacyRightsBody') },
    { title: t('privacyComplaintTitle'), body: t('privacyComplaintBody') },
  ]

  return (
    <>
      <PageHero
        title={t('privacyTitle')}
        breadcrumbLabel={tc('breadcrumb')}
        crumbs={[
          { label: tn('home'), href: localizedPath('/', typedLocale) },
          { label: tf('privacy') },
        ]}
      />

      <Section spacing="md">
        <Container size="narrow">
          <LegalReviewNotice />

          {/* This is a genuine improvement over the old site, which shipped a
              full consent wall because of third-party embeds. There are none
              here, so there is nothing to consent to. */}
          <GlassPanel radius="lg" className="p-6 sm:p-7">
            <p className="leading-relaxed">{t('privacyIntro')}</p>
          </GlassPanel>

          <div className="mt-10 space-y-10">
            <section>
              <h2 className="label-crate text-[var(--text-faint)]">
                {t('privacyControllerTitle')}
              </h2>
              <address className="mt-4 not-italic leading-relaxed text-[var(--text-muted)]">
                {company.legalName}
                <br />
                {company.address.street}
                <br />
                {company.address.postalCode} {company.address.city}
                <br />
                <a
                  href={company.emailHref}
                  className="break-all hover:text-[var(--brand)]"
                >
                  {company.email}
                </a>
              </address>
            </section>

            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="label-crate text-[var(--text-faint)]">
                  {section.title}
                </h2>
                <p className="mt-4 leading-relaxed text-[var(--text-muted)]">
                  {section.body}
                </p>
              </section>
            ))}

            {/* The German text is the one that counts; the translations are a
                courtesy for Turkish and English speaking customers. */}
            {typedLocale !== defaultLocale && (
              <p className="border-t border-[var(--hairline)] pt-8 text-sm text-[var(--text-faint)]">
                {t('languageNote')}
              </p>
            )}
          </div>
        </Container>
      </Section>
    </>
  )
}
