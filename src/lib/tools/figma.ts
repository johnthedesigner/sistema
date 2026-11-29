/**
 * Figma export (D47): a project's DTCG token files as the files Figma's own variable
 * import reads (Figma help, "Modes for variables"). Shared by the API, the site's token
 * pipeline, and the tests.
 *
 * Figma makes one collection per import, one mode per file, and creates a variable only
 * when the token is in every file with the same type. So each mode's file holds the whole
 * collection, not only the overrides Sistema's files keep.
 *
 * Collections:
 * - Primitives: tokens with a literal value that no mode changes (ramps, the space and size scales).
 * - Roles: tokens that alias another token or change with the theme; one file per theme.
 * - One collection per other mode kind (Density, Motion) for tokens those modes change.
 * Aliases inside a collection stay DTCG aliases. Aliases into another collection carry the
 * resolved value plus Figma's `com.figma.aliasData` extension naming the target.
 */
import { parseColor } from '@/lib/color'
import { aliasOf, colorText, readTokenFiles, resolve, withMode, type Token, type TokenMap, type TokenSet, type modeKind } from './tokens'

/**
 * Figma's alias extension keys. Its help article spells them two ways (the table and the notes),
 * so both are written until an import shows which one Figma reads (D47).
 */
export const ALIAS_KEYS = [
  { name: 'targetVariableName', setName: 'targetVariableSetName' },
  { name: 'variableName', setName: 'variableSetName' },
] as const
export const ALIAS_EXTENSION = 'com.figma.aliasData'

export interface FigmaOptions {
  /** Pixels per rem, for rem and em dimensions. Default 16. */
  remPx?: number
  /** The name of the default theme's mode. Default "Light". */
  baseMode?: string
}

export interface FigmaCollection {
  name: string
  modes: Array<{ name: string; file: string }>
  variables: number
}

export interface FigmaNote {
  token: string
  type?: string
  /** What happened or why it wasn't carried. */
  note: string
}

export interface FigmaExport {
  /** File name to DTCG JSON, ready to import: drag each collection's files into a new collection. */
  files: Record<string, Record<string, unknown>>
  collections: FigmaCollection[]
  /** Tokens Figma has no variable type for, or that couldn't be converted. Never dropped silently. */
  not_carried: FigmaNote[]
  /** Values changed to fit Figma: units converted, font stacks shortened, typography split. */
  converted: FigmaNote[]
  errors: Array<{ file: string; message: string }>
  summary: { variables: number; aliases: number; not_carried: number; converted: number }
}

type Kind = ReturnType<typeof modeKind>
type Out = { $type: string; $value: unknown; $description?: string; $extensions?: Record<string, unknown> }

const title = (s: string) => s.replace(/(^|[-_ ])(\w)/g, (_, sep, c) => (sep ? ' ' : '') + c.toUpperCase())
/** Figma names a mode from its file name (without .tokens.json), so each collection gets a folder and each mode a file. */
const fileName = (collection: string, mode: string) => `${collection}/${mode}.tokens.json`
const figmaName = (name: string) => name.split('.').join('/')
const round = (n: number, d = 4) => Math.round(n * 10 ** d) / 10 ** d

const COLLECTION_FOR: Record<Exclude<Kind, 'theme'>, string> = { density: 'Density', motion: 'Motion', other: 'Modes' }

/** Read a dimension (string "16px", "1rem", or a DTCG { value, unit } object) in px. */
export function toPx(value: unknown, remPx = 16): { ok: true; px: number; from?: string } | { ok: false; error: string } {
  let num: number | undefined
  let unit: string | undefined
  if (typeof value === 'number') return { ok: true, px: value }
  if (typeof value === 'string') {
    const m = value.trim().match(/^(-?\d*\.?\d+)\s*(px|rem|em)?$/)
    if (!m) return { ok: false, error: `"${value}" isn't in px or rem; Figma numbers are px only` }
    num = Number(m[1])
    unit = m[2] ?? 'px'
  } else if (value && typeof value === 'object' && 'value' in value && 'unit' in value) {
    num = Number((value as { value: unknown }).value)
    unit = String((value as { unit: unknown }).unit)
    if (!Number.isFinite(num)) return { ok: false, error: 'has a dimension value that isn\'t a number' }
  } else return { ok: false, error: 'isn\'t a dimension' }
  if (unit === 'px') return { ok: true, px: num }
  if (unit === 'rem' || unit === 'em') return { ok: true, px: round(num * remPx), from: `${num}${unit}` }
  return { ok: false, error: `uses ${unit}; Figma numbers are px only` }
}

/** Read a duration ("200ms", "0.2s", or { value, unit }) in seconds. */
export function toSeconds(value: unknown): { ok: true; s: number } | { ok: false; error: string } {
  let num: number, unit: string
  if (typeof value === 'string') {
    const m = value.trim().match(/^(\d*\.?\d+)\s*(ms|s)$/)
    if (!m) return { ok: false, error: `"${value}" isn't in ms or s` }
    ;[num, unit] = [Number(m[1]), m[2]]
  } else if (value && typeof value === 'object' && 'value' in value && 'unit' in value) {
    ;[num, unit] = [Number((value as { value: unknown }).value), String((value as { unit: unknown }).unit)]
  } else return { ok: false, error: 'isn\'t a duration' }
  if (!Number.isFinite(num) || (unit !== 'ms' && unit !== 's')) return { ok: false, error: 'isn\'t in ms or s' }
  return { ok: true, s: unit === 'ms' ? round(num / 1000) : num }
}

/** A color as Figma's sRGB object: { colorSpace, components, alpha, hex }. */
export function toFigmaColor(value: unknown): { ok: true; color: Record<string, unknown>; mapped?: true } | { ok: false; error: string } {
  const text = colorText(value)
  if (!text.ok) return text
  const parsed = parseColor(text.text, { allowAlpha: true })
  if (!parsed.ok) return { ok: false, error: parsed.error }
  const hex = parsed.color.hex.toUpperCase()
  const n = parseInt(hex.slice(1), 16)
  const components = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(c => round(c / 255))
  return {
    ok: true,
    color: { colorSpace: 'srgb', components, alpha: parsed.color.alpha ?? 1, hex },
    ...(text.mapped || parsed.color.mapped ? { mapped: true as const } : {}),
  }
}

/** A font family value as one name: Figma reads a single family, not a stack. */
function oneFamily(value: unknown): string | null {
  if (typeof value === 'string') return value.split(',')[0].trim().replace(/^["']|["']$/g, '') || null
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return null
}

const UNCARRIED: Record<string, string> = {
  shadow: 'Figma has no variable type for shadows; keep them as effect styles',
  gradient: 'Figma has no variable type for gradients',
  border: 'Figma has no variable type for borders; its width and color can be separate tokens',
  transition: 'Figma has no variable type for transitions',
  cubicBezier: 'Figma has no variable type for easing curves',
  strokeStyle: 'Figma has no variable type for stroke styles',
}

/**
 * The export. `files` is the same map of file name to DTCG JSON the validator reads:
 * `color.json` holds defaults, `color.dark.json` (or `dark/color.json`) a mode's overrides.
 */
export function toFigma(files: Record<string, unknown>, opts: FigmaOptions = {}): FigmaExport {
  const remPx = opts.remPx ?? 16
  const set: TokenSet = readTokenFiles(files)
  const notCarried: FigmaNote[] = []
  const converted: FigmaNote[] = []
  const noted = new Set<string>()
  const noteConverted = (token: string, note: string, type?: string) => {
    const key = `${token}|${note}`
    if (noted.has(key)) return
    noted.add(key)
    converted.push({ token, ...(type ? { type } : {}), note })
  }

  // Modes by kind; the default theme is a mode of its own in Figma.
  const kinds = new Map<Kind, string[]>()
  for (const [mode, m] of Object.entries(set.modes)) kinds.set(m.kind, [...(kinds.get(m.kind) ?? []), mode])
  const themeModes = kinds.get('theme') ?? []

  // Which collection each token belongs to.
  const allNames = new Set<string>([...set.base.keys(), ...Object.values(set.modes).flatMap(m => [...m.tokens.keys()])])
  const valueIn = (name: string, mode?: string) => {
    const r = resolve(name, withMode(set, mode))
    return r.ok ? JSON.stringify(r.value) : null
  }
  const home = new Map<string, string>()
  for (const name of allNames) {
    const base = valueIn(name)
    const varies: Kind[] = []
    for (const [kind, modes] of kinds) if (modes.some(m => valueIn(name, m) !== base)) varies.push(kind)
    const token = set.base.get(name) ?? Object.values(set.modes).map(m => m.tokens.get(name)).find(Boolean)!
    const aliases = JSON.stringify(token.value).includes('{')
    if (varies.length > 1) {
      notCarried.push({ token: name, type: token.type, note: `changes with more than one kind of mode (${varies.join(', ')}); a Figma variable belongs to one collection` })
      continue
    }
    if (!set.base.has(name)) {
      notCarried.push({ token: name, type: token.type, note: 'is only in a mode file, with no default; Figma needs it in every mode' })
      continue
    }
    if (varies[0] && varies[0] !== 'theme') home.set(name, COLLECTION_FOR[varies[0]])
    else home.set(name, varies[0] === 'theme' || aliases ? 'Roles' : 'Primitives')
  }

  // Modes per collection.
  const baseMode = opts.baseMode ?? 'Light'
  const collectionModes = (collection: string): Array<{ name: string; mode?: string }> => {
    if (collection === 'Primitives') return [{ name: 'Value' }]
    if (collection === 'Roles') return [{ name: baseMode }, ...themeModes.map(m => ({ name: title(m), mode: m }))]
    const kind = (Object.entries(COLLECTION_FOR).find(([, c]) => c === collection)?.[0] ?? 'other') as Kind
    return [{ name: 'Default' }, ...(kinds.get(kind) ?? []).map(m => ({ name: title(m), mode: m }))]
  }

  const outputs = new Map<string, Map<string, Record<string, Out>>>() // collection -> mode name -> flat name -> token

  /** One value for one variable in one mode; an alias stays an alias inside a collection and becomes aliasData across. */
  const emit = (name: string, type: string, raw: unknown, tokens: TokenMap, collection: string, description?: string): Out | null => {
    const target = aliasOf(raw)
    if (target) {
      const targetHome = home.get(target)
      const r = resolve(target, tokens)
      if (!r.ok) {
        notCarried.push({ token: name, type, note: `its alias doesn't resolve: ${r.error}` })
        return null
      }
      if (targetHome === collection) {
        return { $type: type, $value: `{${target}}`, ...(description ? { $description: description } : {}) }
      }
      const value = literal(name, type, r.value, true)
      if (value === null) return null
      if (!targetHome) return { $type: type, $value: value, ...(description ? { $description: description } : {}) }
      return {
        $type: type,
        $value: value,
        ...(description ? { $description: description } : {}),
        $extensions: { [ALIAS_EXTENSION]: Object.fromEntries(ALIAS_KEYS.flatMap(k => [[k.name, figmaName(target)], [k.setName, targetHome]])) },
      }
    }
    const value = literal(name, type, raw)
    return value === null ? null : { $type: type, $value: value, ...(description ? { $description: description } : {}) }
  }

  /** A literal value in Figma's form, or null (with a note) when it can't be carried. */
  const literal = (name: string, type: string, value: unknown, quiet = false): unknown => {
    const convert = (token: string, note: string, t?: string) => { if (!quiet) noteConverted(token, note, t) }
    switch (type) {
      case 'color': {
        const c = toFigmaColor(value)
        if (!c.ok) return fail(name, type, c.error)
        if (c.mapped) convert(name, 'mapped into sRGB, the space Figma variables use', type)
        return c.color
      }
      case 'dimension': {
        const d = toPx(value, remPx)
        if (!d.ok) return fail(name, type, d.error)
        if (d.from) convert(name, `${d.from} converted to ${d.px}px at ${remPx}px per rem`, type)
        return { value: d.px, unit: 'px' }
      }
      case 'duration': {
        const d = toSeconds(value)
        if (!d.ok) return fail(name, type, d.error)
        return { value: d.s, unit: 's' }
      }
      case 'fontFamily': {
        const f = oneFamily(value)
        if (!f) return fail(name, type, 'isn\'t a font family name')
        if (Array.isArray(value) && value.length > 1) convert(name, `the stack shortened to "${f}"; Figma takes one family`, type)
        return f
      }
      case 'number':
      case 'fontWeight': {
        const n = typeof value === 'number' ? value : typeof value === 'string' ? WEIGHTS[value.toLowerCase()] ?? Number(value) : NaN
        if (!Number.isFinite(n)) return fail(name, type, 'isn\'t a number')
        return n
      }
      case 'string':
        return typeof value === 'string' ? value : fail(name, type, 'isn\'t a string')
      default:
        return fail(name, type, UNCARRIED[type] ?? `has type ${JSON.stringify(type)}, which Figma's import doesn't read`)
    }
  }
  const failed = new Set<string>()
  const fail = (name: string, type: string, note: string): null => {
    if (!failed.has(name)) notCarried.push({ token: name, type, note })
    failed.add(name)
    return null
  }

  const put = (collection: string, mode: string, name: string, out: Out | null, outType: string) => {
    if (!out) return
    const byMode = outputs.get(collection) ?? new Map<string, Record<string, Out>>()
    outputs.set(collection, byMode)
    const flat = byMode.get(mode) ?? {}
    byMode.set(mode, flat)
    flat[name] = { ...out, $type: FIGMA_TYPE[outType] ?? outType }
  }

  /** Typography splits into a variable per property Figma can bind. */
  const typography = (name: string, raw: unknown, tokens: TokenMap, collection: string, mode: string, description?: string) => {
    const comp = resolve(name, tokens)
    const own = (aliasOf(raw) ? resolveShallow(raw, tokens) : raw) as Record<string, unknown> | null
    if (!comp.ok || !own || typeof own !== 'object') return fail(name, 'typography', comp.ok ? 'isn\'t a typography object' : comp.error)
    const value = comp.value as Record<string, unknown>
    const size = toPx(value.fontSize, remPx)
    noteConverted(name, 'split into font-family, font-size, font-weight, line-height, and letter-spacing variables; Figma has no typography variable', 'typography')
    put(collection, mode, `${name}.font-family`, emit(`${name}.font-family`, 'fontFamily', own.fontFamily, tokens, collection, description), 'fontFamily')
    put(collection, mode, `${name}.font-size`, emit(`${name}.font-size`, 'dimension', own.fontSize, tokens, collection), 'dimension')
    if (value.fontWeight !== undefined) put(collection, mode, `${name}.font-weight`, emit(`${name}.font-weight`, 'fontWeight', own.fontWeight, tokens, collection), 'fontWeight')
    // Figma line height and letter spacing variables are px; DTCG line height is a multiplier of the size.
    if (typeof value.lineHeight === 'number' && size.ok) {
      const px = round(value.lineHeight * size.px, 2)
      noteConverted(name, `line height ${value.lineHeight} converted to ${px}px at its ${size.px}px size`, 'typography')
      put(collection, mode, `${name}.line-height`, { $type: 'number', $value: { value: px, unit: 'px' } }, 'dimension')
    } else if (value.lineHeight !== undefined) {
      const lh = toPx(value.lineHeight, remPx)
      if (lh.ok) put(collection, mode, `${name}.line-height`, { $type: 'dimension', $value: { value: lh.px, unit: 'px' } }, 'dimension')
    }
    if (value.letterSpacing !== undefined) {
      const ls = typeof value.letterSpacing === 'string' && /em$/.test(value.letterSpacing) && !/rem$/.test(value.letterSpacing) && size.ok
        ? { ok: true as const, px: round(parseFloat(value.letterSpacing) * size.px, 2), from: value.letterSpacing }
        : toPx(value.letterSpacing, remPx)
      if (ls.ok) {
        if ('from' in ls && ls.from) noteConverted(name, `letter spacing ${ls.from} converted to ${ls.px}px`, 'typography')
        put(collection, mode, `${name}.letter-spacing`, { $type: 'dimension', $value: { value: ls.px, unit: 'px' } }, 'dimension')
      }
    }
  }

  for (const [name, collection] of home) {
    for (const m of collectionModes(collection)) {
      const tokens = withMode(set, m.mode)
      const t = tokens.get(name) as Token
      const type = t.type ?? typeOfTarget(t.value, tokens)
      const description = descriptionOf(files, set, name)
      if (!type) {
        fail(name, 'unknown', 'has no $type, on itself or its group')
        continue
      }
      if (type === 'typography') typography(name, t.value, tokens, collection, m.name, description)
      else put(collection, m.name, name, emit(name, type, t.value, tokens, collection, description), type)
    }
  }

  // Figma creates a variable only when it is in every mode file, so drop any that are missing from one, and say so.
  const result: FigmaExport['files'] = {}
  const collections: FigmaCollection[] = []
  let variables = 0
  let aliases = 0
  for (const collection of ['Primitives', 'Roles', ...Object.values(COLLECTION_FOR)]) {
    const byMode = outputs.get(collection)
    if (!byMode) continue
    const modes = collectionModes(collection).filter(m => byMode.has(m.name))
    const names = Object.keys(byMode.get(modes[0].name) ?? {})
    const everywhere = names.filter(n => modes.every(m => byMode.get(m.name)?.[n]?.$type === byMode.get(modes[0].name)![n].$type))
    for (const n of names) if (!everywhere.includes(n) && !failed.has(n)) notCarried.push({ token: n, note: 'couldn\'t be converted in every mode; Figma needs it in each' })
    for (const m of modes) {
      const flat = byMode.get(m.name)!
      const file = fileName(collection, m.name)
      result[file] = nest(Object.fromEntries(everywhere.map(n => [n, flat[n]])))
    }
    const first = byMode.get(modes[0].name)!
    aliases += everywhere.filter(n => typeof first[n].$value === 'string' && aliasOf(first[n].$value) || first[n].$extensions).length
    collections.push({ name: collection, modes: modes.map(m => ({ name: m.name, file: fileName(collection, m.name) })), variables: everywhere.length })
    variables += everywhere.length
  }

  return {
    files: result,
    collections,
    not_carried: notCarried,
    converted,
    errors: set.errors,
    summary: { variables, aliases, not_carried: notCarried.length, converted: converted.length },
  }
}

/** Figma reads a font weight as a number, and DTCG has no fontWeight in Figma's table. */
const FIGMA_TYPE: Record<string, string> = { fontWeight: 'number' }

const WEIGHTS: Record<string, number> = {
  thin: 100, hairline: 100, 'extra-light': 200, 'ultra-light': 200, light: 300, normal: 400, regular: 400, book: 400,
  medium: 500, 'semi-bold': 600, 'demi-bold': 600, bold: 700, 'extra-bold': 800, 'ultra-bold': 800, black: 900, heavy: 900,
}

/** The type of a token without its own, from what it aliases. */
function typeOfTarget(value: unknown, tokens: TokenMap, seen = 0): string | undefined {
  const target = aliasOf(value)
  if (!target || seen > 20) return undefined
  const t = tokens.get(target)
  return t?.type ?? (t ? typeOfTarget(t.value, tokens, seen + 1) : undefined)
}

/** A typography alias resolved one step, keeping its parts' own aliases. */
function resolveShallow(value: unknown, tokens: TokenMap): unknown {
  let v = value
  for (let i = 0; i < 20 && aliasOf(v); i++) v = tokens.get(aliasOf(v)!)?.value
  return v
}

/** A token's $description from the default files (readTokenFiles keeps values only). */
function descriptionOf(files: Record<string, unknown>, set: TokenSet, name: string): string | undefined {
  const t = set.base.get(name)
  if (!t) return undefined
  const entry = Object.entries(files).find(([path]) => path.split('/').slice(-2).join('/') === t.file)
  let node: unknown = entry?.[1]
  if (typeof node === 'string') {
    try { node = JSON.parse(node) } catch { return undefined }
  }
  for (const key of name.split('.')) node = node && typeof node === 'object' ? (node as Record<string, unknown>)[key] : undefined
  const d = node && typeof node === 'object' ? (node as Record<string, unknown>).$description : undefined
  return typeof d === 'string' ? d : undefined
}

/** Flat dotted names back into nested groups, which Figma names with slashes. */
function nest(flat: Record<string, Out>): Record<string, unknown> {
  const root: Record<string, unknown> = {}
  for (const [name, token] of Object.entries(flat)) {
    const parts = name.split('.')
    let node = root
    for (const p of parts.slice(0, -1)) node = (node[p] ??= {}) as Record<string, unknown>
    node[parts[parts.length - 1]] = token
  }
  return root
}
