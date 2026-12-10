import Image from 'next/image'
import type { Glyph } from '@/content/catalog'
import { CategoryGlyph } from './CategoryGlyph'
import { cn } from '@/lib/cn'

/**
 * There are no product photographs yet, and a grid of empty boxes would make
 * the whole catalogue look broken. So each article gets a generated tile
 * instead: the category glyph on a tinted field, with the tint chosen
 * deterministically from the slug so the same article always looks the same
 * and a row of cards has visible variety.
 *
 * The tints are drawn from the brand palette rather than an arbitrary hue
 * rotation — a random-hue placeholder would wreck the colour system.
 *
 * When real photography arrives, drop it in at `public/products/<slug>.webp`
 * and pass `image`; the layout does not shift.
 */
const TINTS = [
  {
    field: 'linear-gradient(145deg, rgba(200,16,46,0.10), rgba(200,16,46,0.02))',
    glyph: 'var(--brand)',
  },
  {
    field: 'linear-gradient(145deg, rgba(47,90,168,0.14), rgba(47,90,168,0.03))',
    glyph: 'var(--color-navy-500)',
  },
  {
    field: 'linear-gradient(145deg, rgba(16,31,66,0.10), rgba(16,31,66,0.02))',
    glyph: 'var(--color-navy-600)',
  },
  {
    field: 'linear-gradient(145deg, rgba(200,16,46,0.06), rgba(47,90,168,0.10))',
    glyph: 'var(--color-navy-700)',
  },
] as const

/** Small stable string hash — same slug always lands on the same tint. */
function hashSlug(slug: string): number {
  let hash = 0
  for (let index = 0; index < slug.length; index += 1) {
    hash = (hash * 31 + slug.charCodeAt(index)) | 0
  }
  return Math.abs(hash)
}

type ProductPlaceholderProps = {
  slug: string
  glyph: Glyph
  alt: string
  image?: string | undefined
  className?: string
}

export function ProductPlaceholder({
  slug,
  glyph,
  alt,
  image,
  className,
}: ProductPlaceholderProps) {
  if (image) {
    return (
      <div
        className={cn(
          'relative aspect-4/3 overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-sunken)]',
          className,
        )}
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 22rem, (min-width: 640px) 45vw, 90vw"
          className="object-cover"
        />
      </div>
    )
  }

  const tint = TINTS[hashSlug(slug) % TINTS.length] ?? TINTS[0]

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative grid aspect-4/3 place-items-center overflow-hidden rounded-[var(--radius-md)] border border-[var(--hairline)]',
        className,
      )}
      style={{ background: tint.field }}
    >
      {/* Blueprint underlay, so the empty space looks engineered rather than empty. */}
      <div className="grid-field absolute inset-0 opacity-70" />

      {/* `color` cascades into the glyph, which strokes with currentColor. */}
      <div className="relative" style={{ color: tint.glyph }}>
        <CategoryGlyph glyph={glyph} className="h-14 w-14" />
      </div>
    </div>
  )
}
