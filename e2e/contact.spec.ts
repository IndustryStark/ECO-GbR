import { expect, test } from '@playwright/test'

test.describe('contact form', () => {
  test('server-side validation reports per-field errors', async ({ page }) => {
    await page.goto('/kontakt')

    // The form sets noValidate, so submission reaches the server action and
    // the messages we control are what the customer actually sees.
    await page.getByRole('button', { name: /Anfrage senden/i }).click()

    await expect(page.getByText(/Bitte geben Sie Ihren Namen an/i)).toBeVisible()
    await expect(
      page.getByText(/Bitte geben Sie eine gültige E-Mail-Adresse an/i),
    ).toBeVisible()
  })

  test('rejects a malformed email', async ({ page }) => {
    await page.goto('/kontakt')

    await page.getByLabel(/^Name/).fill('Mehmet Yilmaz')
    await page.getByLabel(/^E-Mail/).fill('not-an-email')
    await page.getByLabel(/Ihre Nachricht/).fill('Bitte um Rückruf zu Pizzakartons.')
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: /Anfrage senden/i }).click()

    await expect(
      page.getByText(/Bitte geben Sie eine gültige E-Mail-Adresse an/i),
    ).toBeVisible()
  })

  test('a valid submission fails loudly and offers real fallbacks', async ({
    page,
  }) => {
    await page.goto('/kontakt')

    await page.getByLabel(/^Name/).fill('Mehmet Yilmaz')
    await page.getByLabel(/^E-Mail/).fill('mehmet@example.com')
    await page
      .getByLabel(/Ihre Nachricht/)
      .fill('Bitte um Rückruf wegen Pizzakartons 30 cm.')
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: /Anfrage senden/i }).click()

    // No mail provider is configured, and the whole point is that the form
    // says so rather than pretending the enquiry was sent.
    // Scoped with a filter because Next injects its own empty role="alert"
    // route announcer into every page.
    const alert = page
      .getByRole('alert')
      .filter({ hasText: /konnte nicht gesendet werden/i })
    await expect(alert).toBeVisible()

    // And the customer is never stranded: phone and WhatsApp are right there.
    await expect(alert.getByRole('link', { name: /07032 9545591/ })).toBeVisible()
    await expect(
      alert.locator('a[href^="https://wa.me/"]'),
    ).toBeVisible()
  })

  test('the header call button is reachable on every page and breakpoint', async ({
    page,
  }) => {
    // Regression guard: the call button used to be hidden below `sm`, which
    // left phone users on inner pages with no visible way to ring the company.
    // Desktop legitimately shows the number twice (utility strip + button), so
    // the assertion is "at least one is reachable", not an exact count.
    for (const path of ['/', '/sortiment/alu-schalen', '/ueber-uns']) {
      await page.goto(path)
      const visibleCallLinks = page
        .locator('header a[href="tel:+4970329545591"]')
        .locator('visible=true')
      expect(await visibleCallLinks.count()).toBeGreaterThanOrEqual(1)
      await expect(visibleCallLinks.first()).toBeVisible()
    }
  })
})
