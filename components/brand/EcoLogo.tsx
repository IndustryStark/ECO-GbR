import { cn } from '@/lib/cn'
import { LOGO_PATH, LOGO_VIEWBOX } from './logo-path'

/**
 * The real ECO company mark.
 *
 * Vector-traced from the original artwork the owners supplied
 * (`brand/eco-logo.png`, 5036×3424) and verified against it at 99.0% pixel
 * overlap (IoU). Traced rather than shipped as a bitmap so it stays crisp at
 * every size and costs ~5 KB instead of a multi-megabyte PNG.
 *
 * The colour is the brand red sampled from that artwork, #F53638. It is
 * deliberately NOT the token the UI uses for red text and buttons: #F53638
 * only reaches 3.84:1 on white, so it cannot legally carry text. WCAG 1.4.3
 * exempts logotypes, so the mark keeps the true brand colour while `--brand`
 * carries a slightly deepened version of the same hue for everything else.
 *
 * TODO for the owners: supply the original vector (AI / EPS / SVG) and swap
 * `logo-path.ts` for it. A 99%-accurate trace is faithful, but it is still a
 * trace of a raster.
 */
type EcoLogoProps = {
  className?: string
  /** Accessible name. Omit inside a link that is already labelled. */
  title?: string
  /** Override the mark colour (e.g. white on a photograph). */
  color?: string
}

export function EcoLogo({ className, title, color }: EcoLogoProps) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : 'true'}
      aria-label={title}
      className={cn('block', className)}
    >
      {title ? <title>{title}</title> : null}
      <path
        fill={color ?? 'var(--logo-red)'}
        fillRule="evenodd"
        clipRule="evenodd"
        d={LOGO_PATH}
      />
    </svg>
  )
}
