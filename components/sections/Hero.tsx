import { getLocale, getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedPath } from '@/lib/paths'
import { company } from '@/content/company'
import { categories, getCategory } from '@/content/catalog'
import { categoryImage } from '@/lib/media'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { AuroraField } from '@/components/glass/AuroraField'
import { OpenStatus } from '@/components/layout/OpenStatus'
import { CategoryTile } from '@/components/catalog/CategoryTile'
import { HeroStage } from '@/components/sections/HeroStage'
import { HeroCarousel } from '@/components/sections/HeroCarousel'
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/Icon'
import type { CSSVars } from '@/lib/css'

/**
 * Six groups for the mosaic beside the headline — one from each corner of the
 * range so the spread reads as "packaging AND food", not a single aisle.
 * Selected by slug rather than index: an index-based pick silently points at
 * different categories the moment the catalogue is regenerated.
 */
const MOSAIC = [
  'alu-schalen',
  'getraenke',
  'pizzakarton',
  'obst-gemuese',
  'kaese',
  'tragetaschen',
] as const

export async function Hero() {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations('home.hero')
  const tc = await getTranslations('common')

  const mosaic = MOSAIC.map(getCategory).filter((c) => c !== undefined)

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-navy-900)] pb-10 pt-[7rem] text-[var(--text-on-ink)] sm:pb-12 sm:pt-[8.5rem]">
      <AuroraField tone="ink" />

      <HeroStage className="relative">
        <Container size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Statement. In the DOM from the first byte — the stage only fades it in. */}
            <div data-hero="text">
              <p className="label-crate flex items-center gap-2.5 text-[var(--text-on-ink-muted)]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[7px] w-[7px] rotate-45 bg-[var(--brand-on-ink)]"
                />
                {t('eyebrow')}
              </p>

              <h1 className="mt-7 max-w-[24ch] text-[length:var(--text-3xl)] font-extrabold text-white">
                {t('title')}
              </h1>

              {/* The recurring 12° red rule */}
              <span
                aria-hidden="true"
                className="mt-8 block h-[3px] w-16 origin-left -rotate-12 rounded-full bg-[var(--brand-on-ink)]"
              />

              <p className="mt-9 max-w-xl text-[length:var(--text-md)] leading-relaxed text-[var(--text-on-ink-muted)]">
                {t('lead', {
                  products: company.stats.products,
                  categories: company.stats.categories,
                })}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href={company.phone.href} variant="primary" size="lg">
                  <PhoneIcon className="h-4.5 w-4.5" />
                  {tc('callNow')}
                </ButtonLink>

                <ButtonLink
                  href={company.whatsapp.href}
                  variant="glass"
                  size="lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  {tc('whatsapp')}
                </ButtonLink>
              </div>

              <div className="mt-10">
                <OpenStatus tone="ink" />
              </div>
            </div>

            {/*
              The goods. These land first — what ECO sells, before a word of
              copy. On a phone the statement is tall enough to push them off
              the screen entirely, which loses the whole point, so they are
              lifted above it visually. The h1 stays first in the DOM: reading
              order and search engines both want the headline early, and the
              only cost is that the tiles come after the call buttons when
              tabbing on a narrow screen.
            */}
            <ul className="order-first grid grid-cols-3 gap-2.5 sm:gap-3 lg:order-none">
              {mosaic.map((category, index) => {
                const style: CSSVars = { '--tile-delay': `${index * 70}ms` }
                return (
                  <li key={category.slug} data-hero="tile" style={style}>
                    <CategoryTile
                      href={localizedPath('/sortiment/[category]', locale, {
                        category: category.slug,
                      })}
                      name={category.name[locale]}
                      code={category.code}
                      meta={t('tileCount', { count: category.itemCount })}
                      glyph={category.glyph}
                      src={categoryImage(category.slug)}
                      priority={index === 0}
                      sizes="(min-width: 1024px) 15vw, (min-width: 640px) 22vw, 30vw"
                      className="h-full"
                    />
                  </li>
                )
              })}
            </ul>
          </div>
        </Container>

        {/* The full range, running along the bottom. */}
        <HeroCarousel
          label={t('railLabel')}
          pauseLabel={t('railPause')}
          playLabel={t('railPlay')}
        >
          {categories.map((category) => (
            <div
              key={category.slug}
              data-card=""
              className="mr-3 w-[13.5rem] shrink-0 sm:w-[15.5rem]"
            >
              <CategoryTile
                href={localizedPath('/sortiment/[category]', locale, {
                  category: category.slug,
                })}
                name={category.name[locale]}
                code={category.code}
                meta={t('tileCount', { count: category.itemCount })}
                glyph={category.glyph}
                src={categoryImage(category.slug)}
                sizes="(min-width: 640px) 15.5rem, 13.5rem"
              />
            </div>
          ))}
        </HeroCarousel>
      </HeroStage>
    </section>
  )
}
