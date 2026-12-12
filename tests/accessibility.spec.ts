import AxeBuilder from '@axe-core/playwright'
import {expect, test, type APIRequestContext} from '@playwright/test'

// Every page in the sitemap, plus pages the sitemap leaves out.
async function pagesToTest(request: APIRequestContext) {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
  return [...new Set([...paths, '/styleguide', '/a-page-that-does-not-exist'])]
}

test('every page passes the accessibility checks', async ({page, request}) => {
  test.setTimeout(5 * 60_000)
  for (const path of await pagesToTest(request)) {
    await test.step(path, async () => {
      await page.goto(path)

      // WCAG 2.2 A and AA rules, via axe (the engine behind Lighthouse's accessibility score).
      const {violations} = await new AxeBuilder({page})
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .exclude('astro-dev-toolbar')
        .analyze()
      const summary = violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length}x) ${v.nodes[0]?.target}`)
      expect.soft(summary, `${path}: accessibility problems`).toEqual([])

      // One h1, and the page says its language.
      // (Counted in the page itself: Playwright's locators would also count the dev toolbar's.)
      expect.soft(await page.evaluate(() => document.querySelectorAll('h1').length), `${path}: one h1`).toBe(1)
      expect.soft(await page.locator('html').getAttribute('lang'), `${path}: html lang`).toBeTruthy()

      // Skip link: the first thing Tab reaches, visible when focused, and it jumps to the content.
      await page.keyboard.press('Tab')
      const skipLink = page.locator('a.skip-link')
      await expect.soft(skipLink, `${path}: skip link is the first thing Tab reaches`).toBeFocused()
      await expect.soft(skipLink, `${path}: skip link shows when focused`).toBeInViewport()
      await expect.soft(page.locator('#main'), `${path}: the skip link's target exists`).toHaveCount(1)
      await page.keyboard.press('Enter')
      await expect.soft(page, `${path}: skip link goes to the content`).toHaveURL(/#main$/)
    })
  }
})
