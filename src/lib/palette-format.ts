import { toFigma } from '@/lib/tools/figma'

export const STOPS = ['50','100','150','200','250','300','350','400','450','500','550','600','650','700','750','800','850','900','950'] as const

export type Format = 'css' | 'tailwind' | 'figma'

export interface PaletteStop {
  hex: string
  contrast_white: number
  contrast_black: number
}

export interface PaletteResult {
  seed: string
  /** The stop nearest the seed (from the API). */
  seed_stop?: string
  /** True when the seed is kept exactly at seed_stop. */
  anchored?: boolean
  stops: Record<string, PaletteStop>
}

export function toCss(name: string, palette: PaletteResult): string {
  const lines = STOPS.map(stop => `  --color-${name}-${stop}: ${palette.stops[stop].hex};`)
  return `/* ${name} */\n:root {\n${lines.join('\n')}\n}`
}

export function toTailwind(name: string, palette: PaletteResult): string {
  const lines = STOPS.map(stop => `    '${stop}': '${palette.stops[stop].hex}',`)
  return `// tailwind.config.js — extend.colors\n${name}: {\n${lines.join('\n')}\n},`
}

/** Several ramps as one block of CSS custom properties, in the order given. */
export function toCssGroup(ramps: Array<[string, PaletteResult]>): string {
  const blocks = ramps.map(([name, p]) => [`  /* ${name} */`, ...STOPS.map(stop => `  --color-${name}-${stop}: ${p.stops[stop].hex};`)].join('\n'))
  return `:root {\n${blocks.join('\n\n')}\n}`
}

/** Several ramps as one Tailwind colors object (for theme.extend.colors), in the order given. */
export function toTailwindGroup(ramps: Array<[string, PaletteResult]>): string {
  const blocks = ramps.map(([name, p]) => `  ${/^[A-Za-z_$][\w$]*$/.test(name) ? name : `'${name}'`}: {\n${STOPS.map(stop => `    '${stop}': '${p.stops[stop].hex}',`).join('\n')}\n  },`)
  return `// tailwind.config.js: theme.extend.colors\n{\n${blocks.join('\n')}\n}`
}

/**
 * Ramps as Figma's Primitives file (`Value.tokens.json`), through the same export as the
 * token pipeline (src/lib/tools/figma.ts), so a Roles collection exported later links to it.
 */
export function toFigmaPalette(names: string[], library: Record<string, PaletteResult>): Record<string, unknown> {
  const palette = Object.fromEntries(
    names.map(name => [name, Object.fromEntries(STOPS.map(stop => [stop, { $type: 'color', $value: library[name].stops[stop].hex }]))]),
  )
  return toFigma({ 'palette.json': { palette } }).files['Primitives/Value.tokens.json']
}

/** The file name Figma turns into the mode name "Value". */
export const FIGMA_PALETTE_FILE = 'Value.tokens.json'

export function downloadJson(filename: string, data: object) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
