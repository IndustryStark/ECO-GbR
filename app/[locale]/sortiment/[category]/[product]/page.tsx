import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import {
  getCategory,
  getProduct,
  products,
  productsInCategory,
  worlds,
} from '@/content/catalog'
import { company } from '@/content/company'
import { productImage } from '@/lib/media'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PageHero } from '@/components/sections/PageHero'
import { AuroraField } from '@/components/glass/AuroraField'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { ProductPlaceholder } from '@/components/catalog/ProductPlaceholder'
import { ProductCard } from '@/components/catalog/ProductCard'
import { ButtonLink } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { JsonLd, breadcrumbJsonLd } from '@/lib/seo'
import {
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/components/ui/Icon'

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    products.map((product) => ({
      locale,
      category: product.categorySlug,
      product: product.slug,
    })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; product: string }>
}): Promise<Metadata> {
  const { locale, category: categorySlug, product: productSlug } = await params
  if (!hasLocale(routing.locales, locale)) return {}

  const product = getProduct(productSlug)
  const category = getCategory(categorySlug)
  if (!product || !category) return {}

  const routeParams = { category: categorySlug, product: productSlug }

  return {
    title: product.name,
    description: `${product.name} — ${product.unit}. ${category.summary[locale]}`,
    alternates: {
      canonical: absoluteUrl(
        localizedPath('/sortiment/[category]/[product]', locale, routeParams),
      ),
      languages: languageAlternates(
        '/sortiment/[category]/[product]',
        routeParams,
      ),
    },
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; product: string }>
}) {
  const { locale, category: categorySlug, product: productSlug } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const typedLocale: Locale = locale

  const product = getProduct(productSlug)
  const category = getCategory(categorySlug)

  // Guard against a product being reached through the wrong category path.
  if (!product || !category || product.categorySlug !== category.slug) notFound()

  const t = await getTranslations('sortiment')
  const tc = await getTranslations('common')
  const tn = await getTranslations('nav')

  const world = worlds[category.world]
  const related = productsInCategory(category.slug)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4)

  const crumbs = [
    { label: tn('home'), href: localizedPath('/', typedLocale) },
    { label: tn('sortiment'), href: localizedPath('/sortiment', typedLocale) },
    {
      label: category.name[typedLocale],
      href: localizedPath('/sortiment/[category]', typedLocale, {
        category: category.slug,
      }),
    },
    { label: product.name },
  ]

  return (
    <>
      <PageHero
        eyebrow={`${category.code} · ${category.name[typedLocale]}`}
        title={product.name}
        breadcrumbLabel={tc('breadcrumb')}
        crumbs={crumbs}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Badge tone="ink">
            {tc('packSize')}: {product.unit}
          </Badge>
          {product.featured && <Badge tone="brand">{tc('featured')}</Badge>}
        </div>
      </PageHero>

      <Section spacing="md" className="overflow-hidden">
        <AuroraField tone="light" />

        <Container size="wide" className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <GlassPanel radius="xl" className="p-6 sm:p-8">
              <ProductPlaceholder
                slug={product.slug}
                glyph={category.glyph}
                alt={product.name}
                image={productImage(product.slug)}
              />
            </GlassPanel>

            <div>
              <dl className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                  <dt className="label-crate text-[var(--text-faint)]">
                    {tc('articleCode')}
                  </dt>
                  <dd className="tabular text-sm font-medium">{product.name}</dd>
                </div>
                <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                  <dt className="label-crate text-[var(--text-faint)]">
                    {tc('packSize')}
                  </dt>
                  <dd className="tabular text-sm font-medium">{product.unit}</dd>
                </div>
                <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                  <dt className="label-crate text-[var(--text-faint)]">
                    {tc('category')}
                  </dt>
                  <dd className="text-sm font-medium">
                    <Link
                      href={localizedPath('/sortiment/[category]', typedLocale, {
                        category: category.slug,
                      })}
                      className="text-[var(--brand)] hover:underline"
                    >
                      {category.name[typedLocale]}
                    </Link>
                    <span className="text-[var(--text-faint)]">
                      {' '}
                      · {world.name[typedLocale]}
                    </span>
                  </dd>
                </div>
              </dl>

              {/* No prices here by design — wholesale pricing is per customer
                  and per quantity, so the page drives a conversation instead. */}
              <GlassPanel radius="lg" className="mt-8 p-6 sm:p-7">
                <h2 className="text-[length:var(--text-md)] font-bold">
                  {tc('askAboutProduct')}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {t('categoryLead')}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href={company.phone.href} variant="primary" size="md">
                    <PhoneIcon className="h-4 w-4" />
                    {company.phone.display}
                  </ButtonLink>
                  <ButtonLink
                    href={company.whatsapp.href}
                    variant="outline"
                    size="md"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    {tc('whatsapp')}
                  </ButtonLink>
                  <ButtonLink
                    href={`${company.emailHref}?subject=${encodeURIComponent(product.name)}`}
                    variant="outline"
                    size="md"
                  >
                    <MailIcon className="h-4 w-4" />
                    {tc('email')}
                  </ButtonLink>
                </div>
              </GlassPanel>

              <Link
                href={localizedPath('/sortiment/[category]', typedLocale, {
                  category: category.slug,
                })}
                className="mt-8 inline-flex font-display text-sm font-semibold text-[var(--brand)] hover:underline"
              >
                ← {category.name[typedLocale]}
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section spacing="md" className="bg-[var(--surface-sunken)]">
          <Container size="wide">
            <h2 className="text-[length:var(--text-lg)]">{t('productsIn')}</h2>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {related.map((item) => (
                <ProductCard
                  key={item.slug}
                  product={item}
                  category={category}
                  locale={typedLocale}
                  packLabel={tc('packSize')}
                  featuredLabel={tc('featured')}
                />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <JsonLd
        data={breadcrumbJsonLd(
          crumbs.map((crumb) => ({
            name: crumb.label,
            path:
              crumb.href ??
              localizedPath('/sortiment/[category]/[product]', typedLocale, {
                category: category.slug,
                product: product.slug,
              }),
          })),
        )}
      />
    </>
  )
}
