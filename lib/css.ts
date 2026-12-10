import type { CSSProperties } from 'react'

/**
 * `CSSProperties` plus custom properties, so `--reveal-delay` style objects
 * type-check without an `as` assertion (which CLAUDE.md forbids). A value of
 * this type is assignable to any `style` prop because it extends
 * `CSSProperties`.
 */
export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number }
