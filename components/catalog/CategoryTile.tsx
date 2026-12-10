import Image from 'next/image'
import Link from 'next/link'
import type { Glyph } from '@/content/catalog'
import { CategoryGlyph } from './CategoryGlyph'
import { cn } from '@/lib/cn'

type CategoryTileProps = {
  href: string
  name: string
  code: string
  meta: string
  glyph: Glyph
  /** Undefined until a photograph exists at `public/categories/<slug>.webp`. */
  src?: string | undefined
  /** Only the first tile in the hero should preload. */
  priority?: boolean
  sizes: string
  className?: string
}

/**
 * One product group, as a picture.
 *
 * The point of the hero rail is that a caterer sees what ECO sells before
 * reading a word, so this leads with a photograph — and falls back to the
 * category glyph on a tinted ground when there is no photograph yet. The
 * fallback is a design, not a placeholder: `public/categories/` is empty
 * today and the site still has to look finished. Drop a file named after the
 * slug into that folder and this tile upgrades itself on the next build.
 */
export function CategoryTile({
  href,
  name,
  code,
  meta,
  glyph,
  src,
  priority = false,
  sizes,
  className,
}: CategoryTileProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)]',
        'border border-[var(--hairline-ink)] bg-white/[0.04]',
        'transition-colors duration-300 hover:border-[var(--brand-on-ink)]/50 hover:bg-white/[0.07]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-on-ink)]',
        className,
      )}
    >
      <div className="relative aspect-4/3 w-full overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt=""
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_100%_at_50%_0%,rgba(255,255,255,0.08),transparent_70%)]"
          >
            <CategoryGlyph
              glyph={glyph}
              className="h-1/2 w-1/2 text-[var(--brand-on-ink)] opacity-80 transition-transform duration-700 group-hover:scale-[1.06]"
            />
          </span>
        )}
      </div>

      {/* Stacked rather than one row: at three tiles across, a single line
          truncated every category name down to its first letter. */}
      <div className="border-t border-[var(--hairline-ink)] px-3 py-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="label-crate tabular whitespace-nowrap text-[var(--text-on-ink-muted)]">
            {code}
          </span>
          <span className="shrink-0 text-[11px] tabular-nums text-[var(--text-on-ink-muted)]">
            {meta}
          </span>
        </div>
        <span className="mt-1 block text-sm font-semibold leading-snug text-white">
          {name}
        </span>
      </div>
    </Link>
  )
}
