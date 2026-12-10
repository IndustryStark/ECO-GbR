import { err, ok, type Result } from './result'

export type MailMessage = {
  subject: string
  body: string
  replyTo?: string | undefined
}

export type MailError =
  | { kind: 'not-configured' }
  | { kind: 'provider-failed'; detail: string }

export type MailAdapter = {
  send(message: MailMessage): Promise<Result<void, MailError>>
}

/**
 * Contact-form delivery sits behind this interface, and there is no working
 * implementation configured yet.
 *
 * The important part is what happens in that state: `send` returns a typed
 * `not-configured` error rather than resolving successfully. A form that
 * silently swallows enquiries is worse than one that admits it cannot send —
 * the customer would think they had made contact and simply never hear back.
 * CLAUDE.md non-negotiable #4: no silent failures.
 *
 * To enable delivery, set CONTACT_MAIL_PROVIDER and the provider credentials
 * (see .env.example) and implement the branch below.
 */
export function getMailAdapter(): MailAdapter {
  const provider = process.env.CONTACT_MAIL_PROVIDER?.trim()

  if (!provider) {
    return {
      async send() {
        return err({ kind: 'not-configured' })
      },
    }
  }

  // Deliberately not stubbed out with a fake success. Wire up a real provider
  // here (Resend / SMTP) and return ok() only once it has actually accepted
  // the message.
  return {
    async send(): Promise<Result<void, MailError>> {
      return err({
        kind: 'provider-failed',
        detail: `CONTACT_MAIL_PROVIDER="${provider}" is set but no adapter is implemented for it.`,
      })
    },
  }
}

export { ok }
