import Link from 'next/link'
import type { Locale } from '@/i18n/routing'
import type { Category } from '@/content/catalog'
import { localizedPath } from '@/lib/paths'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { CategoryGlyph } from '@/components/catalog/CategoryGlyph'
import { cn } from '@/lib/cn'

type CategoryCardProps = {
  category: Category
  locale: Locale
  articlesLabel: string
  /** Compact variant drops the summary — used in dense grids. */
  compact?: boolean
  className?: string
}

export function CategoryCard({
  category,
  locale,
  articlesLabel,
  compact = false,
  className,
}: CategoryCardProps) {
  const isPackaging = category.world === 'verpackung'

  return (
    <Link
      href={localizedPath('/sortiment/[category]', locale, {
        category: category.slug,
      })}
      className={cn('group block h-full', className)}
    >
      <GlassPanel
        radius="lg"
        className="relative flex h-full flex-col overflow-hidden p-6 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1"
      >
        <div className="relative flex items-start justify-between gap-4">
          <CategoryGlyph
            glyph={category.glyph}
            className={cn(
              'h-9 w-9 transition-colors duration-300',
              isPackaging
                ? 'text-[var(--brand)]'
                : 'text-[var(--color-navy-500)]',
            )}
          />
          <span className="label-crate tabular text-[var(--text-faint)]">
            {category.code}
          </span>
        </div>

        <h3 className="relative mt-6 text-[length:var(--text-md)] font-bold leading-tight">
          {category.name[locale]}
        </h3>

        {!compact && (
          <p className="relative mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {category.summary[locale]}
          </p>
        )}

        {/* No arrow: the whole card is a link and the hover-lift says so. */}
        <p className="relative mt-auto pt-6">
          <span className="label-crate tabular text-[var(--text-faint)]">
            {category.itemCount} {articlesLabel}
          </span>
        </p>
      </GlassPanel>
    </Link>
  )
}
