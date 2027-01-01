// Check the rendered home page, including the poster art outside the theme switcher.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')
const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || 'chrome'})
const base = process.argv[2] || 'http://127.0.0.1:4798'
const finishes = ['clear-glass', 'glass', 'celadon-glaze', 'matte-stone']

function contrast(fg, bg) {
  function luminance(color) {
    assert.match(color, /^rgb\(/, color)
    return color.match(/\d+/g).reduce((sum, channel, i) => {
      const x = Number(channel) / 255
      return sum + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
    }, 0)
  }
  const [min, max] = [fg, bg].map(luminance).sort((a,b) => a-b)
  assert.ok((max + 0.05) / (min + 0.05) >= 4.5, fg + ' on ' + bg)
}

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
        windows:css('.lake-windows').display, fan:css('.poster-fan').display,
        sky:css('.lake-windows').getPropertyValue('--sky'),
        overflow:document.documentElement.scrollWidth > innerWidth,
      }
    })
    await page.goto(base)
    await site.locator('.lake-windows button').first().waitFor()
    assert.equal(await site.getAttribute('data-scene'), 'sparse-grove')
    assert.equal(await site.getAttribute('data-finish'), 'clear-glass')
    await page.keyboard.press('Tab')
    for (const selector of ['.studio-brand','.jyd-scene-trigger','.jyd-mode-toggle']) {
      const focus = page.locator(selector).first()
      await focus.focus()
      const outline = await focus.evaluate(el => getComputedStyle(el).outline)
      assert.ok(outline.includes('solid') && outline.includes((await styles()).accent), selector + ' ' + outline)
    }
    for (const label of ['苏州园林','马尔代夫','阿尔卑斯雪山','香奈儿精致风','太空','手绘','铅笔稿','素境','英伦老钱风','西湖']) {
      await choose('.jyd-theme-option:has-text("' + label + '")')
      const previous = await styles()
      assert.equal(previous.windows, 'none', label)
      assert.notEqual(previous.fan, 'none', label)
    }
    const other = await styles()
    await choose('.jyd-theme-option:has-text("青山湖")')
    const panels = page.locator('.lake-windows button')
    for (const [i, path] of ['components','motion','fonts'].entries()) {
      await panels.nth(i).focus()
      await page.keyboard.press('Enter')
      assert.equal(await panels.nth(i).getAttribute('aria-pressed'), 'true')
      assert.equal((await page.locator('.poster-controls a').getAttribute('href')).replace(/\/$/, ''), '/' + path)
    }
    await page.locator('.poster-controls [aria-label=下一张]').click()
    assert.equal(await panels.first().getAttribute('aria-pressed'), 'true')
    const skies = new Set()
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
        if (finish === 'clear-glass') {
          const button = page.locator('.studio-install').first()
          const [label, coat] = await button.evaluate(el => {
            const css = getComputedStyle(el)
            return [css.color, css.backgroundImage]
          })
          assert.equal(label, mode === 'light' ? 'rgb(255, 255, 255)' : 'rgb(16, 35, 31)')
          contrast(label, s.button)
          assert.equal((coat.match(/gradient\(/g) || []).length, 1)
          assert.match(coat, /^linear-gradient\(rgba?\(/, 'Only a top-to-bottom wash over the fill')
        }
        assert.equal(s.windows, 'grid')
        assert.equal(s.fan, 'none')
        assert.ok(s.sky)
        skies.add(s.sky)
        assert.equal(s.overflow, false)
        colors.add(s.button)
      }
      assert.equal(colors.size, finishes.length)
      console.log(width, mode, (await styles()).title, colors.size, 'finishes ok')
    }
    assert.equal(skies.size, 2)
    await page.reload()
    await site.locator('.studio-intro').waitFor()
    await page.locator('[data-scene=sparse-grove][data-mode=dark][data-finish=matte-stone]').waitFor()
    const restored = await styles()
    assert.equal(restored.title, restored.accent)
    assert.equal(restored.button, restored.action)
    for (const season of ['spring','summer','autumn','winter']) {
      await page.locator('.lake-seasons > a[href$="-' + season + '"]').click()
      await page.locator('.jyd-qingshan-seasons[data-reference-season="' + season + '"]').waitFor()
      assert.equal(await page.locator('.jyd-season-panel .jyd-album-tile').count(), 8)
      await page.goBack()
      await site.locator('.lake-windows').waitFor()
    }
    await page.goto(base + '/materials/')
    await page.locator('.jyd-material-stage[data-mode=dark][data-finish=matte-stone] button[aria-pressed=true]').waitFor()
    for (const finish of finishes) {
      const sample = '.jyd-material-stage[data-finish="' + finish + '"] .lake-sample button'
      const button = page.locator(sample)
      assert.ok(await button.evaluate(el => el.getAttribute('aria-label').includes(el.innerText)))
      await button.click()
      await page.locator(sample + '[aria-pressed=true]').waitFor()
      assert.equal(await site.getAttribute('data-finish'), finish)
      assert.equal(await page.locator('.lake-sample [aria-pressed=true]').count(), 1)
    }
    await page.goto(base + '/foundations/')
    await page.locator('.jyd-token-probe[data-finish=matte-stone]').waitFor({state:'attached'})
    await choose('.jyd-finishes [role=menuitemradio]:has([data-finish=glass])')
    await page.locator('.jyd-token-probe[data-finish=glass]').waitFor({state:'attached'})
    const palette = await page.locator('.jyd-themed-tokens').innerText()
    assert.ok(palette.includes('磨砂玻璃'))
    await page.goto(base + '/ai-elements/qingshan/')
    await page.locator('.qsc-sample[data-mode=dark][data-finish=glass]').waitFor()
    await page.getByRole('button', {name:'青瓷釉', exact:true}).click()
    await page.locator('.qsc-sample[data-finish=celadon-glaze]').waitFor()
    await page.locator('[aria-label=示例字体] button').last().click()
    await page.locator('[aria-controls=qsc-notice]').click()
    await page.locator('#qsc-notice').waitFor()
    assert.equal(await site.getAttribute('data-finish'), 'celadon-glaze')
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    console.log(width, 'scenes, keyboard, seasonal links, samples and persistence ok')
    await page.goto(base + '/foundations/')
    const probe = page.locator('.jyd-token-probe')
    for (const mode of ['dark','light']) {
      if (mode === 'light') await page.locator('.jyd-mode-toggle').click()
      await page.locator('.jyd-site[data-mode="' + mode + '"]').waitFor()
      for (const finish of finishes) {
        await choose('.jyd-finishes [role=menuitemradio]:has([data-finish="' + finish + '"])')
        await page.waitForFunction(([el, mode, finish]) => el.dataset.mode === mode && el.dataset.finish === finish,
          [await probe.elementHandle(), mode, finish])
        // Compare swatches with the styles applied by the actual component selectors.
        const pair = await probe.evaluate(el => {
          const button = document.createElement('button')
          button.dataset.slot = 'button'
          button.dataset.variant = 'default'
          el.appendChild(button)
          const result = [getComputedStyle(button).backgroundColor, getComputedStyle(button).color]
          button.remove()
          return result
        })
        await page.waitForFunction(expected => ['bg','fg'].every((v, i) =>
          getComputedStyle(document.querySelector('[data-token="--jyd-button-' + v + '"] .jyd-color-swatch')).backgroundColor === expected[i]), pair)
        // Glass finishes have an alpha channel. Measure the resolved pair on the theme canvas.
        const rendered = await probe.evaluate((el, [background, foreground]) => {
          const context = document.createElement('canvas').getContext('2d')
          function paint(color) {
            context.fillStyle = color
            context.fillRect(0, 0, 1, 1)
            const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
            if (a !== 255) throw Error('Expected an opaque theme canvas')
            return 'rgb(' + [r, g, b].join(',') + ')'
          }
          paint(getComputedStyle(el).getPropertyValue('--background').trim())
          return [paint(background), paint(foreground)]
        }, pair)
        contrast(...rendered)
      }
    }
    await page.goto(base + '/components/')
    const banner = page.locator('[data-slot=scenic-banner]')
    for (const mode of ['light','dark']) {
      if (mode === 'dark') await page.locator('.jyd-mode-toggle').click()
      await page.locator('.jyd-site[data-mode="' + mode + '"]').waitFor()
      const colors = await banner.evaluate(el => [
        getComputedStyle(el.querySelector('h2')).color,
        getComputedStyle(el.querySelector('header')).backgroundColor,
      ])
      contrast(...colors)
      const outline = page.getByRole('button', {name:'外框'})
      await outline.focus()
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Tab')
      assert.ok(await outline.evaluate(el => el.matches(':focus-visible') && getComputedStyle(el).outlineStyle === 'solid'))
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    console.log(width, 'material swatches and banner contrast ok')
    await page.close()
  }
} finally {
  await browser.close()
}
