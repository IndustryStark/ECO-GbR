import { expect, test } from '@playwright/test'

test.describe('routing and locales', () => {
  test('the root is German, not browser-detected', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'de')
    await expect(
      page.getByRole('heading', { level: 1, name: /Ein Lieferant/i }),
    ).toBeVisible()
  })

  test('serves localised pathnames per locale', async ({ page }) => {
    await page.goto('/sortiment')
    await expect(page.locator('html')).toHaveAttribute('lang', 'de')

    await page.goto('/tr/urunler')
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr')

    await page.goto('/en/products')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  })

  test('switching language stays on the same page', async ({ page }) => {
    await page.goto('/sortiment/kaese')

    // The switcher appears in the desktop utility strip and, below `lg`, in
    // the header itself — pick whichever is actually on screen.
    const switcher = page
      .getByRole('navigation', { name: /Sprache|Dil|Language/i })
      .filter({ has: page.getByRole('link', { name: /^EN/ }) })
      .locator('visible=true')
      .first()
    await switcher.getByRole('link', { name: /^EN/ }).click()

    await expect(page).toHaveURL(/\/en\/products\/kaese$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  })

  test('exposes hreflang alternates for all three locales', async ({ page }) => {
    await page.goto('/sortiment')

    for (const locale of ['de', 'tr', 'en']) {
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${locale}"]`),
      ).toHaveCount(1)
    }
  })

  test('unknown routes render the 404 page', async ({ page }) => {
    const response = await page.goto('/dieses-gibt-es-nicht')
    expect(response?.status()).toBe(404)
    await expect(page.getByText(/Fehler 404/i)).toBeVisible()
  })

  test('skip link is reachable by keyboard and targets main', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')

    const skip = page.getByRole('link', { name: /Zum Inhalt springen/i })
    await expect(skip).toBeFocused()
    await expect(skip).toHaveAttribute('href', '#main')
  })
})

test.describe('mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('opens, traps escape, and navigates', async ({ page }) => {
    await page.goto('/')

    const trigger = page.getByRole('button', { name: /Menü öffnen/i })
    await trigger.click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()

    await trigger.click()
    await page.getByRole('dialog').getByRole('link', { name: /Sortiment/i }).click()
    await expect(page).toHaveURL(/\/sortiment$/)
    await expect(page.getByRole('dialog')).toBeHidden()
  })
})
