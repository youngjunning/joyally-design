// Delay only the target request. Exercise the actual production build and its shared navigation.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { join } from 'node:path'
const { chromium } = createRequire(import.meta.url)('playwright')
const base = process.argv[2] || 'http://127.0.0.1:4798'
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })

async function hold(page, matches) {
  let release
  const gate = new Promise(resolve => { release = resolve })
  await page.route(matches, async route => {
    await gate
    await route.continue()
  })
  return release
}

async function open(page, href, ready) {
  const menu = page.locator('.studio-menu-button')
  if (await menu.isVisible()) await menu.click()
  if (ready) await ready
  await page.locator('#studio-nav a[href^="' + href + '"]').click({ noWaitAfter: true })
}

async function capture(page, name) {
  if (!process.env.LOADING_SHOTS) return
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(450)
  await page.screenshot({ path: join(process.env.LOADING_SHOTS, name + '.png') })
}

// Withhold even the route tree. The shared header must respond while the old page stays usable.
async function checkColdLink(page, mobile) {
  const release = await hold(page, '**/themes/**')
  const rail = page.getByRole('progressbar', {name:'正在打开主题画册'})
  try {
    await page.goto(base + '/')
    await page.locator('.lake-windows').waitFor()
    if (mobile) {
      const find = page.locator('.studio-find')
      const search = page.locator('.studio-search input')
      await find.click()
      await search.fill('主题画册')
      await search.press('Enter')
      await search.waitFor({state:'hidden'})
      await rail.waitFor()
      await find.click()
      await search.fill('组件库')
      assert.ok(await page.locator('.studio-search a[href^="/themes"]').isHidden())
      // Chrome clears a populated search field on the first Escape.
      await search.press('Escape')
      if (await search.isVisible()) await search.press('Escape')
      await search.waitFor({state:'hidden'})
    } else {
      await open(page, '/themes')
    }
    await rail.waitFor()
    assert.ok(await page.locator('.lake-windows').isVisible())
    assert.equal(await page.locator('.site-route-loading').count(), 0)
    assert.equal(await rail.evaluate(el => el.getAnimations().length > 0), !mobile)
    if (mobile) {
      const direct = page.getByRole('link', {name:'直接打开主题画册'})
      await direct.waitFor()
      await capture(page, 'cold')
      const navigation = page.waitForRequest(r => r.isNavigationRequest() && r.url().startsWith(base + '/themes'))
      await direct.click({noWaitAfter:true})
      await navigation
    } else {
      await open(page, '/apps')
      await page.waitForURL(base + '/apps/')
      await page.locator('.studio-work').first().waitFor()
    }
  } finally {
    release()
  }
  if (mobile) await page.locator('.studio-theme-page').waitFor()
  await rail.waitFor({state:'hidden'})
  // A direct link to /themes is served as-is on Vercel and redirected to /themes/ locally.
  assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), mobile ? '/themes' : '/apps')
}

async function checkRoute(page, mobile) {
  const release = await hold(page, /\/themes\/[^?]*(?:__PAGE__|index\.txt|_full)/)
  const releaseApps = mobile ? await hold(page, base + '/apps/**') : null
  const main = page.locator('main.site-route-loading')
  try {
    // Let prefetch resolve the page shell before holding just the content.
    const shell = page.waitForResponse(/\/themes\/__next\._tree\.txt/).then(response => response.finished())
    await page.goto(base + '/')
    await page.locator('.lake-windows').waitFor()
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
    assert.ok(await page.evaluate(() => scrollY > innerHeight))
    await open(page, '/themes', shell)
    await main.waitFor()
    assert.equal(await page.locator('.studio-link-rail').count(), 0)
    assert.equal(await main.getByRole('status').innerText(), '正在打开主题画册')
    assert.equal(await main.locator('button').count(), 0)
    assert.ok(await page.locator('.studio-foot').isHidden())
    assert.ok(await main.locator('.wait-label').evaluate(el => {
      const label = el.getBoundingClientRect()
      return label.top >= document.querySelector('.studio-top').getBoundingClientRect().bottom && label.bottom <= innerHeight
    }))
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await main.locator('.wait-lake').waitFor()
    const skiff = main.locator('.wait-skiff')
    assert.equal(await skiff.evaluate(e => getComputedStyle(e).animationName), mobile ? 'none' : 'wait-drift')
    await capture(page, mobile ? 'phone' : 'day')
    await page.locator('.jyd-mode-toggle').click()
    await page.locator('.jyd-site[data-mode=dark]').waitFor()
    await capture(page, mobile ? 'phone-night' : 'night')
    if (mobile) {
      await page.emulateMedia({ forcedColors:'active', reducedMotion:'reduce' })
      await main.locator('.wait-bloom').waitFor()
      await page.emulateMedia({ forcedColors:'none', reducedMotion:'reduce' })
      await main.locator('.wait-lake').waitFor()
      await page.locator('.jyd-scene-trigger').click()
      await page.locator('.jyd-theme-option:has-text("西湖")').click()
      await main.locator('.wait-bloom').waitFor()
      await open(page, '/apps')
      await main.getByText('正在打开应用广场').waitFor()
      assert.ok(await page.locator('.studio-link-rail').isHidden())
      const direct = main.getByRole('link', {name:'直接打开应用广场'})
      await direct.waitFor()
      assert.equal(await direct.getAttribute('href'), '/apps')
      assert.equal(await main.locator('button').count(), 0)
      releaseApps()
      await page.waitForURL(base + '/apps/')
      await page.locator('.studio-work').first().waitFor()
    } else {
      const reload = main.getByRole('button', {name:'重新加载'})
      await reload.waitFor()
      assert.ok(await reload.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
      await reload.focus()
      await page.keyboard.press('Enter')
    }
  } finally {
    releaseApps?.()
    release()
  }
  await main.waitFor({state:'hidden'})
  if (!mobile) await page.locator('.studio-theme-page').waitFor()
  assert.equal(new URL(page.url()).pathname, mobile ? '/apps/' : '/themes/')
  await page.locator('.studio-foot').waitFor()
}

async function checkPreview(page, mobile) {
  await page.goto(base + '/motion/#route-loading')
  const preview = page.locator('#route-preview')
  await preview.waitFor()
  assert.equal(await preview.getByRole('status').count(), 0)
  if (mobile) {
    await page.locator('.route-static-note').waitFor()
    assert.equal(await preview.evaluate(e => e.getAnimations({subtree:true}).length), 0)
  } else {
    const toggle = page.locator('[aria-controls=route-preview]')
    for (const state of ['paused','running']) {
      await toggle.click()
      assert.equal(await preview.locator('.wait-skiff').evaluate(e => getComputedStyle(e).animationPlayState), state)
    }
    await capture(page, 'lab')
  }
  await page.goto(base + '/components/')
  const banner = page.locator('[data-slot=scenic-banner]')
  await banner.getByRole('heading', {name:'青山湖手记'}).waitFor()
  assert.equal(await page.locator('.jyd-library-catalog, .jyd-ai-card, a[href="/ai-elements/"]').count(), 0)
  if (!mobile) {
    const compact = page.getByRole('button', {name:'窄屏'})
    await compact.focus()
    await page.keyboard.press('Space')
    await page.locator('button[aria-pressed=true]').filter({hasText:'窄屏'}).waitFor()
    assert.ok((await banner.boundingBox()).width <= 375)
    await page.getByRole('button', {name:'自适应'}).click()
    assert.ok((await banner.boundingBox()).width > 680)
  }
  await page.getByRole('button', {name:'外框'}).click()
  await banner.locator('[data-bordered=false]').waitFor()
  const code = page.locator('main pre')
  assert.match(await code.innerText(), /bordered=\{false\}/)
  for (const [name, match] of [['TSX', /export function ScenicBanner/], ['CSS', /@container scenic/]]) {
    await page.getByRole('button', {name, exact:true}).click()
    assert.match(await code.innerText(), match)
  }
  assert.equal(await page.locator('.site-route-loading').count(), 0)
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await page.goto(base + '/ai-elements/')
  await page.waitForURL('**/components/#resources')
  assert.equal(await page.locator('#resources a[href*="ui.shadcn.com"]').count(), 2)
}

try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile ? {width:375,height:812} : {width:1360,height:900},
      reducedMotion: mobile ? 'reduce' : 'no-preference',
    })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.setDefaultTimeout(30000)
    page.setDefaultNavigationTimeout(45000)
    await checkColdLink(page, mobile)
    console.log(page.viewportSize().width, 'cold navigation ok')
    await page.unrouteAll({behavior:'wait'})
    await checkRoute(page, mobile)
    console.log(page.viewportSize().width, 'route, layout, theme,', mobile ? 'interruption ok' : 'slow recovery ok')
    await checkPreview(page, mobile)
    assert.deepEqual(errors, [])
    console.log(page.viewportSize().width, 'motion and scenic banner ok')
    await page.close()
  }
} finally {
  await browser.close()
}
