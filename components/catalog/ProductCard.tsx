import Link from 'next/link'
import type { Locale } from '@/i18n/routing'
import type { Category, Product } from '@/content/catalog'
import { localizedPath } from '@/lib/paths'
import { productImage } from '@/lib/media'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { ProductPlaceholder } from './ProductPlaceholder'
import { cn } from '@/lib/cn'

type ProductCardProps = {
  product: Product
  category: Category
  locale: Locale
  packLabel: string
  featuredLabel: string
  className?: string
}

export function ProductCard({
  product,
  category,
  locale,
  packLabel,
  featuredLabel,
  className,
}: ProductCardProps) {
  return (
    <Link
      href={localizedPath('/sortiment/[category]/[product]', locale, {
        category: category.slug,
        product: product.slug,
      })}
      className={cn('group block h-full', className)}
    >
      <GlassPanel
        radius="lg"
        grain={false}
        className="flex h-full flex-col p-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1"
      >
        <div className="relative">
          <ProductPlaceholder
            slug={product.slug}
            glyph={category.glyph}
            alt={product.name}
            image={productImage(product.slug)}
          />

          {product.featured && (
            <span className="label-crate absolute left-3 top-3 rounded-full bg-[var(--brand-solid)] px-2.5 py-1 leading-none text-white">
              {featuredLabel}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col px-1.5 pb-1 pt-5">
          {/* No category code — every card on a category page would repeat the
              code of the page you are already on. */}
          <h3 className="text-base font-bold leading-snug text-[var(--text-strong)]">
            {product.name}
          </h3>

          {/* A real pack size is information; a label plus "auf Anfrage" is
              two lines of nothing, repeated forty times per page. */}
          {product.unit !== 'auf Anfrage' && (
            <p className="mt-auto pt-4 text-sm">
              <span className="label-crate text-[var(--text-faint)]">
                {packLabel}
              </span>{' '}
              <span className="tabular font-medium text-[var(--text-body)]">
                {product.unit}
              </span>
            </p>
          )}
        </div>
      </GlassPanel>
    </Link>
  )
}
