import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import { categoriesInWorld, worlds, type CategoryWorld } from '@/content/catalog'
import { company } from '@/content/company'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PageHero } from '@/components/sections/PageHero'
import { AuroraField } from '@/components/glass/AuroraField'
import { Reveal } from '@/components/glass/Reveal'
import { CategoryCard } from '@/components/catalog/CategoryCard'
import { ContactCta } from '@/components/sections/ContactCta'
import { Badge } from '@/components/ui/Badge'

const ORDER: readonly CategoryWorld[] = ['verpackung', 'lebensmittel']

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}

  const t = await getTranslations({ locale, namespace: 'sortiment' })

  return {
    title: t('title'),
    description: t('lead'),
    alternates: {
      canonical: absoluteUrl(localizedPath('/sortiment', locale)),
      languages: languageAlternates('/sortiment'),
    },
  }
}

export default async function SortimentPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const typedLocale: Locale = locale

  const t = await getTranslations('sortiment')
  const tc = await getTranslations('common')
  const tn = await getTranslations('nav')

  return (
    <>
      <PageHero
        eyebrow={`${company.stats.categories} ${tc('categories')} · ${company.stats.products} ${tc('articles')}`}
        title={t('title')}
        lead={t('lead')}
        breadcrumbLabel={tc('breadcrumb')}
        crumbs={[
          { label: tn('home'), href: localizedPath('/', typedLocale) },
          { label: tn('sortiment') },
        ]}
      />

      {ORDER.map((worldKey, worldIndex) => {
        const world = worlds[worldKey]
        const worldCategories = categoriesInWorld(worldKey)
        const total = worldCategories.reduce((sum, c) => sum + c.itemCount, 0)

        return (
          <Section
            key={worldKey}
            spacing="md"
            id={world.slug}
            className={cnSection(worldIndex)}
          >
            <AuroraField tone="light" />

            <Container size="wide" className="relative">
              <div className="flex flex-col gap-6 border-b border-[var(--hairline)] pb-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <span className="label-crate tabular text-[var(--brand)]">
                    {String(worldIndex + 1).padStart(2, '0')} /{' '}
                    {String(ORDER.length).padStart(2, '0')}
                  </span>
                  <h2 className="mt-5 text-[length:var(--text-xl)]">
                    {world.name[typedLocale]}
                  </h2>
                  <p className="mt-5 leading-relaxed text-[var(--text-muted)]">
                    {world.summary[typedLocale]}
                  </p>
                </div>

                <Badge className="shrink-0 self-start lg:self-auto">
                  {worldCategories.length} {tc('categories')} · {total}{' '}
                  {tc('articles')}
                </Badge>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {worldCategories.map((category, index) => (
                  <Reveal key={category.slug} delay={Math.min(index, 8) * 60}>
                    <CategoryCard
                      category={category}
                      locale={typedLocale}
                      articlesLabel={tc('articles')}
                    />
                  </Reveal>
                ))}
              </div>
            </Container>
          </Section>
        )
      })}

      <ContactCta />
    </>
  )
}

/** Alternate the section background so the two worlds read as distinct bands. */
function cnSection(index: number): string {
  return index % 2 === 1
    ? 'overflow-hidden bg-[var(--surface-sunken)]'
    : 'overflow-hidden'
}
