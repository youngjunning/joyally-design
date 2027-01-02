// Run against a served static export or the deployed site. Requires Playwright and Chrome.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'

const { chromium } = createRequire(import.meta.url)('playwright')
const catalog = JSON.parse(readFileSync(new URL('../../assets/ui-layers.json', import.meta.url), 'utf8'))
const choices = JSON.parse(readFileSync(new URL('../../assets/app-layer-decisions.json', import.meta.url), 'utf8'))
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
    assert.equal(await studio.getByRole('tab').count(), 11)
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
      assert.equal((await studio.locator('.layer-notes > a').getAttribute('href')).replace(/\/$/, ''), layer.href)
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
          await demo.getByLabel('并列比较').check()
          assert.equal(await demo.locator('.route-layout > div').count(), 2)
          await checkLayout()
          await action.click()
          assert.match(await demo.innerText(), /7.8 公里 · 3 小时 · 进阶/)
          await demo.getByLabel('并列比较').uncheck()
          assert.match(await demo.locator('.trail-title').innerText(), /山脊穿越/)
          await action.click()
          assert.match(await demo.innerText(), /2.4 公里 · 45 分钟 · 轻松/)
          break
        case 'patterns': {
          const input = demo.getByRole('textbox')
          const phrase = await demo.locator('code').innerText()
          const submit = demo.getByRole('button', { name: '确认变更' })
          assert.ok(await submit.isDisabled())
          await input.fill(phrase + ' ')
          assert.ok(await submit.isDisabled())
          await input.fill(phrase)
          assert.ok(await submit.isEnabled())
          await demo.getByText('取消', { exact: true }).click()
          assert.equal(await input.inputValue(), '')
          await input.fill(phrase)
          await submit.click()
          await demo.getByText('模拟变更完成').waitFor()
          await demo.getByText('重新演示').click()
          assert.ok(await submit.isDisabled())
          break
        }
        case 'feedback': {
          const field = demo.locator('.field-result')
          const top = () => field.evaluate(el => el.getBoundingClientRect().top + scrollY)
          const y = await top()
          await demo.getByRole('button', { name: '模拟失败' }).click()
          assert.match(await demo.getByRole('alert').innerText(), /写入失败/)
          assert.match(await field.innerText(), /路线名称/)
          assert.equal(await top(), y)
          await demo.getByText('重试', { exact: true }).click()
          await page.locator('[data-sonner-toast]').getByText(/模拟执行成功/).waitFor()
          assert.equal(await demo.getByRole('alert').innerText(), '')
          assert.match(await field.innerText(), /路线简称/)
          assert.equal(await top(), y)
          break
        }
        case 'visual': {
          await page.locator('[data-sonner-toast]').waitFor({ state: 'hidden' })
          const scene = demo.locator('.layer-landscape')
          await action.click()
          assert.equal(await scene.getAttribute('data-mist'), 'false')
          assert.match(await scene.innerText(), /正在打开湖畔路线/)
          if (reduced) assert.equal(await scene.locator('.lake-mist').evaluate(el => getComputedStyle(el).transitionDuration), '0s')
          await action.click()
          assert.equal(await scene.getAttribute('data-mist'), 'true')
          break
        }
        case 'acceptance': {
          const scene = demo.getByRole('combobox', { name: '场景' })
          const layerSelect = demo.getByRole('combobox', { name: '层级' })
          const mark = demo.getByRole('checkbox')
          const list = page.getByRole('listbox')
          const highlighted = name => list.locator('[data-highlighted]').filter({ hasText: name }).waitFor()
          async function openMenu(control, count) {
            await control.click()
            await list.waitFor()
            assert.equal(await list.getByRole('option').count(), count)
            assert.equal(await list.locator('[data-state=checked]').count(), 1)
            assert.ok(await list.evaluate(el => {
              const box = el.getBoundingClientRect()
              return box.x >= 0 && box.y >= 0 && box.right <= innerWidth && box.bottom <= innerHeight
            }))
          }
          async function select(control, name) {
            await control.click()
            await list.getByRole('option', { name, exact: true }).click()
            await list.waitFor({ state: 'hidden' })
          }
          await openMenu(scene, 13)
          await page.keyboard.press('Home')
          await page.keyboard.press('Escape')
          await list.waitFor({ state: 'hidden' })
          assert.match(await scene.innerText(), /经纬/)
          await openMenu(layerSelect, 11)
          await page.keyboard.press('Escape')
          await list.waitFor({ state: 'hidden' })
          assert.match(await layerSelect.innerText(), /业务交互模式层/)
          await layerSelect.press('Enter')
          await highlighted('业务交互模式层')
          await page.keyboard.press('ArrowDown')
          await highlighted('反馈与状态层')
          await page.keyboard.press('Enter')
          await list.waitFor({ state: 'hidden' })
          assert.match(await layerSelect.innerText(), /反馈与状态层/)
          await demo.getByText(choices.dispatch.feedback).waitFor()
          await mark.check()
          assert.match(await demo.innerText(), /1 \/ 11/)
          await scene.press('Enter')
          await highlighted('经纬')
          await page.keyboard.press('Home')
          await highlighted('订单发货')
          await page.keyboard.press('ArrowDown')
          await highlighted('AI 问答')
          await page.keyboard.press('Enter')
          await list.waitFor({ state: 'hidden' })
          assert.match(await scene.innerText(), /AI 问答/)
          assert.equal(await mark.isChecked(), false)
          assert.match(await demo.innerText(), /0 \/ 11/)
          await select(scene, '企业中后台 · 经纬')
          assert.ok(await mark.isChecked())
          await select(layerSelect, '业务交互模式层')
          assert.equal(await mark.isChecked(), false)
          await mark.check()
          assert.match(await demo.innerText(), /2 \/ 11/)
          await select(layerSelect, '设计验收层')
          await demo.getByText(choices.dispatch.acceptance).waitFor()
          break
        }
        case 'platform': {
          const save = demo.getByRole('button', { name: '收藏', exact: true })
          await save.click()
          for (const label of ['移动端', '桌面端', '扩展', 'Web']) {
            const button = demo.getByRole('button', { name: label, exact: true })
            await button.click()
            assert.equal(await button.getAttribute('aria-pressed'), 'true')
            assert.equal(await demo.locator('.platform-surface').getAttribute('data-platform'), label)
            assert.equal(await save.getAttribute('aria-pressed'), 'true')
            await checkLayout()
          }
          await save.click()
          assert.equal(await save.getAttribute('aria-pressed'), 'false')
          break
        }
        default: assert.fail('Untested layer ' + layer.id)

      }
      const notes = studio.locator('.layer-notes')
      await notes.locator('summary').press('Enter')
      assert.equal(await notes.locator('li:visible').count(), layer.options.length)
      await checkLayout()
      await notes.locator('summary').press('Enter')
      await notes.locator('select').selectOption({ label: '符合预期' })
      await checkLayout()
    }
    await tab(9).click()
    assert.match(await demo.innerText(), /2 \/ 11/)
    if (width <= 1090) {
      await tab(10).focus()
      await page.keyboard.press('ArrowDown')
      const firstInColumn = tab(10 % (width === 820 ? 3 : 2))
      assert.ok(await firstInColumn.evaluate(el => el === document.activeElement))
      await page.keyboard.press('ArrowUp')
      assert.ok(await tab(10).evaluate(el => el === document.activeElement))
    }
    const examples = page.locator('.layer-examples')
    assert.match(await studio.locator('.layer-notes small').innerText(), /11\/11/)
    for (const trigger of await examples.locator('summary:visible').all()) {
      await trigger.press('Enter')
      await checkLayout()
      await trigger.press('Enter')
    }
    await examples.getByLabel('模拟下次发货失败').check()
    await examples.getByText('确认发货').click()
    await examples.getByRole('alert').waitFor()
    await examples.getByText('重试发货').press('Enter')
    await examples.getByText('撤销发货').press('Enter')
    assert.ok(await examples.getByText('确认发货').evaluate(el => el === document.activeElement))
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
    await page.goto(new URL('/apps/dispatch/', base).href)
    await page.getByRole('button', { name: '设计说明', exact: true }).click()
    await page.getByRole('link', { name: '按十一层核对设计' }).click()
    await page.waitForURL(/ui-layers\/?#review-dispatch$/)
    await demo.getByText(choices.dispatch.patterns).waitFor()
    assert.match(await demo.getByRole('combobox', { name: '场景' }).innerText(), /经纬/)
    assert.equal(await demo.getByRole('link', { name: '打开案例' }).getAttribute('href'), '/apps/dispatch/')
    await demo.getByRole('combobox', { name: '层级' }).click()
    await page.getByRole('option', { name: '反馈与状态层' }).click()
    await page.goto(new URL('/ui-layers/#review-margin', base).href)
    await demo.getByText(choices.margin.feedback).waitFor()
    await page.reload()
    await demo.getByText(choices.margin.patterns).waitFor()
    await page.close()
    console.log(width + 'px passed eleven layer demos, three scenarios and the framework note')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
