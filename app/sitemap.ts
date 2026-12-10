import type { MetadataRoute } from 'next'
import { locales, type AppPathname } from '@/i18n/routing'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import { categories, products } from '@/content/catalog'

type Entry = { template: AppPathname; params?: Record<string, string>; priority: number }

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { template: '/', priority: 1 },
    { template: '/sortiment', priority: 0.9 },
    { template: '/ueber-uns', priority: 0.7 },
    { template: '/service', priority: 0.7 },
    { template: '/galerie', priority: 0.5 },
    { template: '/kontakt', priority: 0.8 },
  ]

  for (const category of categories) {
    entries.push({
      template: '/sortiment/[category]',
      params: { category: category.slug },
      priority: 0.7,
    })
  }

  for (const product of products) {
    entries.push({
      template: '/sortiment/[category]/[product]',
      params: { category: product.categorySlug, product: product.slug },
      priority: 0.5,
    })
  }

  const lastModified = new Date()

  return entries.flatMap((entry) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizedPath(entry.template, locale, entry.params ?? {})),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: entry.priority,
      alternates: { languages: languageAlternates(entry.template, entry.params ?? {}) },
    })),
  )
}
