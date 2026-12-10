import { cn } from '@/lib/cn'

type AuroraTone = 'light' | 'ink'

type AuroraFieldProps = {
  tone?: AuroraTone
  /** Render the blueprint grid underlay. */
  grid?: boolean
  /** Slow drift on the blobs. Disabled automatically under reduced-motion. */
  animated?: boolean
  className?: string
}

/**
 * The layer that makes glass possible.
 *
 * `backdrop-filter` has nothing to blur on a flat white page, so every glass
 * surface sits above one of these: large, heavily-feathered red and navy
 * radial fields. Kept deliberately low-opacity — this is atmosphere, not
 * decoration, and it must never compete with the red brand accent.
 */
export function AuroraField({
  tone = 'light',
  grid = true,
  animated = true,
  className,
}: AuroraFieldProps) {
  const isInk = tone === 'ink'

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
    >
      {isInk && (
        <div className="absolute inset-0 bg-[var(--surface-ink)]" />
      )}

      {grid && <div className="grid-field absolute inset-0" />}

      <div
        className={cn(
          'absolute -top-[28%] right-[-15%] h-[70vmax] w-[70vmax] rounded-full',
          'blur-[110px] will-change-transform',
          animated && 'motion-safe:animate-[eco-drift_26s_ease-in-out_infinite]',
        )}
        style={{
          background: `radial-gradient(circle at center, ${
            isInk ? 'rgba(255,59,92,0.20)' : 'var(--aurora-red)'
          } 0%, transparent 68%)`,
        }}
      />

      <div
        className={cn(
          'absolute bottom-[-30%] left-[-18%] h-[68vmax] w-[68vmax] rounded-full',
          'blur-[120px] will-change-transform',
          animated &&
            'motion-safe:animate-[eco-drift_34s_ease-in-out_infinite_reverse]',
        )}
        style={{
          background: `radial-gradient(circle at center, ${
            isInk ? 'rgba(47,90,168,0.38)' : 'var(--aurora-navy)'
          } 0%, transparent 70%)`,
        }}
      />

      {/*
        Cold top light — the "warehouse skylight".
        Tokenised rather than hard-coded: the light-surface value is a 90%
        white wash, which is correct on paper and completely wrong on a dark
        page, where it drew a bright band across every section boundary.
        Capped in px as well as vh so a very tall viewport (or a full-page
        screenshot) cannot stretch it over the whole section.
      */}
      <div
        className="absolute inset-x-0 top-0 h-[min(38vh,320px)]"
        style={{
          background: `linear-gradient(to bottom, ${
            isInk ? 'var(--top-light-ink)' : 'var(--top-light)'
          }, transparent)`,
        }}
      />
    </div>
  )
}
