import { getTranslations } from 'next-intl/server'
import { company } from '@/content/company'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { AuroraField } from '@/components/glass/AuroraField'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { ButtonLink } from '@/components/ui/Button'
import {
  ArrowRightIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/components/ui/Icon'

export async function ContactCta() {
  const t = await getTranslations('home.cta')
  const tc = await getTranslations('common')

  return (
    <Section tone="ink" spacing="md" className="overflow-hidden border-t border-[var(--hairline-ink)]">
      <AuroraField tone="ink" />

      <Container size="wide" className="relative">
        <GlassPanel tone="ink" radius="xl" className="p-8 sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h2 className="max-w-[18ch] text-[length:var(--text-2xl)] text-white">
                {t('title')}
              </h2>
              <span
                aria-hidden="true"
                className="mt-7 block h-[3px] w-14 origin-left -rotate-12 rounded-full bg-[var(--brand-on-ink)]"
              />
              <p className="mt-8 max-w-xl text-[length:var(--text-md)] leading-relaxed text-[var(--text-on-ink-muted)]">
                {t('lead')}
              </p>
              {/* The whole former ProcessSteps section, compressed to a line. */}
              <p className="label-crate mt-8 text-[var(--text-on-ink-muted)]">
                {t('process')}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <ButtonLink
                href={company.phone.href}
                variant="primary"
                size="lg"
                className="w-full justify-between"
              >
                <span className="flex items-center gap-3">
                  <PhoneIcon className="h-4.5 w-4.5" />
                  {company.phone.display}
                </span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </ButtonLink>

              <ButtonLink
                href={company.whatsapp.href}
                variant="glass"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full justify-between"
              >
                <span className="flex items-center gap-3">
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  {tc('whatsapp')}
                </span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </ButtonLink>

              <ButtonLink
                href={company.emailHref}
                variant="glass"
                size="lg"
                className="w-full justify-between"
              >
                <span className="flex items-center gap-3 truncate">
                  <MailIcon className="h-4.5 w-4.5 shrink-0" />
                  <span className="truncate">{company.email}</span>
                </span>
                <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </ButtonLink>

            </div>
          </div>
        </GlassPanel>
      </Container>
    </Section>
  )
}
