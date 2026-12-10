import { expect, test } from '@playwright/test'

/**
 * The legal pages carry the company's own Impressum and Datenschutzerklärung,
 * copied from eco-grosshandel.de. Two things are worth guarding here.
 *
 * First, reachability: the live site publishes an Impressum that nothing links
 * to, which in Germany is the violation, not the missing page.
 *
 * Second, the privacy policy states that the site sets no cookies. That is a
 * claim about behaviour, so it is tested like one — next-intl wrote a
 * NEXT_LOCALE cookie by default until we turned it off, and a dependency bump
 * could quietly bring it back.
 */

const IMPRINTS = [
  { path: '/impressum', heading: 'Impressum' },
  { path: '/tr/kunye', heading: 'Künye' },
  { path: '/en/imprint', heading: 'Imprint' },
] as const

const PRIVACY = [
  { path: '/datenschutz', heading: 'Datenschutzerklärung' },
  { path: '/tr/gizlilik', heading: 'Gizlilik politikası' },
  { path: '/en/privacy', heading: 'Privacy policy' },
] as const

test.describe('imprint', () => {
  for (const { path, heading } of IMPRINTS) {
    test(`${path} carries the § 5 DDG details`, async ({ page }) => {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()

      const main = page.getByRole('main')
      await expect(main).toContainText('ECO GbR')
      await expect(main).toContainText('Maicostraße 9')
      await expect(main).toContainText('71083')
      await expect(main).toContainText('Herrenberg')
      await expect(main).toContainText('Temel Kucukkaya')
      await expect(main).toContainText('Erhan Citil')
      await expect(main).toContainText('info@eco-grosshandel.de')

      // Verbatim from the live Impressum, malformed digits and all.
      await expect(main).toContainText('DE 774221850121835')
    })
  }

  test('carries the liability, links and copyright clauses', async ({ page }) => {
    await page.goto('/impressum')
    const main = page.getByRole('main')

    for (const clause of ['Haftung für Inhalte', 'Haftung für Links', 'Urheberrecht']) {
      await expect(main.getByRole('heading', { name: clause })).toBeVisible()
    }
  })

  /*
   * The EU's ODR platform shut down in 2025, so a sentence pointing customers
   * at it would send them nowhere.
   */
  test('does not point at the discontinued EU ODR platform', async ({ page }) => {
    await page.goto('/impressum')
    await expect(page.getByRole('main')).not.toContainText(/OS-Plattform|ec\.europa\.eu\/consumers\/odr/i)
  })

  test('the phone links dial the numbers that are printed', async ({ page }) => {
    await page.goto('/impressum')

    for (const link of await page.getByRole('main').locator('a[href^="tel:"]').all()) {
      const href = (await link.getAttribute('href')) ?? ''
      const printed = ((await link.textContent()) ?? '').replace(/\D/g, '')
      const dialled = href.replace(/\D/g, '')

      // A German 0-prefixed number becomes 49 + the rest in its tel: form.
      const expected = printed.startsWith('0') ? `49${printed.slice(1)}` : printed
      expect(dialled).toBe(expected)
    }
  })
})

test.describe('privacy policy', () => {
  for (const { path, heading } of PRIVACY) {
    test(`${path} names the controller and the processing`, async ({ page }) => {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()

      const main = page.getByRole('main')
      await expect(main).toContainText('ECO GbR')
      await expect(main).toContainText('Maicostraße 9')
      // Every section renders as its own heading.
      await expect(main.getByRole('heading', { level: 2 })).toHaveCount(8)
    })
  }

  test('describes only processing this site actually does', async ({ page }) => {
    await page.goto('/datenschutz')
    const main = page.getByRole('main')

    // No newsletter and no shop here, so no clauses claiming otherwise.
    await expect(main).not.toContainText(/Newsletter/i)
    await expect(main).not.toContainText(/Vertragsabwicklung/i)
  })
})

test.describe('the no-cookie claim', () => {
  const PAGES = ['/', '/sortiment', '/kontakt', '/impressum', '/tr/kunye', '/en/imprint']

  test('no page sets a cookie', async ({ page, context }) => {
    for (const path of PAGES) {
      await page.goto(path)
      expect(await context.cookies(), `${path} set a cookie`).toEqual([])
    }
  })

  test('switching language does not set one either', async ({ page, context }) => {
    await page.goto('/sortiment')
    const switcher = page
      .getByRole('navigation', { name: /Sprache|Dil|Language/i })
      .filter({ has: page.getByRole('link', { name: /^EN/ }) })
      .locator('visible=true')
      .first()
    await switcher.getByRole('link', { name: /^EN/ }).click()
    await expect(page).toHaveURL(/\/en\/products$/)

    expect(await context.cookies()).toEqual([])
  })
})

test.describe('reachability', () => {
  /*
   * § 5 DDG requires the Impressum to be easy to find. The old site failed
   * this: the page existed but no link led to it.
   */
  test('every page links to the imprint and the privacy policy', async ({ page }) => {
    for (const path of ['/', '/sortiment', '/ueber-uns', '/service', '/kontakt']) {
      await page.goto(path)
      const footer = page.getByRole('contentinfo')
      await expect(footer.getByRole('link', { name: 'Impressum' })).toBeVisible()
      await expect(footer.getByRole('link', { name: /Datenschutz/ })).toBeVisible()
    }
  })

  test('the operator notice never reaches a visitor', async ({ page }) => {
    await page.goto('/impressum')
    await expect(page.getByText(/nur in der Entwicklung sichtbar/i)).toHaveCount(0)
  })
})
