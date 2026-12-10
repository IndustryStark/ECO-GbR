import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedPath } from '@/lib/paths'
import { company, formattedAddress } from '@/content/company'
import { NAV_ITEMS } from '@/lib/nav'
import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/brand/Logo'
import { AuroraField } from '@/components/glass/AuroraField'
import {
  ClockIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/components/ui/Icon'

export async function SiteFooter() {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations('footer')
  const tn = await getTranslations('nav')
  const tc = await getTranslations('common')

  const year = new Date().getFullYear()

  return (
    <footer className="relative isolate overflow-hidden bg-[var(--color-navy-900)] text-[var(--text-on-ink)]">
      <AuroraField tone="ink" animated={false} />

      <Container size="wide" className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr_1.1fr]">
          {/* Brand */}
          <div>
            <Logo variant="ink" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--text-on-ink-muted)]">
              {t('blurb')}
            </p>
            <a
              href={company.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--text-on-ink-muted)] transition-colors hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
              {t('instagram')}
            </a>
          </div>

          {/* Company */}
          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className="label-crate text-white">
              {t('companyTitle')}
            </h2>
            <ul className="mt-5 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.template}>
                  <Link
                    href={localizedPath(item.template, locale)}
                    className="text-sm text-[var(--text-on-ink-muted)] transition-colors hover:text-white"
                  >
                    {tn(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:justify-self-end">
            <h2 className="label-crate text-white">{t('contactTitle')}</h2>
            <address className="mt-5 space-y-3.5 not-italic">
              <p className="flex items-start gap-3 text-sm text-[var(--text-on-ink-muted)]">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-on-ink)]" />
                <span>
                  {company.legalName}
                  <br />
                  {company.address.street}
                  <br />
                  {company.address.postalCode} {company.address.city}
                </span>
              </p>
              <p className="flex items-center gap-3 text-sm">
                <PhoneIcon className="h-4 w-4 shrink-0 text-[var(--brand-on-ink)]" />
                <a
                  href={company.phone.href}
                  className="text-[var(--text-on-ink-muted)] transition-colors hover:text-white"
                >
                  {company.phone.display}
                </a>
              </p>
              <p className="flex items-center gap-3 text-sm">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[var(--brand-on-ink)]" />
                <a
                  href={company.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-on-ink-muted)] transition-colors hover:text-white"
                >
                  {tc('whatsapp')}
                </a>
              </p>
              <p className="flex items-center gap-3 text-sm">
                <MailIcon className="h-4 w-4 shrink-0 text-[var(--brand-on-ink)]" />
                <a
                  href={company.emailHref}
                  className="break-all text-[var(--text-on-ink-muted)] transition-colors hover:text-white"
                >
                  {company.email}
                </a>
              </p>
              <p className="flex items-center gap-3 text-sm text-[var(--text-on-ink-muted)]">
                <ClockIcon className="h-4 w-4 shrink-0 text-[var(--brand-on-ink)]" />
                {tc('openingHours')}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--hairline-ink)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--text-on-ink-muted)]">
            © {year} {company.legalName} · {formattedAddress} · {t('rights')}
          </p>
          <nav aria-label={t('legalTitle')} className="flex items-center gap-5">
            <Link
              href={localizedPath('/impressum', locale)}
              className="text-xs text-[var(--text-on-ink-muted)] transition-colors hover:text-white"
            >
              {t('imprint')}
            </Link>
            <Link
              href={localizedPath('/datenschutz', locale)}
              className="text-xs text-[var(--text-on-ink-muted)] transition-colors hover:text-white"
            >
              {t('privacy')}
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  )
}
