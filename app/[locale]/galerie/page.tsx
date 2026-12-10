import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/paths'
import { categories } from '@/content/catalog'
import { galleryPhotos } from '@/lib/media'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PageHero } from '@/components/sections/PageHero'
import { AuroraField } from '@/components/glass/AuroraField'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { CategoryGlyph } from '@/components/catalog/CategoryGlyph'
import { ContactCta } from '@/components/sections/ContactCta'
import { AlertIcon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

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

  const t = await getTranslations({ locale, namespace: 'gallery' })

  return {
    title: t('title'),
    description: t('lead'),
    alternates: {
      canonical: absoluteUrl(localizedPath('/galerie', locale)),
      languages: languageAlternates('/galerie'),
    },
  }
}

/**
 * Renders real photographs as soon as any exist in `public/gallery/`, and an
 * empty-but-designed grid until then.
 *
 * No stock imagery: filling this with someone else's warehouse would
 * misrepresent the business, which is the opposite of what the page is for.
 * See `public/gallery/README.md` for the shot list and naming.
 */
const SLOTS = [
  { span: 'sm:col-span-2 sm:row-span-2', ratio: 'aspect-square' },
  { span: '', ratio: 'aspect-4/3' },
  { span: '', ratio: 'aspect-4/3' },
  { span: 'sm:col-span-2', ratio: 'aspect-video' },
  { span: '', ratio: 'aspect-4/3' },
  { span: '', ratio: 'aspect-4/3' },
] as const

export default async function GaleriePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const typedLocale: Locale = locale

  const t = await getTranslations('gallery')
  const tc = await getTranslations('common')
  const tn = await getTranslations('nav')

  // Real photographs if any have been added, otherwise the designed empty grid.
  const photos = galleryPhotos(t('title'))

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        lead={t('lead')}
        breadcrumbLabel={tc('breadcrumb')}
        crumbs={[
          { label: tn('home'), href: localizedPath('/', typedLocale) },
          { label: tn('gallery') },
        ]}
      />

      <Section spacing="md" className="overflow-hidden">
        <AuroraField tone="light" />

        <Container size="wide" className="relative">
          {photos.length === 0 && (
            <GlassPanel
              radius="md"
              grain={false}
              className="flex items-start gap-3 p-5"
            >
              <AlertIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--brand)]" />
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {t('placeholderNotice')}
              </p>
            </GlassPanel>
          )}

          {photos.length > 0 ? (
            <div className="grid auto-rows-min gap-4 sm:grid-cols-4">
              {photos.map((photo, index) => {
                // Repeat the editorial rhythm rather than a flat uniform grid.
                const slot = SLOTS[index % SLOTS.length] ?? SLOTS[0]
                return (
                  <figure
                    key={photo.src}
                    className={cn(
                      'relative overflow-hidden rounded-[var(--radius-lg)] bg-[var(--surface-sunken)]',
                      slot?.span,
                      slot?.ratio,
                    )}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 640px) 45vw, 92vw"
                      className="object-cover"
                    />
                  </figure>
                )
              })}
            </div>
          ) : (
            <div className="mt-8 grid auto-rows-min gap-4 sm:grid-cols-4">
              {SLOTS.map((slot, index) => {
                const category = categories[index * 3] ?? categories[index]
                return (
                  <div
                    key={index}
                    className={cn(
                      'relative grid place-items-center overflow-hidden rounded-[var(--radius-lg)] border border-dashed border-[var(--hairline-strong)] bg-[var(--surface-sunken)]',
                      slot.span,
                      slot.ratio,
                    )}
                  >
                    <div className="grid-field absolute inset-0 opacity-60" />
                    <div className="relative flex flex-col items-center gap-3 text-[var(--text-faint)]">
                      {category && (
                        <CategoryGlyph glyph={category.glyph} className="h-9 w-9" />
                      )}
                      <span className="label-crate tabular">
                        {t('placeholderItem')} {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Container>
      </Section>

      <ContactCta />
    </>
  )
}
