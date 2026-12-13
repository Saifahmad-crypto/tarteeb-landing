/**
 * Optional: regenerate og-image.png (1200x630) from the desk illustration.
 *
 * Requires Playwright as a dev dependency (it is not needed to deploy):
 *   npm i -D playwright
 *   npx playwright install chromium
 *   npm run og
 *
 * The generated PNG is committed, so the site never runs this at build time.
 */
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { APP_URL } from '../site.config.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const appHost = new URL(APP_URL).host

const [deskRaw, dmFont, frFont] = await Promise.all([
  readFile(join(root, 'assets/desk.svg'), 'utf8'),
  readFile(join(root, 'assets/fonts/dm-sans-latin.woff2')),
  readFile(join(root, 'assets/fonts/fraunces-latin.woff2'))
])

const desk = deskRaw
  .replace(/<metadata>[\s\S]*?<\/metadata>/, '')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/ xmlns:c2pa="[^"]*"/, '')
  .replace(/data-route="[^"]*"/g, '')
  .replace(/role="link"/g, 'role="img"')
  .replace(/\stabindex="0"/g, '')

const dm = dmFont.toString('base64')
const fr = frFont.toString('base64')

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face{font-family:'DM Sans';src:url(data:font/woff2;base64,${dm}) format('woff2');font-weight:400 700;font-style:normal}
@font-face{font-family:'Fraunces';src:url(data:font/woff2;base64,${fr}) format('woff2');font-weight:400 700;font-style:normal}
*{box-sizing:border-box}
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#fff;color:#111}
body{font-family:'DM Sans',sans-serif;display:grid;grid-template-columns:1fr 470px;align-items:center}
.copy{padding:64px 24px 64px 72px}
.mark{font:600 26px/1 'Fraunces',serif;letter-spacing:-.03em;margin-bottom:44px}
.mark span{color:#D62839}
h1{font:600 78px/.98 'Fraunces',serif;letter-spacing:-.035em;margin:0;max-width:9ch}
p{font-size:27px;line-height:1.35;max-width:22ch;margin:28px 0 0;color:#4A4A4A}
.rule{width:64px;height:4px;background:#D62839;margin-top:34px}
.url{font-size:20px;color:#6B6B6B;margin-top:26px;letter-spacing:.02em}
.art{height:630px;overflow:hidden;border-left:1px solid #E7E7E7;display:flex;align-items:flex-start;justify-content:center}
.art svg{width:470px;height:auto;display:block}
</style></head><body>
<div class="copy">
  <div class="mark">Tarteeb<span>.</span></div>
  <h1>Tarteeb-e-Sukoon</h1>
  <p>A private daily planner for students.</p>
  <div class="rule"></div>
  <div class="url">${appHost}</div>
</div>
<div class="art">${desk}</div>
</body></html>`

const { chromium } = await import('playwright')
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: join(root, 'og-image.png'), type: 'png' })
await browser.close()

console.log('Wrote og-image.png (1200x630)')
