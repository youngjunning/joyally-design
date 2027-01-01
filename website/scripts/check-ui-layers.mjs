// Run against a served static export or the deployed site. Requires Playwright and Chrome.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'

const { chromium } = createRequire(import.meta.url)('playwright')
const catalog = JSON.parse(readFileSync(new URL('../../assets/ui-layers.json', import.meta.url), 'utf8'))
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
const base = process.argv[2] || 'http://127.0.0.1:4798'
const errors = []
try {
  for (const width of [1440, 820, 320]) {
    const reduced = width === 320
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: reduced ? 'reduce' : 'no-preference',
      hasTouch: reduced,
    })
    page.on('pageerror', e => errors.push(e.message))
    page.setDefaultTimeout(10000)
    await page.goto(new URL('/ui-layers/', base).href)
    const studio = page.locator('.layer-studio')
    const demo = studio.locator('.layer-demo')
    const action = demo.getByRole('button')
    const favorite = demo.getByRole('button', { name: '收藏路线', exact: true })
    const tab = i => studio.getByRole('tab', { name: catalog.layers[i].label, exact: true })
    const checkLayout = async () => {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width))
      assert.ok(await studio.locator('button').evaluateAll(buttons =>
        buttons.every(b => b.scrollWidth <= b.clientWidth + 1)), 'button overflow at ' + width)
    }
    await studio.locator('[role=tablist][tabindex="0"]').waitFor()
    if (width === 820) {
      await page.locator('.jyd-mode-toggle').click()
      await page.locator('.jyd-site[data-mode=dark]').waitFor()
    }
    assert.equal(await studio.getByRole('tab').count(), 6)
    if (width === 1440) {
      await page.locator('.jyd-scene-trigger').click()
      await page.locator('.jyd-theme-option:has-text("手绘")').click()
      await page.locator('.jyd-site[data-scene=paper-notebook]').waitFor()
    }
    for (const [i, layer] of catalog.layers.entries()) {
      if (i === 0) {
        await page.locator('a[href="#framework"]').focus()
        await page.keyboard.press('Tab')
        assert.ok(await tab(0).evaluate(el => el === document.activeElement && getComputedStyle(el).outlineStyle === 'solid'))
      } else if (i === 1) {
        await tab(0).focus()
        if (width <= 1090) {
          const below = tab(width === 820 ? 3 : 2)
          await page.keyboard.press('ArrowDown')
          await page.waitForFunction(() => document.activeElement?.getAttribute('aria-selected') === 'true')
          assert.ok(await below.evaluate(el => el === document.activeElement))
          await page.keyboard.press('ArrowUp')
          await page.keyboard.press('ArrowRight')
        } else await page.keyboard.press('ArrowDown')
      } else if (reduced) await tab(i).tap()
      else await tab(i).click()
      await demo.getByText(layer.demo.title, { exact: true }).waitFor()
      assert.equal(await tab(i).getAttribute('aria-selected'), 'true')
      for (const text of [layer.input, layer.output, layer.check, layer.rule]) {
        assert.ok((await studio.locator('.layer-notes').innerText()).includes(text))
      }
      assert.equal((await studio.locator('.layer-notes a').getAttribute('href')).replace(/\/$/, ''), layer.href)
      switch (layer.id) {
        case 'base':
          await page.keyboard.press('Tab')
          await page.keyboard.press('Tab')
          assert.equal(await favorite.innerText(), '收藏路线')
          await page.keyboard.press('Space')
          assert.equal(await favorite.getAttribute('aria-pressed'), 'true')
          assert.equal(await favorite.innerText(), '收藏路线')
          assert.ok(await favorite.evaluate(button => getComputedStyle(button).color ===
            getComputedStyle(button.closest('main')).backgroundColor))
          await favorite.click()
          assert.equal(await favorite.getAttribute('aria-pressed'), 'false')
          break
        case 'ai':
          await action.click()
          await demo.getByText('山脊穿越 · 3 小时').waitFor()
          assert.match(await demo.innerText(), /湖畔漫步 · 45 分钟/)
          break
        case 'motion':
          await action.click()
          assert.equal(await action.getAttribute('aria-disabled'), 'true')
          assert.equal(await demo.locator('path[stroke-dasharray]').evaluate(el => getComputedStyle(el).animationName),
            reduced ? 'none' : 'trail-download')
          await demo.getByText('重试', { exact: true }).click()
          await demo.getByText(/地图已保存/).waitFor()
          await demo.getByText('重新演示').click()
          await action.click()
          await tab(0).click()
          await tab(i).click()
          await demo.getByText('保存离线地图').waitFor()
          break
        case 'sources':
          assert.doesNotMatch(await demo.innerText(), /45 分钟/)
          await action.click()
          assert.match(await demo.innerText(), /45 分钟/)
          await action.click()
          assert.doesNotMatch(await demo.innerText(), /45 分钟/)
          break
        case 'system': {
          const pair = demo.locator('.token-pair')
          const light = await pair.innerText()
          const mode = await page.locator('.jyd-site').getAttribute('data-mode')
          await action.click()
          assert.notEqual(await pair.innerText(), light)
          assert.equal(await page.locator('.jyd-site').getAttribute('data-mode'), mode)
          await action.click()
          assert.equal(await pair.innerText(), light)
          break
        }
        case 'page':
          await action.click()
          assert.match(await demo.innerText(), /7.8 公里 · 3 小时 · 进阶/)
          await action.click()
          assert.match(await demo.innerText(), /2.4 公里 · 45 分钟 · 轻松/)
      }
      await checkLayout()
    }
    const examples = page.locator('.layer-examples')
    await examples.getByText('确认发货').click()
    await examples.getByText('撤销发货').click()
    await examples.getByRole('tab', { name: 'AI 问答' }).click()
    await examples.getByText(/查看来源/).click()
    await examples.getByText(/240 单/).waitFor()
    await examples.getByRole('tab', { name: '产品首页' }).click()
    await examples.getByRole('radio', { name: '山脊穿越' }).click()
    await examples.getByText(/7.8 公里/).waitFor()
    await page.locator('a[href="#framework"]').click()
    assert.match(await page.locator('#framework').innerText(), /Next\.js App Router/)
    await checkLayout()
    await page.close()
    console.log(width + 'px passed six layer demos, three scenarios and the framework note')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
