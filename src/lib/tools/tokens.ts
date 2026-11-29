/**
 * Reading DTCG token files (tokens.source.dtcg), shared by the token validator
 * and dark mode mapping. Files are keyed by name: `color.json` holds defaults,
 * and `color.dark.json` holds the dark mode's overrides (tokens.modes.overrides-only).
 */
import { formatHex, toGamut, type Color } from 'culori'

export interface Token {
  name: string
  type?: string
  value: unknown
  file: string
}

export type TokenMap = Map<string, Token>

/** The $type values the DTCG format defines. */
export const DTCG_TYPES = new Set([
  'color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number',
  'strokeStyle', 'border', 'transition', 'shadow', 'gradient', 'typography',
])

/** Which kind of mode a file name's mode belongs to (tokens.modes.one-kind). */
export function modeKind(mode: string): 'theme' | 'density' | 'motion' | 'other' {
  if (/^(dark|light|high-contrast|contrast|dim)$/.test(mode)) return 'theme'
  if (/^(compact|comfortable|spacious|dense|sparse|balanced)$/.test(mode)) return 'density'
  if (/^(reduced|reduced-motion|no-motion)$/.test(mode)) return 'motion'
  return 'other'
}

/** Every token in one file, with group $type inherited as DTCG specifies. */
export function flatten(tree: unknown, file: string, prefix = '', inherited?: string): Token[] {
  if (!tree || typeof tree !== 'object' || Array.isArray(tree)) return []
  const node = tree as Record<string, unknown>
  const type = typeof node.$type === 'string' ? node.$type : inherited
  if ('$value' in node) return [{ name: prefix, type, value: node.$value, file }]
  const out: Token[] = []
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue
    out.push(...flatten(child, file, prefix ? `${prefix}.${key}` : key, type))
  }
  return out
}

export interface TokenSet {
  /** Defaults: every file without a mode in its name, merged. */
  base: TokenMap
  /** Each mode's overrides, by mode name. */
  modes: Record<string, { kind: ReturnType<typeof modeKind>; files: string[]; tokens: TokenMap }>
  /** Problems reading the files themselves. */
  errors: Array<{ file: string; message: string }>
}

/** Read a map of file name to JSON (an object, or its text) into defaults and modes. */
export function readTokenFiles(files: Record<string, unknown>): TokenSet {
  const set: TokenSet = { base: new Map(), modes: {}, errors: [] }
  for (const [path, raw] of Object.entries(files)) {
    const file = path.split('/').slice(-2).join('/')
    let tree = raw
    if (typeof raw === 'string') {
      try {
        tree = JSON.parse(raw)
      } catch {
        set.errors.push({ file, message: 'is not valid JSON.' })
        continue
      }
    }
    if (!tree || typeof tree !== 'object' || Array.isArray(tree)) {
      set.errors.push({ file, message: 'must be a JSON object of token groups.' })
      continue
    }
    const parts = file.replace(/\.json$/, '').split('.')
    // A mode comes from the file name (color.dark.json) or from a folder named for one (dark/color.json); light is the default.
    const folder = path.split('/').slice(-2, -1)[0]?.toLowerCase()
    const fromFolder = folder && modeKind(folder) !== 'other' && folder !== 'light' ? folder : undefined
    const mode = parts.length > 1 ? parts[parts.length - 1] : fromFolder
    const target = mode ? (set.modes[mode] ??= { kind: modeKind(mode), files: [], tokens: new Map() }) : undefined
    if (target) target.files.push(file)
    for (const t of flatten(tree, file)) {
      const into = target ? target.tokens : set.base
      if (into.has(t.name)) set.errors.push({ file, message: `defines "${t.name}" again (also in ${into.get(t.name)!.file}).` })
      into.set(t.name, t)
    }
  }
  return set
}

/** The defaults with one mode's overrides applied. */
export function withMode(set: TokenSet, mode?: string): TokenMap {
  if (!mode) return set.base
  const merged = new Map(set.base)
  for (const [name, t] of set.modes[mode]?.tokens ?? []) merged.set(name, t)
  return merged
}

const ALIAS = /^\{([^{}]+)\}$/

/** The token an alias points to, if a value is one: "{palette.neutral.50}" -> "palette.neutral.50". */
export const aliasOf = (value: unknown): string | null => (typeof value === 'string' ? (value.match(ALIAS)?.[1] ?? null) : null)

export type Resolved = { ok: true; value: unknown; chain: string[] } | { ok: false; error: string; chain: string[] }

/** Follow aliases to a final value, inside composite values too. Reports missing targets and cycles. */
export function resolve(name: string, tokens: TokenMap, seen: string[] = []): Resolved {
  if (seen.includes(name)) return { ok: false, error: `alias cycle: ${[...seen, name].join(' -> ')}`, chain: seen }
  const t = tokens.get(name)
  if (!t) return { ok: false, error: `"${name}" doesn't exist`, chain: seen }
  return resolveValue(t.value, tokens, [...seen, name])
}

function resolveValue(value: unknown, tokens: TokenMap, chain: string[]): Resolved {
  const target = aliasOf(value)
  if (target) {
    const r = resolve(target, tokens, chain)
    return r.ok ? { ...r, chain: r.chain } : r
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> | unknown[] = Array.isArray(value) ? [] : {}
    for (const [k, v] of Object.entries(value)) {
      const r = resolveValue(v, tokens, chain)
      if (!r.ok) return r
      ;(out as Record<string, unknown>)[k] = r.value
    }
    return { ok: true, value: out, chain }
  }
  return { ok: true, value, chain }
}

/** A ramp stop a color token points at, from its alias chain: "{palette.neutral.950}" -> { ramp: "neutral", stop: 950 }. */
export function rampStop(name: string, tokens: TokenMap): { ramp: string; stop: number } | 'white' | 'black' | null {
  const r = resolve(name, tokens)
  for (const step of r.chain) {
    const m = step.match(/(?:^|\.)([a-z][a-z0-9-]*)\.(\d{2,3})$/i)
    if (m && Number(m[2]) % 50 === 0 && Number(m[2]) <= 950) return { ramp: m[1], stop: Number(m[2]) }
    if (/(?:^|\.)white$/.test(step)) return 'white'
    if (/(?:^|\.)black$/.test(step)) return 'black'
  }
  if (r.ok && typeof r.value === 'string') {
    if (/^#?f{3}(f{3})?$/i.test(r.value)) return 'white'
    if (/^#?0{3}(0{3})?$/.test(r.value)) return 'black'
  }
  return null
}

/** Color role names in a token map: "color.on-surface" -> "on-surface". */
export const colorRoles = (tokens: TokenMap): string[] =>
  [...tokens.values()].filter(t => t.type === 'color' && /^color\.[a-z0-9-]+$/.test(t.name)).map(t => t.name.slice('color.'.length))

// ─── DTCG color values ──────────────────────────────────────────────────────

/**
 * The DTCG color spaces (Design Tokens Color Module 2025.10, section 4.2), each as a
 * culori color from its components. hsl and hwb percentages are 0 to 100 in DTCG and
 * 0 to 1 in culori; lab and lch lightness is 0 to 100 in both.
 */
const SPACES: Record<string, (c: number[]) => Color> = {
  srgb: ([r, g, b]) => ({ mode: 'rgb', r, g, b }),
  'srgb-linear': ([r, g, b]) => ({ mode: 'lrgb', r, g, b }),
  hsl: ([h, s, l]) => ({ mode: 'hsl', h, s: s / 100, l: l / 100 }),
  hwb: ([h, w, b]) => ({ mode: 'hwb', h, w: w / 100, b: b / 100 }),
  lab: ([l, a, b]) => ({ mode: 'lab', l, a, b }),
  lch: ([l, c, h]) => ({ mode: 'lch', l, c, h }),
  oklab: ([l, a, b]) => ({ mode: 'oklab', l, a, b }),
  oklch: ([l, c, h]) => ({ mode: 'oklch', l, c, h }),
  'display-p3': ([r, g, b]) => ({ mode: 'p3', r, g, b }),
  'a98-rgb': ([r, g, b]) => ({ mode: 'a98', r, g, b }),
  'prophoto-rgb': ([r, g, b]) => ({ mode: 'prophoto', r, g, b }),
  rec2020: ([r, g, b]) => ({ mode: 'rec2020', r, g, b }),
  'xyz-d65': ([x, y, z]) => ({ mode: 'xyz65', x, y, z }),
  'xyz-d50': ([x, y, z]) => ({ mode: 'xyz50', x, y, z }),
}
export const DTCG_COLOR_SPACES = Object.keys(SPACES)
const intoSrgb = toGamut('rgb', 'oklch')

export type ColorText = { ok: true; text: string; mapped?: true } | { ok: false; error: string }

/**
 * A color token's value as text the color parser reads: strings pass through, and a DTCG
 * object ({ colorSpace, components, alpha?, hex? }) becomes hex (#RRGGBBAA when translucent),
 * mapped into sRGB if it falls outside. An unknown space falls back to its `hex`.
 */
export function colorText(value: unknown): ColorText {
  if (typeof value === 'string') return { ok: true, text: value }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false, error: 'is not a color: use a string or a DTCG color object' }
  const v = value as { colorSpace?: unknown; components?: unknown; alpha?: unknown; hex?: unknown }
  if (v.alpha !== undefined && (typeof v.alpha !== 'number' || v.alpha < 0 || v.alpha > 1)) return { ok: false, error: 'has an alpha outside 0 to 1' }
  if (v.hex !== undefined && (typeof v.hex !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(v.hex))) return { ok: false, error: 'has a hex that isn\'t six-digit CSS hex' }
  const alpha = typeof v.alpha === 'number' && v.alpha < 1 ? Math.round(v.alpha * 255).toString(16).padStart(2, '0').toUpperCase() : ''
  const make = typeof v.colorSpace === 'string' ? SPACES[v.colorSpace] : undefined
  if (!make) {
    if (typeof v.hex === 'string') return { ok: true, text: v.hex.toUpperCase() + alpha }
    return { ok: false, error: `has an unknown colorSpace ${JSON.stringify(v.colorSpace)} (use one of ${DTCG_COLOR_SPACES.join(', ')})` }
  }
  if (!Array.isArray(v.components) || v.components.length !== 3 || v.components.some(c => typeof c !== 'number' && c !== 'none'))
    return { ok: false, error: 'needs "components": three numbers (or "none")' }
  const nums = v.components.map(c => (c === 'none' ? 0 : (c as number)))
  const color = make(nums)
  const hex = formatHex(intoSrgb(color))
  if (!hex) return { ok: false, error: 'could not be converted' }
  const mapped = outside(color)
  return { ok: true, text: hex.toUpperCase() + alpha, ...(mapped ? { mapped: true } : {}) }
}

/** True when a color lies outside sRGB: formatHex clamps, so a gamut-mapped color that differs means it moved. */
function outside(color: Color): boolean {
  return formatHex(color)?.toLowerCase() !== formatHex(intoSrgb(color))?.toLowerCase()
}
