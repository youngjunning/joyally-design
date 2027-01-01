// Capture the actual interactive surface, excluding only the site's navigation.
import { createRequire } from 'node:module'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
const { chromium } = createRequire(import.meta.url)('playwright')
const base = process.argv[2] || 'http://127.0.0.1:4798'
const groups = JSON.parse(await readFile(new URL('../../assets/applications.json', import.meta.url), 'utf8'))
const output = new URL('../public/previews/apps/',import.meta.url)
await mkdir(output,{ recursive:true })
const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'chrome'})
try {
  for(const item of groups.flatMap(group=>group.works)) {
    const page = await browser.newPage({viewport:{width:1152,height:852}, reducedMotion:'reduce'})
    await page.goto(new URL('/apps/'+item.slug+'/',base).href)
    const frame = page.locator('.sample-surface')
    await frame.waitFor()
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()))})
    const box = await frame.boundingBox()
    const cdp = await page.context().newCDPSession(page)
    const {data}=await cdp.send('Page.captureScreenshot',{format:'webp',quality:92,clip:{...box,height:796,scale:1}})
    await writeFile(new URL(item.slug+'.webp',output),Buffer.from(data,'base64'))
    console.log(item.slug,box.height)
    await page.close()
  }
} finally {await browser.close()}
