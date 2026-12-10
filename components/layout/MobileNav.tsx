'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import type { Locale } from '@/i18n/routing'
import { NAV_ITEMS } from '@/lib/nav'
import { localizedPath } from '@/lib/paths'
import { company } from '@/content/company'
import { cn } from '@/lib/cn'
import { ButtonLink } from '@/components/ui/Button'
import { LocaleSwitcher } from './LocaleSwitcher'
import { OpenStatus } from './OpenStatus'
import {
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/components/ui/Icon'

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export function MobileNav() {
  const t = useTranslations('nav')
  const tc = useTranslations('common')
  const locale = useLocale() as Locale
  const pathname = usePathname()
  const panelId = useId()

  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  // Close on navigation.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Lock scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = panelRef.current
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }

      if (event.key !== 'Tab' || !panel) return

      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, close])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? t('closeMenu') : t('openMenu')}
        className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] text-white ring-1 ring-[var(--hairline-ink)] transition-colors hover:bg-[rgba(255,255,255,0.08)] lg:hidden"
      >
        {open ? (
          <MenuIcon className="h-5 w-5 opacity-0" />
        ) : (
          <MenuIcon className="h-5 w-5" />
        )}
      </button>

      <div
        id={panelId}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t('mainNavigation')}
        hidden={!open}
        className={cn(
          'fixed inset-0 z-[90] flex flex-col bg-[var(--color-navy-900)]/95 backdrop-blur-xl lg:hidden',
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--hairline-ink)] px-5 py-4">
          <OpenStatus tone="ink" />
          <button
            type="button"
            onClick={close}
            aria-label={t('closeMenu')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] text-white ring-1 ring-[var(--hairline-ink)]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label={t('mainNavigation')}
          className="flex-1 overflow-y-auto px-5 py-8"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, index) => {
              const href = localizedPath(item.template, locale)
              const isActive = pathname === href
              return (
                <li key={item.template}>
                  <Link
                    href={href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex items-baseline gap-4 border-b border-[var(--hairline-ink)] py-4 font-display text-[1.75rem] font-bold tracking-[-0.03em] transition-colors',
                      isActive
                        ? 'text-[var(--brand-on-ink)]'
                        : 'text-white hover:text-[var(--brand-on-ink)]',
                    )}
                  >
                    <span className="label-crate text-[var(--text-on-ink-muted)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {t(item.labelKey)}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-[var(--hairline-ink)] px-5 py-6">
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink href={company.phone.href} variant="primary" size="lg">
              <PhoneIcon className="h-4 w-4" />
              {tc('call')}
            </ButtonLink>
            <ButtonLink
              href={company.whatsapp.href}
              variant="glass"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {tc('whatsapp')}
            </ButtonLink>
          </div>
          <div className="mt-5 flex justify-center">
            <LocaleSwitcher tone="ink" />
          </div>
        </div>
      </div>
    </>
  )
}
