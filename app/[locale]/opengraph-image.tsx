import { ImageResponse } from 'next/og'
import { getTranslations } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from '@/i18n/routing'
import { company } from '@/content/company'
import { LOGO_PATH, LOGO_VIEWBOX } from '@/components/brand/logo-path'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'ECO Grosshandel — Herrenberg'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

/**
 * Social card, rendered per locale. Colours are literal hex here: CSS custom
 * properties do not resolve inside ImageResponse's Satori renderer.
 */
export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const safeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale

  const t = await getTranslations({ locale: safeLocale, namespace: 'meta' })
  const th = await getTranslations({ locale: safeLocale, namespace: 'home.hero' })

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0A1633',
          padding: 72,
          position: 'relative',
        }}
      >
        {/* Brand wash */}
        <div
          style={{
            position: 'absolute',
            top: -220,
            right: -180,
            width: 760,
            height: 760,
            borderRadius: 760,
            background: 'radial-gradient(circle, rgba(245,54,56,0.34), rgba(10,22,51,0))',
            display: 'flex',
          }}
        />

        {/* The company mark, drawn white so it holds on the navy card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <svg width="150" height="102" viewBox={LOGO_VIEWBOX}>
            <path fill="#ffffff" fillRule="evenodd" d={LOGO_PATH} />
          </svg>

          <div
            style={{
              width: 1,
              height: 62,
              background: 'rgba(255,255,255,0.25)',
              display: 'flex',
            }}
          />

          <div
            style={{
              fontSize: 17,
              color: '#9DB0D6',
              letterSpacing: 5,
              textTransform: 'uppercase',
              display: 'flex',
            }}
          >
            Grosshandel
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 70,
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.06,
              letterSpacing: -2.2,
              maxWidth: 940,
              display: 'flex',
            }}
          >
            {th('title')}
          </div>

          <div
            style={{
              width: 92,
              height: 5,
              background: '#F53638',
              borderRadius: 5,
              marginTop: 34,
              display: 'flex',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: 22,
            color: '#9DB0D6',
          }}
        >
          <div style={{ display: 'flex' }}>{t('tagline')}</div>
          <div style={{ display: 'flex' }}>
            {company.address.postalCode} {company.address.city} ·{' '}
            {company.phone.display}
          </div>
        </div>
      </div>
    ),
    size,
  )
}
