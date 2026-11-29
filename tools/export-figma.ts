/**
 * Writes tokens/figma/: Sistema's own tokens as the files Figma's variable import reads
 * (D47), through the same module as /api/figma (src/lib/tools/figma.ts). Run by
 * `npm run tokens`; src/lib/tools/figma.test.ts checks the committed files match.
 * In Figma: Variables, import each collection's files into a new collection, Primitives first.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { toFigma } from '../src/lib/tools/figma'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'tokens/src')
const OUT = path.join(ROOT, 'tokens/figma')

const files = Object.fromEntries(
  fs.readdirSync(SRC).filter(f => f.endsWith('.json')).map(f => [f, JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'))]),
)
const result = toFigma(files)
if (result.errors.length) {
  console.error(result.errors)
  process.exit(1)
}
fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(OUT, { recursive: true })
for (const [name, json] of Object.entries(result.files)) {
  fs.mkdirSync(path.dirname(path.join(OUT, name)), { recursive: true })
  fs.writeFileSync(path.join(OUT, name), JSON.stringify(json, null, 2) + '\n')
}
const report = {
  collections: result.collections,
  not_carried: result.not_carried,
  converted: result.converted,
  summary: result.summary,
}
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2) + '\n')
console.log(`tokens/figma: ${result.summary.variables} variables in ${result.collections.length} collections; ${result.summary.not_carried} not carried (see report.json)`)
