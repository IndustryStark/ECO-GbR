import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedPath } from '@/lib/paths'
import { categoriesInWorld, worlds, type CategoryWorld } from '@/content/catalog'
import { Container } from '@/components/ui/Container'
import { Section, Eyebrow } from '@/components/ui/Section'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { Reveal } from '@/components/glass/Reveal'
import { ArrowRightIcon } from '@/components/ui/Icon'

const ORDER: readonly CategoryWorld[] = ['verpackung', 'lebensmittel']

/**
 * The one structural idea the old site never expressed: this business has two
 * halves. Packaging is what the food leaves in; groceries are what it is made
 * from. Saying so up front is the fastest way to orient a new visitor.
 */
export async function TwoWorlds() {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations('home.worlds')
  const tc = await getTranslations('common')

  return (
    <Section spacing="mdSnugBottom" className="overflow-hidden">
      <Container size="wide" className="relative">
        <div className="max-w-3xl">
          <Eyebrow>{t('eyebrow')}</Eyebrow>
          <h2 className="mt-6 text-[length:var(--text-2xl)]">{t('title')}</h2>
          <p className="mt-6 text-[length:var(--text-md)] leading-relaxed text-[var(--text-muted)]">
            {t('lead')}
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {ORDER.map((worldKey, index) => {
            const world = worlds[worldKey]
            const worldCategories = categoriesInWorld(worldKey)
            const isPackaging = worldKey === 'verpackung'

            return (
              <Reveal key={worldKey} delay={index * 130}>
                <GlassPanel
                  radius="xl"
                  className="relative h-full overflow-hidden p-7 sm:p-10"
                >
                  {/* Corner wash — red for packaging, navy for food. */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl"
                    style={{
                      background: isPackaging
                        ? 'radial-gradient(circle, rgba(200,16,46,0.16), transparent 70%)'
                        : 'radial-gradient(circle, rgba(47,90,168,0.20), transparent 70%)',
                    }}
                  />

                  <div className="relative">
                    <span className="label-crate tabular text-[var(--text-faint)]">
                      {String(index + 1).padStart(2, '0')} /{' '}
                      {String(ORDER.length).padStart(2, '0')}
                    </span>

                    <h3 className="mt-5 text-[length:var(--text-xl)]">
                      {world.name[locale]}
                    </h3>


                    <p className="mt-7 max-w-md leading-relaxed text-[var(--text-muted)]">
                      {world.summary[locale]}
                    </p>

                    <ul className="mt-8 flex flex-wrap gap-2">
                      {worldCategories.map((category) => (
                        <li key={category.slug}>
                          <Link
                            href={localizedPath('/sortiment/[category]', locale, {
                              category: category.slug,
                            })}
                            className="inline-flex items-center rounded-full border border-[var(--hairline)] bg-[var(--surface-raised)]/70 px-3.5 py-2 text-xs font-medium text-[var(--text-body)] transition-colors duration-200 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                          >
                            {category.name[locale]}
                          </Link>
                        </li>
                      ))}
                    </ul>


                    <Link
                      href={localizedPath('/sortiment', locale)}
                      className="group mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-[var(--brand)]"
                    >
                      {tc('allCategories')}
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </GlassPanel>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
