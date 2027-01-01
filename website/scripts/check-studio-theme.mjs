// Check the rendered home page, including the poster art outside the theme switcher.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')
const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || 'chrome'})
const base = process.argv[2] || 'http://127.0.0.1:4798'
const finishes = ['clear-glass', 'glass', 'celadon-glaze', 'matte-stone']

try {
  for (const width of [1512, 375]) {
    const page = await browser.newPage({viewport:{width, height:827}, reducedMotion:'reduce'})
    page.setDefaultTimeout(10000)
    const site = page.locator('.jyd-site')
    const trigger = page.locator('.jyd-scene-trigger')
    async function choose(selector) {
      await trigger.click()
      await page.locator(selector).click()
      await page.locator('.jyd-theme-menu').waitFor({state:'hidden'})
    }
    const styles = () => site.evaluate(root => {
      const css = selector => getComputedStyle(root.querySelector(selector))
      const probe = root.appendChild(document.createElement('span'))
      probe.style.color = 'var(--lake-focus)'
      probe.style.background = 'var(--lake-action)'
      const accent = getComputedStyle(probe).color
      const action = getComputedStyle(probe).backgroundColor
      probe.remove()
      return {
        accent, action, title:css('.studio-intro em').color, brand:css('.studio-brand svg').color,
        label:css('.studio-index').color, button:css('.studio-install').backgroundColor,
        art:css('[data-print="Motion"]').backgroundImage, orbit:css('.poster-orbit').display,
        overflow:document.documentElement.scrollWidth > innerWidth,
      }
    })
    await page.goto(base)
    await site.locator('.studio-intro').waitFor()
    assert.equal(await site.getAttribute('data-scene'), 'sparse-grove')
    assert.equal(await site.getAttribute('data-finish'), 'clear-glass')
    await page.keyboard.press('Tab')
    for (const selector of ['.studio-brand','.jyd-scene-trigger','.jyd-mode-toggle']) {
      const focus = page.locator(selector).first()
      await focus.focus()
      const outline = await focus.evaluate(el => getComputedStyle(el).outline)
      assert.ok(outline.includes('solid') && outline.includes((await styles()).accent), selector + ' ' + outline)
    }
    await choose('.jyd-theme-option:has-text("西湖")')
    const other = await styles()
    assert.equal(other.art, 'none')
    assert.notEqual(other.orbit, 'none')
    await choose('.jyd-theme-option:has-text("青山湖")')
    await page.evaluate(() => {
      const img = new Image()
      img.src = '/illustrations/qingshan-water-forest.svg'
      return img.decode()
    })
    for (const mode of ['light','dark']) {
      if (mode === 'dark') await page.locator('.jyd-mode-toggle').click()
      await page.locator('.jyd-site[data-mode="' + mode + '"]').waitFor()
      const colors = new Set()
      for (const finish of finishes) {
        await choose('.jyd-finishes [role=menuitemradio]:has([data-finish="' + finish + '"])')
        assert.equal(await site.getAttribute('data-finish'), finish)
        const s = await styles()
        assert.deepEqual([s.title, s.brand, s.label], [s.accent, s.accent, s.accent])
        assert.notEqual(s.title, other.title)
        assert.equal(s.button, s.action)
        assert.match(s.art, /qingshan-water-forest\.svg/)
        assert.equal(s.orbit, 'none')
        assert.equal(s.overflow, false)
        colors.add(s.button)
      }
      assert.equal(colors.size, finishes.length)
      console.log(width, mode, (await styles()).title, colors.size, 'finishes ok')
    }
    await page.reload()
    await site.locator('.studio-intro').waitFor()
    await page.locator('[data-scene=sparse-grove][data-mode=dark][data-finish=matte-stone]').waitFor()
    const restored = await styles()
    assert.equal(restored.title, restored.accent)
    assert.equal(restored.button, restored.action)
    await page.close()
  }
} finally {
  await browser.close()
}
