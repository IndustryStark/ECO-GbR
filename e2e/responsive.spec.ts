import { expect, test } from '@playwright/test'

/**
 * The page body must never scroll horizontally. Wide content (the category
 * grid, the manifest board, the region diagram) has to stay inside its
 * container at every width, including the narrow phones people actually use.
 *
 * Structured as one navigation per page, then resize in place. The first
 * version did it the other way round — a test per width, each loading all
 * eight pages — which meant 64 page loads per project and tripped the 30s
 * timeout under parallel load.
 */
const WIDTHS = [320, 360, 375, 414, 768, 1024, 1280, 1440] as const

const PATHS = [
  '/',
  '/sortiment',
  '/sortiment/alu-schalen',
  '/sortiment/alu-schalen/aluschale-r13l-100stk',
  '/ueber-uns',
  '/service',
  '/galerie',
  '/kontakt',
] as const

test.describe.configure({ timeout: 90_000 })

for (const path of PATHS) {
  test(`no horizontal overflow: ${path}`, async ({ page }) => {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)

    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      // Let the layout settle after the resize before measuring.
      await page.waitForTimeout(80)

      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))

      expect(
        scrollWidth,
        `${path} overflows horizontally at ${width}px (${scrollWidth} > ${clientWidth})`,
      ).toBeLessThanOrEqual(clientWidth + 1)
    }
  })
}

test('header stays usable on narrow phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')

  // The header holds several tel: links (utility strip, header button, and
  // the closed mobile drawer) — assert that at least one is actually on screen.
  const header = page.locator('header')
  const visibleCall = header
    .locator('a[href="tel:+4970329545591"]')
    .locator('visible=true')
  expect(await visibleCall.count()).toBeGreaterThanOrEqual(1)
  await expect(visibleCall.first()).toBeVisible()
  await expect(page.getByRole('button', { name: /Menü öffnen/i })).toBeVisible()

  // Nothing in the header may extend past the viewport edge.
  const overflowing = await header.evaluate((node, viewportWidth) => {
    return Array.from(node.querySelectorAll('*')).filter((child) => {
      const rect = child.getBoundingClientRect()
      return rect.width > 0 && (rect.right > viewportWidth + 1 || rect.left < -1)
    }).length
  }, 320)

  expect(overflowing).toBe(0)
})
