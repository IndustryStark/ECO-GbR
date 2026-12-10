import { expect, test } from '@playwright/test'
import { categories, products, productsInCategory } from '../content/catalog'

/**
 * These read the real catalogue rather than hard-coding article slugs. The
 * first version named specific sample products and broke the moment the full
 * range was imported — the test should follow the data, not duplicate it.
 */
const firstCategory = categories[0]
const firstProduct = firstCategory ? productsInCategory(firstCategory.slug)[0] : undefined

test.describe('catalogue', () => {
  test('browses overview → category → product', async ({ page }) => {
    expect(firstCategory, 'catalogue has at least one category').toBeDefined()
    expect(firstProduct, 'first category has at least one article').toBeDefined()
    if (!firstCategory || !firstProduct) return

    await page.goto('/sortiment')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Sortiment' }),
    ).toBeVisible()

    await page.goto(`/sortiment/${firstCategory.slug}`)
    await expect(
      page.getByRole('heading', { level: 1, name: firstCategory.name.de }),
    ).toBeVisible()

    await page.goto(`/sortiment/${firstCategory.slug}/${firstProduct.slug}`)
    await expect(
      page.getByRole('heading', { level: 1, name: firstProduct.name }),
    ).toBeVisible()
  })

  test('lists every category on the overview', async ({ page }) => {
    await page.goto('/sortiment')

    for (const category of categories) {
      await expect(
        page.locator(`a[href="/sortiment/${category.slug}"]`).first(),
        `${category.code} ${category.name.de} is linked`,
      ).toBeVisible()
    }
  })

  test('deliberately publishes no prices', async ({ page }) => {
    await page.goto('/sortiment/getraenke')
    const body = await page.locator('body').innerText()
    // A wholesale catalogue that leaks prices to competitors would be a bug.
    expect(body).not.toMatch(/\d+[,.]\d{2}\s*€/)
    expect(body).not.toMatch(/€\s*\d+[,.]\d{2}/)
  })

  test('excludes deposit lines and internal notes from the catalogue', async () => {
    // These filenames exist in public/products/ but must never become articles:
    // Pfand credit lines, delivery charges, and notes containing selling prices.
    const slugs = products.map((p) => p.slug)
    for (const forbidden of [
      'pfand-dose-flasche',
      'pfandkiste-gross',
      'fahrkosten',
    ]) {
      expect(slugs, `${forbidden} must not be a public article`).not.toContain(
        forbidden,
      )
    }
    expect(slugs.some((s) => s.includes('gutschrift'))).toBe(false)
    expect(slugs.some((s) => s.includes('bitte-pruefen'))).toBe(false)
    expect(slugs.some((s) => /vk-\d+-\d+-eur/.test(s))).toBe(false)
  })

  test('a product reached through the wrong category 404s', async ({ page }) => {
    const other = categories.find((c) => c.slug !== firstProduct?.categorySlug)
    expect(other).toBeDefined()
    if (!other || !firstProduct) return

    const response = await page.goto(
      `/sortiment/${other.slug}/${firstProduct.slug}`,
    )
    expect(response?.status()).toBe(404)
  })

  test('every category page renders its article count', async ({ page }) => {
    const sample = categories.slice(0, 4)
    for (const category of sample) {
      await page.goto(`/sortiment/${category.slug}`)
      await expect(
        page.getByRole('heading', { level: 1, name: category.name.de }),
      ).toBeVisible()
      await expect(
        page.locator('main').getByText(String(category.itemCount)).first(),
      ).toBeVisible()
    }
  })
})
