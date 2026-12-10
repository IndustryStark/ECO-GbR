import { getTranslations } from 'next-intl/server'
import { company, vatIdFormatValid } from '@/content/company'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { AlertIcon } from '@/components/ui/Icon'

/**
 * Development-only warning about the unresolved legal details.
 *
 * It never renders in production — visitors should not see internal notes —
 * but it makes it very hard for the team to ship the site without noticing
 * that the published USt-IdNr. is fifteen digits long.
 */
export async function LegalReviewNotice() {
  if (process.env.NODE_ENV === 'production') return null

  const alreadyResolved =
    company.legalReview.legalFormConfirmed && vatIdFormatValid
  if (alreadyResolved) return null

  const t = await getTranslations('legal')

  return (
    <GlassPanel
      radius="md"
      grain={false}
      className="mb-10 border-[var(--brand)]/35 bg-[var(--color-red-50)] p-5"
    >
      <p className="flex items-center gap-2.5 font-display text-sm font-bold text-[var(--color-red-600)]">
        <AlertIcon className="h-4.5 w-4.5 shrink-0" />
        {t('reviewNoticeTitle')}
      </p>
      <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-navy-800)]">
        {t('reviewNoticeBody')}
      </p>
      <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-navy-800)]">
        Veröffentlicht:{' '}
        <code className="tabular rounded bg-white/70 px-1.5 py-0.5">
          {company.vatId}
        </code>
      </p>
    </GlassPanel>
  )
}
