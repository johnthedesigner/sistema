/**
 * Draws a share card at 1200 by 630 (D52, sistema-review/share-image-options.html, "C, light" without the address):
 * the light surface, the logo symbol large and cropped top right, the logo (home) or the page's badge (every other
 * page) top left, the title and description at the bottom, and on other pages the logo under them. Colors are the
 * light theme's tokens, read from the generated CSS; fonts are the site's, from @fontsource. Runs at build time.
 */
import fs from 'node:fs'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import type { ShareCard } from './cards'

const root = process.cwd()
const read = (p: string) => fs.readFileSync(path.join(root, p))
const font = (pkg: string, file: string) => read(`node_modules/@fontsource/${pkg}/files/${file}`)
const svgUri = (p: string) => `data:image/svg+xml;base64,${read(p).toString('base64')}`

/** A lucide icon as an image, in one color with the site's stroke for this size. */
function iconUri(name: string, color: string): string {
  const svg = read(`node_modules/lucide-static/icons/${name}.svg`).toString()
    .replace(/<!--[\s\S]*?-->/, '').replace(/stroke="currentColor"/g, `stroke="${color}"`).replace(/fill="currentColor"/g, `fill="${color}"`)
    .replace(/stroke-width="2"/, 'stroke-width="2.25"')
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

/** The light theme's color tokens (the first block of the generated CSS). */
function lightColors(): Record<string, string> {
  const css = read('src/styles/tokens/generated.css').toString()
  const block = css.slice(css.indexOf('{') + 1, css.indexOf('}'))
  return Object.fromEntries([...block.matchAll(/--color-([a-z0-9-]+):\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]))
}

let assets: ReturnType<typeof load> | null = null
function load() {
  return {
    colors: lightColors(),
    mark: svgUri('src/app/icon.svg'),
    lockup: svgUri('public/sistema-by-jtd-logo.svg'),
    fonts: [
      { name: 'Jakarta', data: font('plus-jakarta-sans', 'plus-jakarta-sans-latin-800-normal.woff'), weight: 800 as const, style: 'normal' as const },
      { name: 'Jakarta', data: font('plus-jakarta-sans', 'plus-jakarta-sans-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
      { name: 'Inter', data: font('inter', 'inter-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
    ],
  }
}

/** Cuts text at a word to at most `max` characters, with an ellipsis; strips code marks. */
export function clip(text: string, max: number): string {
  const t = text.replace(/`/g, '').replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max * 0.6)).replace(/[\s,;:.]+$/, '')}…`
}

/** Words wrapped greedily into lines of `perLine` characters: an estimate of how the title breaks. */
function lines(text: string, perLine: number): number {
  let n = 1, used = 0
  for (const w of text.split(/\s+/)) {
    if (used && used + 1 + w.length > perLine) { n++; used = w.length } else used += (used ? 1 : 0) + w.length
  }
  return n
}

/** The largest title size whose estimated wrap fits two lines in the title's width (the heading face averages about 0.56em a character), else the smallest. */
export function titleSize(title: string, width = 680): number {
  return [80, 66, 56].find(size => lines(title, Math.floor(width / (size * 0.56))) <= 2) ?? 56
}

const LOCKUP_RATIO = 862 / 192
const MARK_RATIO = 192 / 172

export function renderCard(card: ShareCard): ImageResponse {
  assets ??= load()
  const { colors, mark, lockup, fonts } = assets
  const home = !card.badge
  const size = titleSize(card.title)
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: 'flex', flexDirection: 'column', padding: '64px 72px', background: colors.surface, color: colors['on-surface'], fontFamily: 'Inter', position: 'relative' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={520} height={Math.round(520 * MARK_RATIO)} alt="" style={{ position: 'absolute', right: -60, top: -40 }} />
        {home ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={lockup} height={92} width={Math.round(92 * LOCKUP_RATIO)} alt="" />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', alignSelf: 'flex-start', gap: 16, height: 92, padding: '0 36px 0 28px', borderRadius: 999, fontFamily: 'Jakarta', fontWeight: 600, fontSize: 44, background: colors[`section-${card.badge!.section}`], color: colors[`on-section-${card.badge!.section}`] }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iconUri(card.badge!.icon, colors[`on-section-${card.badge!.section}`])} width={48} height={48} alt="" />
            {card.badge!.label}
          </div>
        )}
        <div style={{ display: 'flex', marginTop: 'auto', maxWidth: home ? 600 : 680, fontFamily: 'Jakarta', fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.03 }}>
          {home ? 'Solid foundations for design & code.' : card.title}
        </div>
        <div style={{ display: 'flex', marginTop: 20, maxWidth: 640, fontSize: 34, lineHeight: 1.3, color: colors['on-surface-muted'] }}>
          {home ? 'Your coding agent builds a design system in your repository, with your approval at each stage.' : clip(card.description, 66)}
        </div>
        {!home && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={lockup} height={60} width={Math.round(60 * LOCKUP_RATIO)} alt="" style={{ marginTop: 28 }} />
        )}
      </div>
    ),
    { width: 1200, height: 630, fonts },
  )
}
