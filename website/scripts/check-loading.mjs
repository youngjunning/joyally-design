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

async function open(page, href) {
  const menu = page.locator('.studio-menu-button')
  if (await menu.isVisible()) await menu.click()
  await page.locator('#studio-nav a[href^="' + href + '"]').click({ noWaitAfter: true })
}

async function capture(page, name) {
  if (!process.env.LOADING_SHOTS) return
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(450)
  await page.screenshot({ path: join(process.env.LOADING_SHOTS, name + '.png') })
}

async function checkRoute(page, mobile) {
  const release = await hold(page, /\/themes\/[^?]*(?:__PAGE__|index\.txt|_full)/)
  const main = page.locator('main.site-route-loading')
  try {
    await page.goto(base + '/')
    await page.locator('.lake-windows').waitFor()
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
    assert.ok(await page.evaluate(() => scrollY > innerHeight))
    await open(page, '/themes')
    await main.waitFor()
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
      await page.locator('.studio-work').first().waitFor()
    } else {
      const reload = main.getByRole('button', {name:'重新加载'})
      await reload.waitFor()
      assert.ok(await reload.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
      await reload.focus()
      await page.keyboard.press('Enter')
    }
  } finally {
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
  const launch = page.locator(mobile ? '.jyd-catalog-items a[href="#preview-button"]' : '#jyd-previews button[aria-expanded]')
  await launch.scrollIntoViewIfNeeded()
  const release = await hold(page, /\/_next\/static\/chunks\/.*\.js(\?|$)/)
  const loading = page.locator('.jyd-previews-loading')
  try {
    await launch.click()
    await loading.waitFor()
    if (mobile) await launch.getByText('加载中').waitFor()
    assert.ok(await page.locator('.jyd-library-catalog').isVisible())
    assert.equal(await page.locator('.site-route-loading').count(), 0)
    assert.equal(await loading.locator('[data-slot=skeleton]').count(), 6)
    if (mobile) assert.equal(await loading.evaluate(e => e.getAnimations({subtree:true}).length), 0)
    if (!mobile) await loading.scrollIntoViewIfNeeded()
    await capture(page, mobile ? 'phone-inline' : 'inline')
  } finally {
    release()
  }
  await page.locator('#preview-button').waitFor()
  assert.equal(await loading.count(), 0)
  if (mobile) assert.ok(await launch.getByText('加载中').isHidden())
}

try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile ? {width:375,height:812} : {width:1360,height:900},
      reducedMotion: mobile ? 'reduce' : 'no-preference',
    })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.setDefaultTimeout(15000)
    page.setDefaultNavigationTimeout(45000)
    await checkRoute(page, mobile)
    console.log(page.viewportSize().width, 'route, layout, theme,', mobile ? 'interruption ok' : 'slow recovery ok')
    await checkPreview(page, mobile)
    assert.deepEqual(errors, [])
    console.log(page.viewportSize().width, 'motion and partial loading ok')
    await page.close()
  }
} finally {
  await browser.close()
}
