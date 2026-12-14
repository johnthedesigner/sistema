/**
 * Exports illustrations from the illustration sheet (docs/v2/comparisons/world-studies/illustration-sheet.html)
 * as transparent PNGs for the site, in light and dark, so the site's images come from the same code as the
 * scene (docs/v2/world-spec.md section 12). Each piece is drawn at its finished moment.
 *
 *   npm run illustrations            every piece the site uses (ILLUSTRATIONS below)
 *   npm run illustrations -- balance  one piece
 *
 * Output: public/illustrations/<id>-light.png and <id>-dark.png. Commit them.
 */
import { chromium } from 'playwright'
import fs from 'fs'
import path from 'path'

/** The pieces the site uses. Add an id here when a page starts using it. */
export const ILLUSTRATIONS = ['ramp', 'balance', 'type', 'screen', 'scan', 'daynight', 'twin', 'stair', 'armillary', 'columns', 'gate', 'walkway', 'loop', 'platform', 'mark', 'plan']
const WIDTH = 960 // twice the largest size a page shows them

const root = process.cwd()
const sheet = path.join(root, 'docs/v2/comparisons/world-studies/illustration-sheet.html')
const out = path.join(root, 'public/illustrations')
fs.mkdirSync(out, { recursive: true })
const ids = process.argv.slice(2).length ? process.argv.slice(2) : ILLUSTRATIONS

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
for (const theme of ['light', 'dark']) {
  const page = await browser.newPage()
  await page.goto(`file://${sheet}?theme=${theme}&t=0`)
  await page.waitForFunction(() => window.__ready, null, { timeout: 60000 })
  for (const id of ids) {
    const data = await page.evaluate(([i, w]) => window.__export(i, w), [id, WIDTH])
    if (!data) { console.error(`no piece "${id}" in the sheet`); process.exitCode = 1; continue }
    fs.writeFileSync(path.join(out, `${id}-${theme}.png`), Buffer.from(data.split(',')[1], 'base64'))
    console.log(`${id}-${theme}.png`)
  }
  await page.close()
}
await browser.close()
