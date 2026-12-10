import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import {
  categories,
  categoriesInWorld,
  getCategory,
  productsInCategory,
  worlds,
} from '@/content/catalog'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PageHero } from '@/components/sections/PageHero'
import { AuroraField } from '@/components/glass/AuroraField'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { Reveal } from '@/components/glass/Reveal'
import { ProductCard } from '@/components/catalog/ProductCard'
import { CategoryCard } from '@/components/catalog/CategoryCard'
import { CategoryGlyph } from '@/components/catalog/CategoryGlyph'
import { ContactCta } from '@/components/sections/ContactCta'
import { Badge } from '@/components/ui/Badge'
import { JsonLd, breadcrumbJsonLd } from '@/lib/seo'
import { AlertIcon } from '@/components/ui/Icon'

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    categories.map((category) => ({ locale, category: category.slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>
}): Promise<Metadata> {
  const { locale, category: slug } = await params
  if (!hasLocale(routing.locales, locale)) return {}

  const category = getCategory(slug)
  if (!category) return {}

  return {
    title: category.name[locale],
    description: category.summary[locale],
    alternates: {
      canonical: absoluteUrl(
        localizedPath('/sortiment/[category]', locale, { category: slug }),
      ),
      languages: languageAlternates('/sortiment/[category]', { category: slug }),
    },
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>
}) {
  const { locale, category: slug } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const typedLocale: Locale = locale

  const category = getCategory(slug)
  if (!category) notFound()

  const t = await getTranslations('sortiment')
  const tc = await getTranslations('common')
  const tn = await getTranslations('nav')

  const items = productsInCategory(category.slug)
  const world = worlds[category.world]
  const siblings = categoriesInWorld(category.world).filter(
    (c) => c.slug !== category.slug,
  )

  const crumbs = [
    { label: tn('home'), href: localizedPath('/', typedLocale) },
    { label: tn('sortiment'), href: localizedPath('/sortiment', typedLocale) },
    { label: category.name[typedLocale] },
  ]

  return (
    <>
      <PageHero
        eyebrow={`${category.code} · ${world.name[typedLocale]}`}
        title={category.name[typedLocale]}
        lead={category.summary[typedLocale]}
        breadcrumbLabel={tc('breadcrumb')}
        crumbs={crumbs}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Badge tone="ink">
            <CategoryGlyph glyph={category.glyph} className="h-3.5 w-3.5" />
            {category.itemCount} {tc('articles')}
          </Badge>
          <Badge tone="ink">{world.name[typedLocale]}</Badge>
        </div>
      </PageHero>

      <Section spacing="md" className="overflow-hidden">
        <AuroraField tone="light" />

        <Container size="wide" className="relative">
          <div className="flex flex-col gap-4 border-b border-[var(--hairline)] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[length:var(--text-lg)]">{t('productsIn')}</h2>
            <p className="label-crate tabular text-[var(--text-faint)]">
              {items.length} / {category.itemCount}
            </p>
          </div>

          {items.length > 0 ? (
            <>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((product, index) => (
                  <Reveal key={product.slug} delay={Math.min(index, 8) * 60}>
                    <ProductCard
                      product={product}
                      category={category}
                      locale={typedLocale}
                      packLabel={tc('packSize')}
                      featuredLabel={tc('featured')}
                    />
                  </Reveal>
                ))}
              </div>

              {/* Honest about the sample: the real warehouse is bigger. */}
              <GlassPanel
                radius="md"
                grain={false}
                className="mt-8 flex items-start gap-3 p-5"
              >
                <AlertIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--brand)]" />
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {t('categoryLead')}
                </p>
              </GlassPanel>
            </>
          ) : (
            <p className="mt-10 text-[var(--text-muted)]">{t('emptyCategory')}</p>
          )}
        </Container>
      </Section>

      {siblings.length > 0 && (
        <Section spacing="md" className="bg-[var(--surface-sunken)]">
          <Container size="wide">
            <h2 className="text-[length:var(--text-lg)]">{t('alsoInWorld')}</h2>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {siblings.slice(0, 4).map((sibling) => (
                <CategoryCard
                  key={sibling.slug}
                  category={sibling}
                  locale={typedLocale}
                  articlesLabel={tc('articles')}
                  compact
                />
              ))}
            </div>

            <Link
              href={localizedPath('/sortiment', typedLocale)}
              className="mt-9 inline-flex font-display text-sm font-semibold text-[var(--brand)] hover:underline"
            >
              {tc('backToOverview')}
            </Link>
          </Container>
        </Section>
      )}

      <ContactCta />

      <JsonLd
        data={breadcrumbJsonLd(
          crumbs.map((crumb) => ({
            name: crumb.label,
            path:
              crumb.href ??
              localizedPath('/sortiment/[category]', typedLocale, {
                category: category.slug,
              }),
          })),
        )}
      />
    </>
  )
}
