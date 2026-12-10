import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { AuroraField } from '@/components/glass/AuroraField'
import { buttonClasses } from '@/components/ui/Button'
import { ArrowRightIcon } from '@/components/ui/Icon'

type NotFoundViewProps = {
  code: string
  title: string
  lead: string
  homeLabel: string
  homeHref: string
  rangeLabel: string
  rangeHref: string
}

/**
 * Shared by both 404 routes: the locale-aware one under `[locale]`, and the
 * root one that catches paths which never resolved to a locale at all.
 */
export function NotFoundView({
  code,
  title,
  lead,
  homeLabel,
  homeHref,
  rangeLabel,
  rangeHref,
}: NotFoundViewProps) {
  return (
    <section className="relative isolate flex min-h-dvh items-center overflow-hidden bg-[var(--color-navy-900)] pb-24 pt-[9rem] text-[var(--text-on-ink)]">
      <AuroraField tone="ink" />

      <Container size="wide" className="relative">
        <p className="label-crate tabular text-[var(--brand-on-ink)]">{code}</p>

        <h1 className="mt-7 max-w-[16ch] text-[length:var(--text-3xl)] font-extrabold text-white">
          {title}
        </h1>

        <span
          aria-hidden="true"
          className="mt-8 block h-[3px] w-16 origin-left -rotate-12 rounded-full bg-[var(--brand-on-ink)]"
        />

        <p className="mt-9 max-w-xl text-[length:var(--text-md)] leading-relaxed text-[var(--text-on-ink-muted)]">
          {lead}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={homeHref}
            className={buttonClasses({ variant: 'primary', size: 'lg' })}
          >
            {homeLabel}
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href={rangeHref}
            className={buttonClasses({ variant: 'glass', size: 'lg' })}
          >
            {rangeLabel}
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
