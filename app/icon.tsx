import { ImageResponse } from 'next/og'
import { LOGO_VIEWBOX, LOGO_PATH } from '@/components/brand/logo-path'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

/**
 * Favicon: the company mark on white, at full bleed so the "ECO" inside the
 * ring is still legible at 16px. Colours are literal here — CSS custom
 * properties do not resolve inside ImageResponse's renderer.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
        }}
      >
        <svg width="62" height="42" viewBox={LOGO_VIEWBOX}>
          <path fill="#F53638" fillRule="evenodd" d={LOGO_PATH} />
        </svg>
      </div>
    ),
    size,
  )
}
