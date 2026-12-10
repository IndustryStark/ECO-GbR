import type { Locale } from '@/i18n/routing'
import { company, formattedAddress } from '@/content/company'
import { absoluteUrl, localizedPath } from '@/lib/paths'

const OG_LOCALE: Record<Locale, string> = {
  de: 'de_DE',
  tr: 'tr_TR',
  en: 'en_GB',
}

export function ogLocale(locale: Locale): string {
  return OG_LOCALE[locale]
}

type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue }

/**
 * LocalBusiness structured data, fed entirely from `content/company.ts`.
 *
 * Note: no `geo` block. Publishing coordinates we have not verified would be
 * worse than omitting an optional field — the postal address is enough for
 * Google to place the business.
 */
export function localBusinessJsonLd(locale: Locale): JsonLdValue {
  return {
    '@context': 'https://schema.org',
    '@type': 'Wholesaler',
    '@id': `${absoluteUrl('/')}#organization`,
    name: company.tradeName,
    legalName: company.legalName,
    url: absoluteUrl(localizedPath('/', locale)),
    telephone: company.phone.international,
    email: company.email,
    description: `${company.tradeName} — ${formattedAddress}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      addressCountry: company.address.countryCode,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
        ],
        opens: company.openingHours.opens,
        closes: company.openingHours.closes,
      },
    ],
    areaServed: {
      '@type': 'AdministrativeArea',
      name: company.address.region,
    },
    sameAs: [company.instagram],
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      value: company.stats.employees,
    },
  }
}

export function breadcrumbJsonLd(
  items: readonly { name: string; path: string }[],
): JsonLdValue {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function JsonLd({ data }: { data: JsonLdValue }) {
  return (
    <script
      type="application/ld+json"
      // Serialised from our own typed objects — no user input reaches this.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
