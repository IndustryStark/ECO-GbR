import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

/**
 * Glass UI trades contrast for depth, which is exactly where accessibility
 * regressions hide. These run axe over every page in every locale.
 */
const ROUTES: Record<string, readonly string[]> = {
  de: [
    '/',
    '/sortiment',
    '/sortiment/alu-schalen',
    '/sortiment/alu-schalen/aluschale-r13l-100stk',
    '/ueber-uns',
    '/service',
    '/galerie',
    '/kontakt',
    '/impressum',
    '/datenschutz',
  ],
  tr: ['/tr', '/tr/urunler', '/tr/hakkimizda', '/tr/iletisim'],
  en: ['/en', '/en/products', '/en/about', '/en/contact'],
}

for (const [locale, paths] of Object.entries(ROUTES)) {
  test.describe(`accessibility — ${locale}`, () => {
    for (const path of paths) {
      test(`${path} has no detectable violations`, async ({ page }) => {
        await page.goto(path)

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze()

        expect(results.violations).toEqual([])
      })
    }
  })
}

test.describe('accessibility — dark mode', () => {
  test.use({ colorScheme: 'dark' })

  for (const path of ['/', '/sortiment', '/kontakt']) {
    test(`${path} has no violations in dark mode`, async ({ page }) => {
      await page.goto(path)

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  }
})

test.describe('content survives without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('every scroll-revealed section is still rendered and visible', async ({
    page,
  }) => {
    await page.goto('/')

    // The reveal animations hide content until an observer fires. That hiding
    // is gated behind a `data-js` flag set by an inline script, so with JS off
    // nothing should be invisible.
    await expect(page.locator('html')).not.toHaveAttribute('data-js', '1')

    for (const heading of [
      /Was rausgeht/i,
      /Für wen wir liefern/i,
      /Im Zweifel in einer Stunde/i,
    ]) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible()
    }

    const hiddenReveals = await page
      .locator('[data-reveal]')
      .evaluateAll((nodes) =>
        nodes.filter((node) => getComputedStyle(node).opacity === '0').length,
      )
    expect(hiddenReveals).toBe(0)
  })
})

test('every scroll-revealed section actually appears when you scroll', async ({
  page,
}) => {
  // The whole page starts with 34 elements at opacity 0, waiting on an
  // IntersectionObserver. If that ever stops firing, the site looks empty to
  // everyone who does not have reduced-motion enabled — and no other test in
  // this suite would catch it, because they all run reduced-motion or check
  // above-the-fold content.
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.waitForTimeout(400)

  const total = await page.locator('[data-reveal]').count()
  expect(total).toBeGreaterThan(0)

  const height = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < height; y += 300) {
    await page.mouse.wheel(0, 300)
    await page.waitForTimeout(50)
  }
  await page.waitForTimeout(1500)

  const stillHidden = await page
    .locator('[data-reveal]')
    .evaluateAll(
      (nodes) =>
        nodes.filter((node) => getComputedStyle(node).opacity === '0').length,
    )

  expect(stillHidden, `${stillHidden}/${total} sections never revealed`).toBe(0)
})

test.describe('accessibility — reduced motion', () => {
  test('no scroll-revealed content stays hidden when motion is suppressed', async ({
    page,
  }) => {
    // Emulated explicitly on the page: `test.use({ reducedMotion })` does not
    // reach the page in this setup, which made an earlier version of this test
    // pass without ever exercising the reduced-motion path.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')

    expect(
      await page.evaluate(
        () => matchMedia('(prefers-reduced-motion: reduce)').matches,
      ),
    ).toBe(true)

    // Reveal starts at opacity 0 for everyone else; if the motion fallback is
    // wrong, whole sections silently disappear for these users.
    const reveals = page.locator('[data-reveal]')
    expect(await reveals.count()).toBeGreaterThan(0)

    const hidden = await reveals.evaluateAll(
      (nodes) =>
        nodes.filter((node) => getComputedStyle(node).opacity === '0').length,
    )
    expect(hidden).toBe(0)

    for (const heading of [/Was rausgeht/i, /Für wen wir liefern/i]) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible()
    }
  })
})
