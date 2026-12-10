'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import type { Locale } from '@/i18n/routing'
import { NAV_ITEMS } from '@/lib/nav'
import { localizedPath } from '@/lib/paths'
import { company } from '@/content/company'
import { cn } from '@/lib/cn'
import { Logo } from '@/components/brand/Logo'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { PhoneIcon } from '@/components/ui/Icon'
import { LocaleSwitcher } from './LocaleSwitcher'
import { MobileNav } from './MobileNav'

/**
 * Single-tier ink header: logo, nav, call button, language switcher.
 *
 * It stays ink on every page — which is why every page opens with an ink hero
 * band. A header that changes colour per route is where glass designs usually
 * start falling apart.
 */
export function SiteHeader() {
  const t = useTranslations('nav')
  const tc = useTranslations('common')
  const locale = useLocale() as Locale
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-[80]">
      {/*
        One bar. The former utility strip (hours, email, Instagram, second
        phone number) duplicated things the hero and footer already say.
        Fully opaque when scrolled: glass nav labels ghosting over product
        photos read as broken, not premium.
      */}
      <div
        className={cn(
          'transition-[background-color,box-shadow] duration-300',
          scrolled
            ? 'border-b border-[var(--hairline-ink)] bg-[var(--color-navy-900)] shadow-[0_12px_40px_-24px_rgba(0,0,0,0.9)]'
            : 'bg-[var(--color-navy-900)] lg:bg-transparent',
        )}
      >
        <Container
          size="wide"
          className="flex h-[4.5rem] items-center justify-between gap-6"
        >
          <Link
            href={localizedPath('/', locale)}
            aria-label={`${company.tradeName} — ${tc('viewRange')}`}
            className="shrink-0"
          >
            <Logo variant="ink" />
          </Link>

          <nav
            aria-label={t('mainNavigation')}
            className="hidden lg:flex lg:items-center lg:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const href = localizedPath(item.template, locale)
              const isActive =
                pathname === href ||
                (href !== localizedPath('/', locale) && pathname.startsWith(`${href}/`))

              return (
                <Link
                  key={item.template}
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative rounded-[var(--radius-xs)] px-3.5 py-2 font-display text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-on-ink-muted)] hover:text-white',
                  )}
                >
                  {t(item.labelKey)}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left rounded-full bg-[var(--brand-on-ink)] transition-transform duration-300 ease-[var(--ease-out-expo)]',
                      isActive ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/*
              Calling is the primary action for this business, and mobile is
              where a tel: link actually works. It was briefly hidden below the
              `sm` breakpoint, which meant that on a phone — on any page
              without a hero CTA — you had to open the menu to find the number.
              It now collapses to an icon instead of disappearing.
            */}
            <ButtonLink
              href={company.phone.href}
              variant="primary"
              size="md"
              aria-label={`${tc('call')}: ${company.phone.display}`}
              className="px-3 sm:px-5"
            >
              <PhoneIcon className="h-4 w-4" />
              <span className="hidden md:inline">{company.phone.display}</span>
              <span className="hidden sm:inline md:hidden">{tc('call')}</span>
            </ButtonLink>

            {/*
              Wrapper controls visibility rather than passing `hidden` to
              LocaleSwitcher: the component sets `inline-flex` on itself, and
              two competing display utilities are decided by stylesheet order.
            */}
            <span className="hidden min-[360px]:inline-flex">
              <LocaleSwitcher tone="ink" />
            </span>

            <MobileNav />
          </div>
        </Container>
      </div>
    </header>
  )
}
