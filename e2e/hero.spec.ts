import { expect, test } from '@playwright/test'

/**
 * The hero plays a three-beat entrance: the product groups, then the headline,
 * then the rail. That is a nice effect and a dangerous one — the h1 is the
 * page's most important element, so most of what follows checks that the
 * animation never becomes the reason someone cannot read it.
 */

test.describe('the hero renders without JavaScript', () => {
  test('the headline is in the server HTML', async ({ request }) => {
    const html = await (await request.get('/')).text()

    expect(html).toContain('Ein Lieferant')
    // The rail's categories are server-rendered too, not fetched later.
    expect(html).toContain('Alu-Schalen')
    expect(html).toContain('Getränke')
  })

  test.describe('with scripting disabled', () => {
    test.use({ javaScriptEnabled: false })

    test('the whole hero is visible, not stuck at stage one', async ({ page }) => {
      await page.goto('/')

      const heading = page.getByRole('heading', { level: 1, name: /Ein Lieferant/ })
      await expect(heading).toBeVisible()

      // The hiding rules are gated on data-js, which never gets set here.
      const opacity = await page
        .locator('[data-hero="text"]')
        .evaluate((node) => getComputedStyle(node).opacity)
      expect(opacity).toBe('1')

      await expect(page.locator('[data-hero="rail"]')).toBeVisible()
    })
  })
})

test.describe('the entrance sequence', () => {
  test('hides the text at the first beat and shows it by the last', async ({ page }) => {
    await page.goto('/')
    const text = page.locator('[data-hero="text"]')
    const stage = page.locator('[data-hero-stage]')

    // Drive the stages by hand rather than racing the timers.
    await stage.evaluate((node) => node.setAttribute('data-hero-stage', '1'))
    await expect
      .poll(() => text.evaluate((node) => getComputedStyle(node).opacity))
      .toBe('0')

    await stage.evaluate((node) => node.setAttribute('data-hero-stage', '3'))
    await expect
      .poll(() => text.evaluate((node) => getComputedStyle(node).opacity))
      .toBe('1')
  })

  test('reaches the final beat on its own', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('[data-hero-stage="3"]')).toBeAttached({ timeout: 5000 })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('skips straight to the end under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')

    const opacity = await page
      .locator('[data-hero="text"]')
      .evaluate((node) => getComputedStyle(node).opacity)
    expect(opacity).toBe('1')
  })
})

test.describe('the rail', () => {
  test('drifts continuously, and the pause button stops it', async ({ page }) => {
    await page.goto('/')
    const track = page.locator('.hero-rail-track')

    const offset = () =>
      track.evaluate(
        (node) => new DOMMatrixReadOnly(getComputedStyle(node).transform).m41,
      )

    const before = await offset()
    await page.waitForTimeout(1200)
    const after = await offset()
    expect(after, 'the rail should have moved left').toBeLessThan(before)

    // Click the pause control from outside the rail so hover does not confound it.
    await page.getByRole('button', { name: /anhalten|durdur|Pause/i }).click()
    await page.mouse.move(10, 10)
    await page.waitForTimeout(300)

    const paused = await offset()
    await page.waitForTimeout(900)
    expect(await offset()).toBeCloseTo(paused, 0)
  })

  test('does not move at all under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const track = page.locator('.hero-rail-track')

    const offset = () =>
      track.evaluate(
        (node) => new DOMMatrixReadOnly(getComputedStyle(node).transform).m41,
      )

    const before = await offset()
    await page.waitForTimeout(1000)
    expect(await offset()).toBe(before)
  })

  /*
   * The loop needs the cards twice over. Screen reader and keyboard users must
   * still meet each category once.
   */
  test('announces each category once, not twice', async ({ page }) => {
    await page.goto('/')
    const rail = page.getByRole('region', {
      name: /Warengruppen|ürün grupları|product groups/i,
    })

    await expect(rail.getByRole('link', { name: /Alu-Schalen/ })).toHaveCount(1)
    await expect(rail.getByRole('link', { name: /Tiefkühlware/ })).toHaveCount(1)
  })

  test('the duplicated pass cannot take focus', async ({ page }) => {
    await page.goto('/')

    const landed = await page.evaluate(() => {
      const clone = document.querySelector('.hero-rail-track > [aria-hidden="true"]')
      const link = clone?.querySelector('a')
      if (!link) return null
      link.focus()
      return document.activeElement === link
    })

    expect(landed).toBe(false)
  })
})

test('every tile in the mosaic links to its category', async ({ page }) => {
  await page.goto('/')

  for (const [name, slug] of [
    ['Alu-Schalen', 'alu-schalen'],
    ['Getränke', 'getraenke'],
    ['Käse', 'kaese'],
  ] as const) {
    const tile = page.locator('[data-hero="tile"]').getByRole('link', { name: new RegExp(name) })
    await expect(tile).toHaveAttribute('href', `/sortiment/${slug}`)
  }
})
