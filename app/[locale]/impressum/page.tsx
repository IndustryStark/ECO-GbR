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
    title: t('imprintTitle'),
    alternates: {
      canonical: absoluteUrl(localizedPath('/impressum', locale)),
      languages: languageAlternates('/impressum'),
    },
    robots: { index: false, follow: true },
  }
}

export default async function ImpressumPage({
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

  /* The wording of these four is the company's own, carried over from the
     Impressum of eco-grosshandel.de rather than redrafted here. */
  const clauses = [
    { title: t('liabilityTitle'), body: t('liabilityBody') },
    { title: t('linksTitle'), body: t('linksBody') },
    { title: t('copyrightTitle'), body: t('copyrightBody') },
    { title: t('disputeTitle'), body: t('disputeBody') },
  ]

  return (
    <>
      <PageHero
        title={t('imprintTitle')}
        eyebrow={t('imprintPer')}
        breadcrumbLabel={tc('breadcrumb')}
        crumbs={[
          { label: tn('home'), href: localizedPath('/', typedLocale) },
          { label: tf('imprint') },
        ]}
      />

      <Section spacing="md">
        <Container size="narrow">
          <LegalReviewNotice />

          <div className="space-y-10">
            <section>
              <h2 className="label-crate text-[var(--text-faint)]">
                {t('imprintPer')}
              </h2>
              <address className="mt-4 not-italic leading-relaxed">
                <strong className="font-bold text-[var(--text-strong)]">
                  {company.legalName}
                </strong>
                <br />
                {company.address.street}
                <br />
                {company.address.postalCode} {company.address.city}
                <br />
                {company.address.country}
              </address>
            </section>

            <section>
              <h2 className="label-crate text-[var(--text-faint)]">
                {t('representedBy')}
              </h2>
              <ul className="mt-4 space-y-1">
                {company.partners.map((partner) => (
                  <li key={partner}>{partner}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="label-crate text-[var(--text-faint)]">
                {t('contactTitle')}
              </h2>
              <dl className="mt-4 space-y-2">
                <div className="flex flex-wrap gap-x-3">
                  <dt className="text-[var(--text-muted)]">{tc('phone')}:</dt>
                  <dd>
                    <a
                      href={company.phone.href}
                      className="tabular hover:text-[var(--brand)]"
                    >
                      {company.phone.international}
                    </a>
                  </dd>
                </div>
                {company.mobile.map((entry) => (
                  <div key={entry.href} className="flex flex-wrap gap-x-3">
                    <dt className="text-[var(--text-muted)]">{tc('mobile')}:</dt>
                    <dd>
                      <a
                        href={entry.href}
                        className="tabular hover:text-[var(--brand)]"
                      >
                        {entry.display}
                      </a>
                    </dd>
                  </div>
                ))}
                <div className="flex flex-wrap gap-x-3">
                  <dt className="text-[var(--text-muted)]">{tc('email')}:</dt>
                  <dd>
                    <a
                      href={company.emailHref}
                      className="break-all hover:text-[var(--brand)]"
                    >
                      {company.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </section>

            <section>
              <h2 className="label-crate text-[var(--text-faint)]">
                {t('vatTitle')}
              </h2>
              <p className="mt-4 leading-relaxed text-[var(--text-muted)]">
                {t('vatIntro')}{' '}
                <span className="tabular text-[var(--text-body)]">
                  {company.vatId}
                </span>
              </p>
            </section>

            {clauses.map((clause) => (
              <section key={clause.title}>
                <h2 className="label-crate text-[var(--text-faint)]">
                  {clause.title}
                </h2>
                <p className="mt-4 leading-relaxed text-[var(--text-muted)]">
                  {clause.body}
                </p>
              </section>
            ))}

            {/* A translated Impressum is a courtesy; the German one is the
                legal document. Say so, rather than let a reader rely on a
                translation we made. */}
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
