import { test, type Page } from '@playwright/test'

/**
 * Visual capture pass. Not an assertion suite — it produces review
 * screenshots under `screenshots/`.
 *
 * Two things this got wrong before, both worth remembering:
 *
 * 1. `test.use({ reducedMotion })` does not reach the page here — verified via
 *    matchMedia. It has to be `page.emulateMedia()`, called before `goto`.
 *    Without it the reveal animations photograph mid-fade.
 *
 * 2. `fullPage: true` is unusable on this design. Chromium expands the
 *    viewport to the whole page height for a full-page capture, and
 *    `AuroraField` sizes its blur fields in viewport units (`70vmax`, `38vh`).
 *    On a 23,000px "viewport" the subtle white top-light becomes an 8,000px
 *    wash that swallows entire sections. Real viewports are fine; the capture
 *    was the thing that was broken. So: viewport-sized shots, scrolled.
 */

// Capturing ten screens of the home page comfortably exceeds the default
// 30s per-test budget.
test.describe.configure({ timeout: 150_000 })

const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
] as const

const PAGES = [
  { name: 'home', path: '/' },
  { name: 'sortiment', path: '/sortiment' },
  { name: 'category', path: '/sortiment/alu-schalen' },
  { name: 'product', path: '/sortiment/alu-schalen/aluschale-r13l-100stk' },
  { name: 'ueber-uns', path: '/ueber-uns' },
  { name: 'service', path: '/service' },
  { name: 'galerie', path: '/galerie' },
  { name: 'kontakt', path: '/kontakt' },
] as const

async function prepare(page: Page, width: number, height: number) {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width, height })
}

async function settle(page: Page) {
  // Not `networkidle`: a category page can hold ~30 images that Next optimises
  // on first request, and the network never goes quiet inside the timeout.
  await page.waitForLoadState('load')
  await page.evaluate(() => document.fonts.ready)
  // Bounded: a category page holds ~30 images and Next transcodes each one on
  // first request, which can take longer than the whole test budget. Wait a
  // reasonable amount, then shoot whatever has arrived rather than hanging.
  await page
    .evaluate(async () => {
      const pending = Array.from(document.images).filter((img) => !img.complete)
      await Promise.race([
        Promise.all(
          pending.map(
            (img) =>
              new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true })
                img.addEventListener('error', resolve, { once: true })
              }),
          ),
        ),
        new Promise((resolve) => setTimeout(resolve, 12_000)),
      ])
    })
    .catch(() => undefined)
  await page.waitForTimeout(350)
}

/** Walk down the page one screen at a time, capturing each. */
async function captureScreens(page: Page, dir: string, name: string, max: number) {
  const height = await page.evaluate(() => window.innerHeight)
  const total = await page.evaluate(() => document.body.scrollHeight)
  const screens = Math.min(Math.ceil(total / height), max)

  for (let index = 0; index < screens; index += 1) {
    await page.evaluate((y) => window.scrollTo(0, y), index * height)
    await page.waitForTimeout(260)
    await page.screenshot({
      path: `screenshots/${dir}/${name}-${String(index + 1).padStart(2, '0')}.png`,
    })
  }
}

test.describe('screenshots — light', () => {
  for (const viewport of VIEWPORTS) {
    for (const target of PAGES) {
      test(`${target.name} @ ${viewport.name}`, async ({ page }) => {
        await prepare(page, viewport.width, viewport.height)
        await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
        await page.goto(target.path)
        await settle(page)

        // Full walk-through of the home page; the fold is enough elsewhere.
        if (target.name === 'home') {
          await captureScreens(page, `light/${viewport.name}`, 'home', 10)
        } else {
          await page.screenshot({
            path: `screenshots/light/${viewport.name}/${target.name}.png`,
          })
        }
      })
    }
  }
})

test.describe('screenshots — dark', () => {
  for (const target of [PAGES[0], PAGES[1], PAGES[7]]) {
    test(`${target.name} @ desktop dark`, async ({ page }) => {
      await prepare(page, 1440, 900)
      await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
      await page.goto(target.path)
      await settle(page)

      if (target.name === 'home') {
        await captureScreens(page, 'dark/desktop', 'home', 6)
      } else {
        await page.screenshot({
          path: `screenshots/dark/desktop/${target.name}.png`,
        })
      }
    })
  }
})
