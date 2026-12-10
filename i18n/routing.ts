import { defineRouting } from 'next-intl/routing'

export const locales = ['de', 'tr', 'en'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'de'

/**
 * Localised pathnames. German is the primary market, so it lives at the root
 * (`/sortiment`) while `tr` and `en` are prefixed (`/tr/urunler`, `/en/products`).
 *
 * The keys are the internal (German-shaped) route templates that match the
 * folder structure under `app/[locale]/`.
 */
export const pathnames = {
  '/': '/',
  '/sortiment': {
    de: '/sortiment',
    tr: '/urunler',
    en: '/products',
  },
  '/sortiment/[category]': {
    de: '/sortiment/[category]',
    tr: '/urunler/[category]',
    en: '/products/[category]',
  },
  '/sortiment/[category]/[product]': {
    de: '/sortiment/[category]/[product]',
    tr: '/urunler/[category]/[product]',
    en: '/products/[category]/[product]',
  },
  '/ueber-uns': {
    de: '/ueber-uns',
    tr: '/hakkimizda',
    en: '/about',
  },
  '/service': {
    de: '/service',
    tr: '/hizmet',
    en: '/service',
  },
  '/galerie': {
    de: '/galerie',
    tr: '/galeri',
    en: '/gallery',
  },
  '/kontakt': {
    de: '/kontakt',
    tr: '/iletisim',
    en: '/contact',
  },
  '/impressum': {
    de: '/impressum',
    tr: '/kunye',
    en: '/imprint',
  },
  '/datenschutz': {
    de: '/datenschutz',
    tr: '/gizlilik',
    en: '/privacy',
  },
} as const

export type AppPathname = keyof typeof pathnames

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  /**
   * No Accept-Language sniffing. This is a local German business: `/` must
   * always be the German page, for customers and for search engines alike.
   * A German visitor whose browser is set to English should not land on the
   * English site. The language switcher is prominent enough to opt out.
   */
  localeDetection: false,
  /**
   * And no locale cookie either. next-intl still writes NEXT_LOCALE by
   * default, but with detection off nothing ever reads it: the locale comes
   * from the path on every request. Dropping it makes the site genuinely
   * cookie-free, which is what the Datenschutzerklaerung claims — a claim
   * `e2e/legal.spec.ts` re-checks on every run.
   */
  localeCookie: false,
  pathnames,
})
