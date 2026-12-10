import { getTranslations } from 'next-intl/server'
import type { CSSVars } from '@/lib/css'
import { company } from '@/content/company'
import { Container } from '@/components/ui/Container'
import { Section, Eyebrow } from '@/components/ui/Section'
import { AuroraField } from '@/components/glass/AuroraField'
import { GlassPanel } from '@/components/glass/GlassPanel'
import { Reveal } from '@/components/glass/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { PhoneIcon } from '@/components/ui/Icon'

/**
 * The page's one dramatic moment.
 *
 * For a Herrenberg restaurant owner the question before every call is "sind
 * die überhaupt bei mir?" — and the radius map is the one proof point a
 * competitor cannot copy-paste. So it gets the ink treatment, the biggest
 * claim on the page, rings that draw themselves in (reduced-motion safe),
 * and the phone button inside the panel: the map is the argument, the call
 * is the conclusion.
 *
 * Still a schematic, not cartography: towns sit at their real bearing and
 * rough distance from Herrenberg, and the rings are labelled.
 */
const PLACES = [
  { name: 'Stuttgart', x: 323, y: 114, km: 30 },
  { name: 'Böblingen', x: 257, y: 160, km: 14, kmRight: true },
  { name: 'Tübingen', x: 264, y: 277, km: 20 },
  { name: 'Reutlingen', x: 343, y: 300, km: 35 },
  { name: 'Nagold', x: 148, y: 274, km: 18 },
  { name: 'Calw', x: 118, y: 143, km: 20 },
] as const

const RINGS = [
  { r: 50, label: '10 km' },
  { r: 100, label: '20 km' },
  { r: 175, label: '35 km' },
] as const

export async function DeliveryRegion() {
  const t = await getTranslations('home.region')
  const tc = await getTranslations('common')

  return (
    <Section tone="ink" spacing="md" className="overflow-hidden">
      <AuroraField tone="ink" />

      <Container size="wide" className="relative">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20">
          <div className="lg:pt-10">
            <Eyebrow tone="ink">{t('eyebrow')}</Eyebrow>

            <h2 className="mt-7 max-w-[16ch] text-[length:var(--text-2xl)] text-white">
              {t('claim')}
            </h2>

            <span
              aria-hidden="true"
              className="mt-8 block h-[3px] w-16 origin-left -rotate-12 rounded-full bg-[var(--brand-on-ink)]"
            />

            <p className="mt-9 max-w-xl text-[length:var(--text-md)] leading-relaxed text-[var(--text-on-ink-muted)]">
              {t('lead')}
            </p>

            {/* Delivery is only half the offer — collection is the other. */}
            <p className="mt-5 max-w-xl leading-relaxed text-[var(--text-on-ink-muted)]">
              {t('pickup')}
            </p>

            <p className="label-crate mt-8 text-[var(--text-on-ink-muted)]">
              {t('tradeOnly')}
            </p>
          </div>

          <Reveal delay={100}>
            <GlassPanel tone="ink" radius="xl" className="p-4 sm:p-8">
              <svg
                viewBox="0 0 400 400"
                role="img"
                aria-label={`${t('title')} — ${PLACES.map((p) => p.name).join(', ')}`}
                className="h-auto w-full"
              >
                <defs>
                  <pattern
                    id="region-grid"
                    width="25"
                    height="25"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M25 0H0V25"
                      fill="none"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#region-grid)" />

                {/* A81 — the motorway Herrenberg sits on */}
                <path
                  d="M 120 -10 L 205 200 L 250 420"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <text
                  x="128"
                  y="46"
                  fill="var(--text-on-ink-muted)"
                  fontSize="11"
                  fontFamily="var(--font-display)"
                  letterSpacing="1.6"
                >
                  A81
                </text>

                {/* Radius rings — these draw themselves in on scroll */}
                {RINGS.map((ring, index) => {
                  const ringStyle: CSSVars = { '--ring-delay': `${index * 260}ms` }
                  return (
                  <g key={ring.r}>
                    <circle
                      className="region-ring"
                      style={ringStyle}
                      cx="200"
                      cy="200"
                      r={ring.r}
                      pathLength={100}
                      fill="none"
                      stroke="var(--brand-on-ink)"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                      strokeDasharray="100"
                    />
                    <text
                      x="200"
                      y={200 - ring.r + 14}
                      textAnchor="middle"
                      fill="var(--text-on-ink-muted)"
                      fontSize="9.5"
                      fontFamily="var(--font-display)"
                      letterSpacing="1.2"
                    >
                      {ring.label}
                    </text>
                  </g>
                  )
                })}

                {/* Reach wash */}
                <circle
                  cx="200"
                  cy="200"
                  r="175"
                  fill="var(--color-logo-red)"
                  fillOpacity="0.05"
                />

                {/* Connections + towns */}
                {PLACES.map((place) => (
                  <g key={place.name}>
                    <line
                      x1="200"
                      y1="200"
                      x2={place.x}
                      y2={place.y}
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="1"
                    />
                    <circle
                      cx={place.x}
                      cy={place.y}
                      r="4"
                      fill="var(--color-navy-900)"
                      stroke="rgba(255,255,255,0.55)"
                      strokeWidth="1.6"
                    />
                    <text
                      x={place.x}
                      y={place.y - 11}
                      textAnchor="middle"
                      fill="var(--text-on-ink)"
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="var(--font-display)"
                    >
                      {place.name}
                    </text>
                    <text
                      x={'kmRight' in place ? place.x + 10 : place.x}
                      y={'kmRight' in place ? place.y + 5 : place.y + 17}
                      textAnchor={'kmRight' in place ? 'start' : 'middle'}
                      fill="var(--text-on-ink-muted)"
                      fontSize="9.5"
                      fontFamily="var(--font-display)"
                    >
                      {place.km} km
                    </text>
                  </g>
                ))}

                {/* Herrenberg */}
                <circle
                  cx="200"
                  cy="200"
                  r="15"
                  fill="var(--color-logo-red)"
                  fillOpacity="0.22"
                />
                <circle cx="200" cy="200" r="7" fill="var(--color-logo-red)" />
                <text
                  x="200"
                  y="232"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="var(--font-display)"
                  letterSpacing="-0.3"
                >
                  Herrenberg
                </text>
              </svg>

              {/* The map is the argument; the call is the conclusion. */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline-ink)] px-2 pt-5 pb-1">
                <span className="label-crate text-[var(--text-on-ink-muted)]">
                  {tc('openingHours')}
                </span>
                <ButtonLink href={company.phone.href} variant="glass" size="md">
                  <PhoneIcon className="h-4 w-4" />
                  {company.phone.display}
                </ButtonLink>
              </div>
            </GlassPanel>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
