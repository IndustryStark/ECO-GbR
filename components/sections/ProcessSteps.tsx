import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/Container'
import { Section, Eyebrow } from '@/components/ui/Section'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { AuroraField } from '@/components/glass/AuroraField'
import { Reveal } from '@/components/glass/Reveal'
import { PhoneIcon, MenuIcon, ArrowRightIcon } from '@/components/ui/Icon'

export async function ProcessSteps() {
  const t = await getTranslations('home.process')

  const steps = [
    { title: t('step1Title'), body: t('step1Body'), Icon: PhoneIcon },
    { title: t('step2Title'), body: t('step2Body'), Icon: MenuIcon },
    { title: t('step3Title'), body: t('step3Body'), Icon: ArrowRightIcon },
  ]

  return (
    <Section spacing="md" className="overflow-hidden">
      <AuroraField tone="light" />

      <Container size="wide" className="relative">
        <div className="max-w-2xl">
          <Eyebrow>{t('eyebrow')}</Eyebrow>
          <h2 className="mt-6 text-[length:var(--text-2xl)]">{t('title')}</h2>
        </div>

        <ol className="relative mt-14 grid gap-4 lg:grid-cols-3">
          {/* The line that ties the three steps together on desktop. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[3.75rem] hidden h-px bg-gradient-to-r from-transparent via-[var(--hairline-strong)] to-transparent lg:block"
          />

          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <Reveal delay={index * 120}>
                <GlassPanel radius="lg" className="h-full p-7 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-solid)] text-white">
                      <step.Icon className="h-5 w-5" />
                    </span>
                    <span className="label-crate tabular text-[var(--text-faint)]">
                      {t('eyebrow')} {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-7 text-[length:var(--text-md)] font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {step.body}
                  </p>
                </GlassPanel>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
