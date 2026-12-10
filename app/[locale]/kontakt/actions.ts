'use server'

import { z } from 'zod'
import { getTranslations } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from '@/i18n/routing'
import { company } from '@/content/company'
import { getMailAdapter } from '@/lib/mail'
import { err, ok, type Result } from '@/lib/result'

export type ContactFieldErrors = Partial<
  Record<'name' | 'email' | 'message' | 'consent', string>
>

export type ContactFailure =
  | { kind: 'validation'; fields: ContactFieldErrors }
  | { kind: 'rate-limited'; message: string }
  | { kind: 'send-failed'; message: string }

export type ContactState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; failure: ContactFailure }

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional().default(''),
  email: z.email().max(200),
  phone: z.string().trim().max(60).optional().default(''),
  message: z.string().trim().min(10).max(4000),
  consent: z.literal('on'),
  // Honeypot: a real user never fills this, bots usually do.
  website: z.string().max(0),
})

/**
 * Naive in-memory rate limit. Good enough for a brochure site on a single
 * instance; swap for a shared store if this ever runs multi-region.
 */
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX = 3
const hits = new Map<string, number[]>()

function rateLimit(key: string): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  )

  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(key, recent)
    return false
  }

  recent.push(now)
  hits.set(key, recent)
  return true
}

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const rawLocale = String(formData.get('locale') ?? routing.defaultLocale)
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale

  const t = await getTranslations({ locale, namespace: 'contact' })

  const result = await handle(formData, locale, t)
  if (result.ok) return { status: 'success' }
  return { status: 'error', failure: result.error }
}

async function handle(
  formData: FormData,
  locale: string,
  t: Awaited<ReturnType<typeof getTranslations<'contact'>>>,
): Promise<Result<void, ContactFailure>> {
  const parsed = schema.safeParse({
    name: formData.get('name') ?? '',
    company: formData.get('company') ?? '',
    email: formData.get('email') ?? '',
    phone: formData.get('phone') ?? '',
    message: formData.get('message') ?? '',
    consent: formData.get('consent') ?? '',
    website: formData.get('website') ?? '',
  })

  if (!parsed.success) {
    const fields: ContactFieldErrors = {}

    for (const issue of parsed.error.issues) {
      const field = issue.path[0]
      if (field === 'name') fields.name = t('errors.nameRequired')
      else if (field === 'email') fields.email = t('errors.emailInvalid')
      else if (field === 'message') fields.message = t('errors.messageTooShort')
      else if (field === 'consent') fields.consent = t('errors.consentRequired')
    }

    // A tripped honeypot is a bot. Report the generic validation error rather
    // than telling it which field gave it away.
    if (Object.keys(fields).length === 0) {
      fields.message = t('errors.unexpected')
    }

    return err({ kind: 'validation', fields })
  }

  const data = parsed.data

  if (!rateLimit(data.email.toLowerCase())) {
    return err({ kind: 'rate-limited', message: t('errors.rateLimited') })
  }

  const mail = getMailAdapter()
  const sent = await mail.send({
    subject: `[${company.tradeName}] ${data.name}${data.company ? ` — ${data.company}` : ''}`,
    replyTo: data.email,
    body: [
      `Name:     ${data.name}`,
      `Betrieb:  ${data.company || '—'}`,
      `E-Mail:   ${data.email}`,
      `Telefon:  ${data.phone || '—'}`,
      `Sprache:  ${locale}`,
      '',
      data.message,
    ].join('\n'),
  })

  if (!sent.ok) {
    // Logged, never swallowed — the operator can see enquiries that failed to
    // deliver even while the mail provider is unconfigured.
    console.error('[contact] delivery failed', {
      error: sent.error,
      from: data.email,
      at: new Date().toISOString(),
    })

    return err({
      kind: 'send-failed',
      message:
        sent.error.kind === 'not-configured'
          ? t('errors.notConfigured')
          : t('errors.unexpected'),
    })
  }

  return ok(undefined)
}
