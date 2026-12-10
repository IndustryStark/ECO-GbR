'use client'

import { useActionState, useId } from 'react'
import { useFormStatus } from 'react-dom'
import { useLocale, useTranslations } from 'next-intl'
import {
  submitContact,
  type ContactState,
} from '@/app/[locale]/kontakt/actions'
import { company } from '@/content/company'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { Button, ButtonLink } from '@/components/ui/Button'
import {
  AlertIcon,
  CheckIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

const INITIAL: ContactState = { status: 'idle' }

function SubmitButton() {
  const t = useTranslations('contact')
  const { pending } = useFormStatus()

  return (
    <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
      {pending ? t('submitting') : t('submit')}
    </Button>
  )
}

const fieldClasses =
  'mt-2 w-full rounded-[var(--radius-sm)] border border-[var(--hairline-strong)] bg-[var(--surface-raised)] px-4 py-3 text-[var(--text-body)] ' +
  'outline-none transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/25'

export function ContactForm() {
  const t = useTranslations('contact')
  const locale = useLocale()
  const [state, action] = useActionState(submitContact, INITIAL)
  const ids = {
    name: useId(),
    company: useId(),
    email: useId(),
    phone: useId(),
    message: useId(),
    consent: useId(),
  }

  const fieldErrors =
    state.status === 'error' && state.failure.kind === 'validation'
      ? state.failure.fields
      : {}

  const globalError =
    state.status === 'error' && state.failure.kind !== 'validation'
      ? state.failure.message
      : null

  if (state.status === 'success') {
    return (
      <GlassPanel radius="xl" className="p-8 sm:p-10">
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
            <CheckIcon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-[length:var(--text-md)] font-bold">
              {t('successTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {t('successBody')}
            </p>
          </div>
        </div>
      </GlassPanel>
    )
  }

  return (
    <GlassPanel radius="xl" className="p-6 sm:p-9">
      <h2 className="text-[length:var(--text-md)] font-bold">{t('formTitle')}</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
        {t('formLead')}
      </p>

      {globalError && (
        <div
          role="alert"
          className="mt-7 rounded-[var(--radius-md)] border border-[var(--brand)]/30 bg-[var(--color-red-50)] p-5"
        >
          <p className="flex items-center gap-2.5 font-display text-sm font-semibold text-[var(--color-red-600)]">
            <AlertIcon className="h-4.5 w-4.5 shrink-0" />
            {t('errorTitle')}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-navy-800)]">
            {globalError}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-navy-800)]">
            {t('errorFallback')}
          </p>

          {/* The point of the fallback: never leave the customer stranded. */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <ButtonLink href={company.phone.href} variant="primary" size="sm">
              <PhoneIcon className="h-3.5 w-3.5" />
              {company.phone.display}
            </ButtonLink>
            <ButtonLink
              href={company.whatsapp.href}
              variant="outline"
              size="sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              {t('directTitle')}
            </ButtonLink>
            <ButtonLink href={company.emailHref} variant="outline" size="sm">
              <MailIcon className="h-3.5 w-3.5" />
              {company.email}
            </ButtonLink>
          </div>
        </div>
      )}

      <form action={action} noValidate className="mt-8">
        <input type="hidden" name="locale" value={locale} />

        {/* Honeypot — visually and programmatically hidden from real users. */}
        <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
          <label htmlFor={`${ids.name}-website`}>Website</label>
          <input
            id={`${ids.name}-website`}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={ids.name} className="label-crate text-[var(--text-muted)]">
              {t('fieldName')} *
            </label>
            <input
              id={ids.name}
              name="name"
              type="text"
              required
              autoComplete="name"
              aria-invalid={fieldErrors.name ? true : undefined}
              aria-describedby={fieldErrors.name ? `${ids.name}-error` : undefined}
              className={cn(fieldClasses, fieldErrors.name && 'border-[var(--brand)]')}
            />
            {fieldErrors.name && (
              <p id={`${ids.name}-error`} className="mt-2 text-sm text-[var(--brand)]">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={ids.company}
              className="label-crate text-[var(--text-muted)]"
            >
              {t('fieldCompany')}{' '}
              <span className="font-normal normal-case tracking-normal text-[var(--text-faint)]">
                ({t('fieldCompanyHint')})
              </span>
            </label>
            <input
              id={ids.company}
              name="company"
              type="text"
              autoComplete="organization"
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor={ids.email} className="label-crate text-[var(--text-muted)]">
              {t('fieldEmail')} *
            </label>
            <input
              id={ids.email}
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-invalid={fieldErrors.email ? true : undefined}
              aria-describedby={fieldErrors.email ? `${ids.email}-error` : undefined}
              className={cn(fieldClasses, fieldErrors.email && 'border-[var(--brand)]')}
            />
            {fieldErrors.email && (
              <p id={`${ids.email}-error`} className="mt-2 text-sm text-[var(--brand)]">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={ids.phone} className="label-crate text-[var(--text-muted)]">
              {t('fieldPhone')}{' '}
              <span className="font-normal normal-case tracking-normal text-[var(--text-faint)]">
                ({t('fieldPhoneHint')})
              </span>
            </label>
            <input
              id={ids.phone}
              name="phone"
              type="tel"
              autoComplete="tel"
              className={fieldClasses}
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor={ids.message} className="label-crate text-[var(--text-muted)]">
            {t('fieldMessage')} *
          </label>
          <textarea
            id={ids.message}
            name="message"
            required
            rows={6}
            aria-invalid={fieldErrors.message ? true : undefined}
            aria-describedby={fieldErrors.message ? `${ids.message}-error` : undefined}
            className={cn(
              fieldClasses,
              'resize-y',
              fieldErrors.message && 'border-[var(--brand)]',
            )}
          />
          {fieldErrors.message && (
            <p id={`${ids.message}-error`} className="mt-2 text-sm text-[var(--brand)]">
              {fieldErrors.message}
            </p>
          )}
        </div>

        <div className="mt-6 flex items-start gap-3">
          <input
            id={ids.consent}
            name="consent"
            type="checkbox"
            required
            aria-invalid={fieldErrors.consent ? true : undefined}
            aria-describedby={
              fieldErrors.consent ? `${ids.consent}-error` : undefined
            }
            className="mt-1 h-4.5 w-4.5 shrink-0 rounded border-[var(--hairline-strong)] accent-[var(--brand)]"
          />
          <label
            htmlFor={ids.consent}
            className="text-sm leading-relaxed text-[var(--text-muted)]"
          >
            {t('fieldConsent')}
          </label>
        </div>
        {fieldErrors.consent && (
          <p id={`${ids.consent}-error`} className="mt-2 text-sm text-[var(--brand)]">
            {fieldErrors.consent}
          </p>
        )}

        <div className="mt-8">
          <SubmitButton />
        </div>
      </form>
    </GlassPanel>
  )
}
