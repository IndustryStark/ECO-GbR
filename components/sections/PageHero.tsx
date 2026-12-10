import Link from 'next/link'
import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { AuroraField } from '@/components/glass/AuroraField'
import { cn } from '@/lib/cn'

export type Crumb = { label: string; href?: string }

type PageHeroProps = {
  eyebrow?: string
  title: string
  lead?: string
  crumbs?: readonly Crumb[]
  breadcrumbLabel?: string
  /** Extra content below the lead — badges, meta rows, actions. */
  children?: ReactNode
  className?: string
}

/**
 * Every page opens with this ink band.
 *
 * That is a deliberate system constraint, not decoration: the header is
 * permanently ink glass, so the top of every route has to be dark for it to
 * sit on. Consistency here is what stops the glass treatment falling apart
 * from page to page.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  breadcrumbLabel,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        // Kept deliberately shorter than the home hero: on an inner page this
        // band is a title, not a landing screen, and the content below it
        // should not be pushed off the fold.
        'relative isolate overflow-hidden bg-[var(--color-navy-900)] pb-12 pt-[6.5rem] text-[var(--text-on-ink)] sm:pb-14 sm:pt-[8rem]',
        className,
      )}
    >
      <AuroraField tone="ink" />

      <Container size="wide" className="relative">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label={breadcrumbLabel} className="mb-8">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2.5">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[var(--text-on-ink-muted)]">
                      /
                    </span>
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="label-crate text-[var(--text-on-ink-muted)] transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current="page"
                      className="label-crate text-white"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p className="label-crate flex items-center gap-2.5 text-[var(--text-on-ink-muted)]">
            <span
              aria-hidden="true"
              className="inline-block h-[7px] w-[7px] rotate-45 bg-[var(--brand-on-ink)]"
            />
            {eyebrow}
          </p>
        )}

        <h1 className="mt-6 max-w-[20ch] text-[length:var(--text-2xl)] font-extrabold text-white">
          {title}
        </h1>

        <span
          aria-hidden="true"
          className="mt-7 block h-[3px] w-14 origin-left -rotate-12 rounded-full bg-[var(--brand-on-ink)]"
        />

        {lead && (
          <p className="mt-8 max-w-2xl text-[length:var(--text-md)] leading-relaxed text-[var(--text-on-ink-muted)]">
            {lead}
          </p>
        )}

        {children}
      </Container>
    </section>
  )
}
