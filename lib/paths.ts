import {
  defaultLocale,
  locales,
  pathnames,
  type AppPathname,
  type Locale,
} from '@/i18n/routing'

/**
 * Build a localised URL for one of our known routes.
 *
 * next-intl ships a typed `Link`, but resolving a dynamic route across locales
 * with it requires a `@ts-expect-error` (it is in their own docs), which
 * CLAUDE.md forbids. Doing the substitution ourselves is fully typed, has no
 * assertions, and is unit-testable — see tests/paths.test.ts.
 */
export function localizedPath(
  template: AppPathname,
  locale: Locale,
  params: Readonly<Record<string, string>> = {},
): string {
  const entry = pathnames[template]
  const raw = typeof entry === 'string' ? entry : entry[locale]

  const filled = raw.replace(/\[([^\]]+)\]/g, (_match, key: string) => {
    const value = params[key]
    return value === undefined ? '' : encodeURIComponent(value)
  })

  const prefix = locale === defaultLocale ? '' : `/${locale}`
  const path = `${prefix}${filled}`.replace(/\/{2,}/g, '/')

  if (path === '' || path === '/') return '/'
  return path.endsWith('/') ? path.slice(0, -1) : path
}

/** Absolute URL for canonicals, sitemap and JSON-LD. */
export function absoluteUrl(path: string): string {
  const base = (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eco-grosshandel.de'
  ).replace(/\/$/, '')
  return `${base}${path === '/' ? '' : path}`
}

export type PathnameMatch = {
  template: AppPathname
  locale: Locale
  params: Record<string, string>
}

function isAppPathname(value: string): value is AppPathname {
  return Object.prototype.hasOwnProperty.call(pathnames, value)
}

function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/**
 * Reverse of `localizedPath`: work out which route a browser URL is on.
 *
 * The language switcher needs this so that switching locale keeps you on the
 * same page (`/tr/urunler/kaese` → `/en/products/kaese`) instead of dumping
 * you on the homepage.
 */
export function matchPathname(pathname: string): PathnameMatch | null {
  const normalised = pathname.replace(/\/+$/, '') || '/'
  const segments = normalised.split('/').filter(Boolean)

  const first = segments[0]
  const locale: Locale = first !== undefined && isLocale(first) ? first : defaultLocale
  const rest = first !== undefined && isLocale(first) ? segments.slice(1) : segments
  const localePath = `/${rest.join('/')}`.replace(/\/+$/, '') || '/'

  for (const template of Object.keys(pathnames)) {
    if (!isAppPathname(template)) continue

    const entry = pathnames[template]
    const raw = typeof entry === 'string' ? entry : entry[locale]

    const keys: string[] = []
    const pattern = raw
      .replace(/[.*+?^${}()|[\]\\]/g, (char) =>
        char === '[' || char === ']' ? char : `\\${char}`,
      )
      .replace(/\[([^\]]+)\]/g, (_match, key: string) => {
        keys.push(key)
        return '([^/]+)'
      })

    const match = new RegExp(`^${pattern}$`).exec(localePath)
    if (!match) continue

    const params: Record<string, string> = {}
    keys.forEach((key, index) => {
      const value = match[index + 1]
      if (value !== undefined) params[key] = decodeURIComponent(value)
    })

    return { template, locale, params }
  }

  return null
}

/** hreflang map for a route, for `alternates.languages`. */
export function languageAlternates(
  template: AppPathname,
  params: Readonly<Record<string, string>> = {},
): Record<string, string> {
  const out: Record<string, string> = {}
  for (const locale of locales) {
    out[locale] = absoluteUrl(localizedPath(template, locale, params))
  }
  return out
}
