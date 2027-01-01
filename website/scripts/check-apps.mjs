// Run against the static export or an explicit deployment. All demo data stays in new browser contexts.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { applicationTask } from '../../scripts/application-task.mjs'
const { chromium } = createRequire(import.meta.url)('playwright')
const groups = JSON.parse(await readFile(new URL('../../assets/applications.json', import.meta.url)))
const base = process.argv[2] || 'http://127.0.0.1:4798'
const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || 'chrome'})
const errors = []
const viewports = [{width:1360,height:900},{width:375,height:812}]
try {
  for (const viewport of viewports) {
    const page = await browser.newPage({viewport, reducedMotion: viewport.width < 600 ? 'reduce' : 'no-preference'})
    page.setDefaultTimeout(8000)
    page.on('pageerror', error => errors.push(page.url() + ' ' + error.message))
    page.on('response', r => {
      if (r.status() >= 400 && ['document','image','script','stylesheet'].includes(r.request().resourceType())) {
        errors.push(r.status() + ' ' + r.url())
      }
    })
    const button = name => page.getByRole('button', {name, exact:typeof name === 'string'})
    const click = name => button(name).click()
    const download = async name => {
      const [file] = await Promise.all([page.waitForEvent('download'), click(name)])
      const data = await readFile(await file.path())
      assert.ok(data.length)
      return data
    }
    const visit = async path => {
      await page.goto(new URL(path, base).href, {waitUntil:'load',timeout:30000})
      await page.locator('main').first().waitFor()
      await page.waitForFunction(() => !!document.querySelector('main#main, .sample-surface'))
      assert.ok(await page.evaluate(()=> document.documentElement.scrollWidth <= innerWidth + 1), path + ' overflow')
    }
    const flows = {
      async ridge() {
        await click('湖畔晨雾线')
        await click('查看路线')
        await click('收藏路线')
        await page.reload()
        await click('收藏 1')
        await click('湖畔晨雾线')
        await click('移出收藏')
        await button('收藏 0').waitFor()
      },
      async minute() {
        await click('5 分')
        await click('开始专注')
        await page.getByRole('timer').filter({hasText:/04:5/}).waitFor()
        await click('暂停')
        await click('继续')
        await click('结束并记录')
        await page.getByText('最近 1 次').waitFor()
      },
      async press() {
        await click('花期')
        await click('粉与黄')
        const svg = (await download('下载海报')).toString()
        assert.match(svg, /花期海报/)
        assert.match(svg, /#e10063/)
      },
      async atoll() {
        await click('下一间')
        await click('查看费用')
        await page.locator('input[type=date]').fill('2099-05-12')
        await page.locator('dialog select').selectOption('2')
        await click('生成行程单')
        const plan = (await download('下载行程单')).toString()
        assert.match(plan, /椰林小院[\s\S]*2099-05-12[\s\S]*1,960/)
      },
      async luma() {
        await click('银盐')
        await click('对照原图')
        await click('返回调整')
        assert.equal((await download('导出')).readUInt16BE(), 0xffd8)
      },
      async folio() {
        await click('新建手稿')
        await page.getByLabel('手稿标题').fill('旅行记录')
        await page.getByLabel('手稿正文').fill('晨光里的湖水')
        await page.reload()
        await page.getByLabel('搜索手稿').fill('旅行')
        await click(/旅行记录/)
        assert.match((await download('导出 Markdown')).toString(), /晨光里的湖水/)
      },
      async pigment() {
        await click('拾取 #FCACCA')
        await click('收集颜色')
        assert.match((await download('CSS')).toString(), /#FCACCA/)
      },
      async margin() {
        await click('摘录第2段')
        await page.getByLabel('第2段批注').fill('回看段落')
        assert.match((await download('导出摘录')).toString(), /回看段落/)
        await click('删除第2段摘录')
        assert.equal(await page.getByLabel('第2段批注').count(), 0)
      },
      async dispatch() {
        const first = page.getByLabel('选择 1018')
        await first.check()
        await page.getByLabel('选择 1017').check()
        await click(/批量发货/)
        await click('确认发货')
        assert.ok(await first.isDisabled())
        const query = page.getByLabel('搜索订单')
        await query.fill('JW-1018')
        assert.equal(await page.locator('tbody tr').count(), 1)
        assert.match(await page.locator('tbody tr').innerText(), /已发货/)
        await click('撤销上次发货')
        assert.ok(await first.isEnabled())
        assert.match(await page.locator('tbody tr').innerText(), /待发货/)
        await query.fill('不存在的订单')
        await click('清空筛选')
        await first.waitFor()
      },
      async screen() {
        await click('A01 可用')
        await click('锁定座位')
        await click('A01 已锁')
        await click('释放座位')
        await button('A01 可用').waitFor()
      },
    }
    for (const group of groups) {
      for(const work of group.works) {
        try {
          await visit('/apps/' + work.slug + '/')
          await click('设计说明')
          assert.equal(await page.getByRole('link', { name: '按十一层核对设计' }).getAttribute('href'),
            '/ui-layers/#review-' + work.slug)
          assert.equal(await page.locator('.demo-notes blockquote').textContent(), applicationTask(group, work))
          await page.keyboard.press('Escape')
          await flows[work.slug]()
          console.log(viewport.width, work.slug, 'ok')
        } catch (error) {
          errors.push(viewport.width + ' ' + work.slug + ' ' + error.message.slice(0, 320))
        }
      }
    }
    await visit('/apps/')
    assert.equal(await page.locator('.studio-work').count(),10)
    for (const group of groups) {
      await page.locator('.studio-filters button').filter({hasText:group.label}).click()
      assert.deepEqual(await page.locator('.studio-work').evaluateAll(links=>links.map(a=>a.pathname)),
        group.works.map(work=>'/apps/'+work.slug+'/'))
    }
    await visit('/guide/')
    await page.getByLabel('应用类型').selectOption('enterprise')
    await page.getByLabel('工作方式').selectOption('review')
    const enterprise = groups.find(g=>g.id==='enterprise')
    assert.equal(await page.locator('.studio-task p').textContent(),applicationTask(enterprise, enterprise.works[0], 'review'))
    await visit('/materials/')
    const links = await page.locator('.jyd-material-theme-link').evaluateAll(anchors =>
      [...new Set(anchors.map(a => a.pathname + a.hash))])
    assert.equal(links.length, 11)
    await visit('/themes/#jyd-album')
    for (const link of links) {
      assert.ok(link.startsWith('/themes/#scene-'), link)
      assert.equal(await page.locator(link.slice(link.indexOf('#'))).count(), 1)
    }
    await page.locator('.jyd-season-tabs').waitFor()
    const tabs = page.locator('.jyd-season-tabs button')
    assert.equal(await tabs.count(), 4)
    assert.equal(await page.locator('#scene-sparse-grove .jyd-scene-image-cell img').count(), 4)
    assert.match(await page.locator('.season-progress').innerText(), /32 \/ 32 张实拍/)
    const photos = new Set()
    for (let index = 0; index < 4; index++) {
      await tabs.nth(index).click()
      const tiles = page.locator('.jyd-season-panel .jyd-album-tile')
      assert.equal(await tiles.count(), 8)
      const sources = await tiles.locator('img').evaluateAll(images => Promise.all(images.map(async img => {
        await img.decode()
        return img.currentSrc
      })))
      sources.forEach(src => photos.add(src))
      if (index === 2) {
        await tiles.first().click()
        const credit = page.locator('.jyd-lightbox .yarl__slide_current .jyd-lightbox-credit')
        assert.match(await credit.innerText(), /观察记录.*CC BY-NC 4\.0/)
        assert.equal(await credit.locator('[rel~=license]').getAttribute('href'), 'https://creativecommons.org/licenses/by-nc/4.0/')
        await page.keyboard.press('Escape')
        await credit.waitFor({state:'hidden'})
      }
    }
    assert.equal(photos.size, 32)
    console.log(viewport.width, 'filters, prompts and album ok')
    await page.close()
  }
} finally {
  await browser.close()
  if(errors.length) {console.error(errors.join('\n')); process.exitCode = 1}
}
