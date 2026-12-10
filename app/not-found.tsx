import { archivo, schibsted } from '@/app/fonts'
import { de } from '@/content/i18n/de'
import { defaultLocale } from '@/i18n/routing'
import { localizedPath } from '@/lib/paths'
import { NotFoundView } from '@/components/sections/NotFoundView'
import '@/app/globals.css'

/**
 * Root 404.
 *
 * A URL that never resolved to a locale segment (`/dieses-gibt-es-nicht`)
 * never enters `app/[locale]`, so the locale-aware not-found cannot catch it
 * and Next falls back to its own bare "This page could not be found" page.
 * This renders our own page instead, in the default locale.
 *
 * It carries its own <html>/<body> because the root layout is a pass-through —
 * the real shell lives under `[locale]`, which this route bypasses. Messages
 * are imported directly rather than via next-intl, since there is no request
 * locale to resolve here.
 */
export default function RootNotFound() {
  return (
    <html
      lang={defaultLocale}
      className={`${archivo.variable} ${schibsted.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh">
        <NotFoundView
          code={de.notFound.code}
          title={de.notFound.title}
          lead={de.notFound.lead}
          homeLabel={de.notFound.home}
          homeHref={localizedPath('/', defaultLocale)}
          rangeLabel={de.common.viewRange}
          rangeHref={localizedPath('/sortiment', defaultLocale)}
        />
      </body>
    </html>
  )
}
