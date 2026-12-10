import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/Container'
import { Section, Eyebrow } from '@/components/ui/Section'
import { Reveal } from '@/components/glass/Reveal'
import { cn } from '@/lib/cn'

export async function Audiences() {
  const t = await getTranslations('home.audiences')

  const audiences = [
    { key: 'gastro', title: t('gastroTitle'), body: t('gastroBody') },
    { key: 'bakery', title: t('bakeryTitle'), body: t('bakeryBody') },
    { key: 'butcher', title: t('butcherTitle'), body: t('butcherBody') },
    { key: 'canteen', title: t('canteenTitle'), body: t('canteenBody') },
  ]

  return (
    <Section spacing="md">
      <Container size="wide">
        <div className="max-w-2xl">
          <Eyebrow>{t('eyebrow')}</Eyebrow>
          <h2 className="mt-6 text-[length:var(--text-2xl)]">{t('title')}</h2>
        </div>

        {/* Ledger rows rather than cards — this reads as a delivery list. */}
        <div className="mt-14 border-t border-[var(--hairline)]">
          {audiences.map((audience, index) => (
            <Reveal key={audience.key} delay={index * 70}>
              <div
                className={cn(
                  'group grid gap-4 border-b border-[var(--hairline)] py-8 transition-colors duration-300',
                  'hover:bg-[var(--surface-raised)]/60 sm:grid-cols-[5rem_1fr] sm:gap-8 lg:grid-cols-[5rem_20rem_1fr]',
                )}
              >
                <span className="label-crate tabular pt-1 text-[var(--brand)]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3 className="text-[length:var(--text-lg)] leading-tight">
                  {audience.title}
                </h3>

                <p className="max-w-xl leading-relaxed text-[var(--text-muted)]">
                  {audience.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
