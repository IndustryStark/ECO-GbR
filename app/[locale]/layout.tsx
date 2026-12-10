import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { archivo, schibsted } from '@/app/fonts'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import { JsonLd, localBusinessJsonLd, ogLocale } from '@/lib/seo'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SkipLink } from '@/components/layout/SkipLink'
import '@/app/globals.css'
import { company } from '@/content/company'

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

  const t = await getTranslations({ locale, namespace: 'meta' })
  const title = `${t('siteName')} — ${t('tagline')}`

  return {
    metadataBase: new URL(absoluteUrl('/')),
    title: {
      default: title,
      template: `%s — ${t('siteName')}`,
    },
    description: t('description', { products: company.stats.products, categories: company.stats.categories }),
    applicationName: t('siteName'),
    alternates: {
      canonical: absoluteUrl(localizedPath('/', locale)),
      languages: languageAlternates('/'),
    },
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      title,
      description: t('description', { products: company.stats.products, categories: company.stats.categories }),
      url: absoluteUrl(localizedPath('/', locale)),
      locale: ogLocale(locale),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: t('description', {
        products: company.stats.products,
        categories: company.stats.categories,
      }),
    },
    robots: { index: true, follow: true },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  setRequestLocale(locale)
  const typedLocale: Locale = locale

  return (
    <html
      lang={typedLocale}
      className={`${archivo.variable} ${schibsted.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Arms the scroll-reveal animations. Runs before first paint, so there
          is no flash of visible-then-hidden content — and if it never runs
          (JS disabled or blocked), every [data-reveal] section simply stays
          visible instead of disappearing. See globals.css.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.dataset.js='1'",
          }}
        />
      </head>
      <body className="min-h-dvh">
        <NextIntlClientProvider>
          <SkipLink />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <SiteFooter />
        </NextIntlClientProvider>
        <JsonLd data={localBusinessJsonLd(typedLocale)} />
      </body>
    </html>
  )
}
