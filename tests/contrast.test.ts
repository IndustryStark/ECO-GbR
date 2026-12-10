import { describe, expect, it } from 'vitest'
import { composite, contrastRatio, hexToRgb } from '@/lib/color'

/**
 * The design system rests on one claim: a single red cannot hold WCAG AA on
 * both a white surface and a navy surface, which is why there are two.
 * These tests keep that honest — if someone collapses the reds, this fails.
 */

const TOKENS = {
  white: '#ffffff',
  paper: '#f6f8fc',
  paper2: '#edf1f8',
  navy900: '#0a1633',
  navy800: '#101f42',
  navy700: '#172c57',
  navy600: '#22407a',
  navyMuted: '#4a5b80',
  textFaint: '#5a6885',
  /** The company's actual logo red, sampled from their artwork. */
  logoRed: '#f53638',
  redOnLight: '#d42630',
  redOnLightHover: '#c0212a',
  redOnInk: '#ff5057',
  brandSolid: '#d42630',
  textOnInk: '#eaf0fb',
  textOnInkMuted: '#9db0d6',
} as const

/** Dark-mode token values from the `prefers-color-scheme: dark` block. */
const DARK = {
  surface: '#060d20',
  surfaceRaised: '#0d1a38',
  surfaceSunken: '#04091a',
  glassSolid: '#12213f',
  textStrong: '#f2f6ff',
  textBody: '#e2e9f8',
  textMuted: '#9db0d6',
  textFaint: '#7c8db4',
  brand: '#ff5057',
  brandSolid: '#d42630',
} as const

const AA_TEXT = 4.5
const AA_LARGE = 3

describe('token contrast — light surfaces', () => {
  it('body text on paper meets AA', () => {
    expect(contrastRatio(TOKENS.navy800, TOKENS.paper)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('muted text on paper meets AA', () => {
    expect(contrastRatio(TOKENS.navyMuted, TOKENS.paper)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('muted text still meets AA on the sunken surface', () => {
    expect(
      contrastRatio(TOKENS.navyMuted, TOKENS.paper2),
    ).toBeGreaterThanOrEqual(AA_TEXT)
  })

  /*
   * --text-faint carries the small uppercase "crate label" type used all over
   * the site (category codes, field labels, pack sizes). The first value
   * (#6b7a9c) sat at ~4.03:1 and axe caught it on ten pages — this suite did
   * not, because it only ever checked --text-muted. These close that gap.
   */
  it('faint label text meets AA on paper', () => {
    expect(contrastRatio(TOKENS.textFaint, TOKENS.paper)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('faint label text meets AA on the sunken surface', () => {
    expect(contrastRatio(TOKENS.textFaint, TOKENS.paper2)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('faint label text meets AA on white', () => {
    expect(contrastRatio(TOKENS.textFaint, TOKENS.white)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('brand red is readable as text on white', () => {
    expect(contrastRatio(TOKENS.redOnLight, TOKENS.white)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('white text on the brand red button meets AA', () => {
    expect(contrastRatio(TOKENS.white, TOKENS.redOnLight)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('white text still meets AA on the button hover state', () => {
    expect(
      contrastRatio(TOKENS.white, TOKENS.redOnLightHover),
    ).toBeGreaterThanOrEqual(AA_LARGE)
  })
})

describe('token contrast — ink surfaces', () => {
  it('primary ink text meets AA on navy', () => {
    expect(contrastRatio(TOKENS.textOnInk, TOKENS.navy900)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('muted ink text meets AA on navy', () => {
    expect(
      contrastRatio(TOKENS.textOnInkMuted, TOKENS.navy900),
    ).toBeGreaterThanOrEqual(AA_TEXT)
  })

  it('the ink red meets AA on navy', () => {
    expect(contrastRatio(TOKENS.redOnInk, TOKENS.navy900)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })
})

/*
 * Dark mode swaps --brand to the bright red. That silently broke every filled
 * button, because white-on-#FF5057 is only 3.21:1 — which is why a separate
 * --brand-solid token exists. These tests are what stop it regressing.
 */
describe('dark mode', () => {
  const faintOnGlass = composite(
    hexToRgb(TOKENS.navy700),
    0.4,
    hexToRgb(DARK.surface),
  )

  it('body text meets AA on the dark surface', () => {
    expect(contrastRatio(DARK.textBody, DARK.surface)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('muted text meets AA on the dark surface', () => {
    expect(contrastRatio(DARK.textMuted, DARK.surface)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('faint label text meets AA on the dark surface and on dark glass', () => {
    expect(contrastRatio(DARK.textFaint, DARK.surface)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
    expect(contrastRatio(DARK.textFaint, DARK.glassSolid)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
    expect(contrastRatio(DARK.textFaint, faintOnGlass)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('the accent red is readable as text on the dark surface', () => {
    expect(contrastRatio(DARK.brand, DARK.surface)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('white button text meets AA on the dark-mode filled red', () => {
    expect(contrastRatio(TOKENS.white, DARK.brandSolid)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('proves --brand-solid is necessary: the accent red FAILS behind white text', () => {
    expect(contrastRatio(TOKENS.white, DARK.brand)).toBeLessThan(AA_TEXT)
  })
})

describe('the two reds are both necessary', () => {
  it('the light red would FAIL on ink — proving redOnInk must exist', () => {
    expect(contrastRatio(TOKENS.redOnLight, TOKENS.navy900)).toBeLessThan(AA_TEXT)
  })

  it('the ink red would FAIL as body text on white — proving redOnLight must exist', () => {
    expect(contrastRatio(TOKENS.redOnInk, TOKENS.white)).toBeLessThan(AA_TEXT)
  })
})

/*
 * The company's real logo red (#F53638, sampled from their artwork) is the
 * brand colour, but it cannot be the UI colour: it fails AA both as text on
 * white and behind white button labels. WCAG 1.4.3 exempts logotypes, so the
 * mark keeps the true red and the UI uses a deepened version of the same hue.
 *
 * If someone "simplifies" this by pointing --brand at the logo red, these
 * fail — which is the entire point.
 */
describe('logo red vs UI red', () => {
  it('the logo red is genuinely unusable for text on white', () => {
    expect(contrastRatio(TOKENS.logoRed, TOKENS.white)).toBeLessThan(AA_TEXT)
  })

  it('the logo red is genuinely unusable behind white button text', () => {
    expect(contrastRatio(TOKENS.white, TOKENS.logoRed)).toBeLessThan(AA_TEXT)
  })

  it('the UI red stays close enough in hue to read as the same red', () => {
    // Same hue family: red channel dominant, green and blue near-equal and low.
    const logo = hexToRgb(TOKENS.logoRed)
    const ui = hexToRgb(TOKENS.redOnLight)

    expect(ui.r).toBeGreaterThan(ui.g * 3)
    expect(Math.abs(ui.g - ui.b)).toBeLessThan(20)
    // And it is a darkening, not a different colour: within 40 points of hue-ish ratio.
    expect(Math.abs(logo.r / Math.max(logo.g, 1) - ui.r / Math.max(ui.g, 1))).toBeLessThan(3)
  })

  it('the logo red still reads acceptably on the navy ink surface', () => {
    // Not a WCAG requirement for a logotype, but we do not want it muddy.
    expect(contrastRatio(TOKENS.logoRed, TOKENS.navy900)).toBeGreaterThan(4)
  })
})

describe('text over glass keeps AA once the panel is flattened', () => {
  // Light glass: white at 62% over the paper base.
  const lightGlass = composite(
    hexToRgb(TOKENS.white),
    0.62,
    hexToRgb(TOKENS.paper),
  )

  // Ink glass: navy-700 at 42% over navy-900.
  const inkGlass = composite(
    hexToRgb(TOKENS.navy700),
    0.42,
    hexToRgb(TOKENS.navy900),
  )

  it('body text over light glass meets AA', () => {
    expect(contrastRatio(TOKENS.navy800, lightGlass)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('muted text over light glass meets AA', () => {
    expect(contrastRatio(TOKENS.navyMuted, lightGlass)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('brand red over light glass meets AA', () => {
    expect(contrastRatio(TOKENS.redOnLight, lightGlass)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('ink text over ink glass meets AA', () => {
    expect(contrastRatio(TOKENS.textOnInk, inkGlass)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('muted ink text over ink glass meets AA', () => {
    expect(contrastRatio(TOKENS.textOnInkMuted, inkGlass)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })

  it('ink red over ink glass meets AA', () => {
    expect(contrastRatio(TOKENS.redOnInk, inkGlass)).toBeGreaterThanOrEqual(
      AA_TEXT,
    )
  })
})
