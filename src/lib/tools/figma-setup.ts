/**
 * Direct Figma setup (D48): the same conversion as the import files (`toFigma`), as Plugin API
 * code an agent sends through Figma's MCP server (`use_figma`), one step per call.
 *
 * Every step is a data block plus one fixed runtime, so each can run on its own and again:
 * - collections are found by Sistema's mark, then by name, and created with their modes if missing;
 * - variables are matched by their token mark, then by name within the collection, and only
 *   variables Sistema marked are changed (others with the same name are reported, unless `adopt`);
 * - links are set by looking the target up in the file, so a step can link to an earlier step's variables.
 * The runtime uses only the published Plugin API, so the same code runs in a plugin.
 *
 * What `use_figma` can return is limited (48 KB), so checks compare a short fingerprint per
 * variable and return only the mismatches. The fingerprint is computed the same way here and in
 * the runtime (`fingerprintText`), and the tests run both against a fake `figma` object.
 */
import { ALIAS_EXTENSION, ALIAS_KEYS, toFigma, toFigmaColor, toPx, type FigmaNote, type FigmaOptions } from './figma'
import { readTokenFiles, resolve, withMode } from './tokens'
import { toFigmaSpecimen, type SpecimenStep } from './figma-specimen'

export const NAMESPACE = 'sistema'
/** `use_figma` takes at most 50,000 characters of code; steps stay well under. */
export const STEP_BUDGET = 40_000

export type PrimitiveScopes = 'scoped' | 'hidden'

export interface SetupOptions extends FigmaOptions {
  /**
   * How primitives appear in Figma's variable pickers. `scoped` (default): colors in every fill,
   * stroke, and effect picker; other primitives where the roles that use their group appear, or by
   * name. `hidden`: in no picker, so designers pick roles. The person chooses.
   */
  primitives?: PrimitiveScopes
  /** Take over variables, collections, and styles with Sistema's names that Sistema didn't create (for example from the file import). */
  adopt?: boolean
}

type FigmaType = 'COLOR' | 'FLOAT' | 'STRING'
type Rgba = { r: number; g: number; b: number; a: number }
/** A value in one mode: a literal, or a link to a variable by name (in collection `c`, or the same collection). */
export type SetupValue = Rgba | number | string | { alias: string; c?: number }

export interface SetupVariable {
  /** Index into the collections list. */
  c: number
  /** Figma name, slash-separated. */
  n: string
  /** The token's dotted name, kept as the mark. */
  k: string
  t: FigmaType
  /** One value per mode, in the collection's mode order. */
  v: SetupValue[]
  d: string
  s: string[]
  /** WEB code syntax, when the token compiles to its own custom property. */
  w?: string
}

export interface SetupCollection {
  name: string
  modes: string[]
}

export interface SetupStep {
  name: string
  /** What the step does, for the person. */
  does: string
  code: string
}

export interface FigmaSetup {
  collections: Array<SetupCollection & { variables: number }>
  /** Read only: what the steps would create, update, and leave alone. Run first, and show the person. */
  plan: SetupStep
  /** Creates and updates the variables. Run in order. */
  steps: SetupStep[]
  /** Read only: compares every variable with the tokens and returns the differences. */
  check: SetupStep
  /** Effect styles for shadow tokens, run only if the person wants them. */
  styles?: SetupStep
  /** Deletes the variables Sistema created whose tokens are gone. Run only after the person agrees. */
  remove: SetupStep
  /** Specimen pages that use the variables: run after the steps (and styles), one page per call. */
  specimen: SpecimenStep[]
  not_carried: FigmaNote[]
  converted: FigmaNote[]
  errors: Array<{ file: string; message: string }>
  summary: { variables: number; aliases: number; steps: number; styles: number; not_carried: number }
}

const TYPE_FOR: Record<string, FigmaType> = { color: 'COLOR', dimension: 'FLOAT', duration: 'FLOAT', number: 'FLOAT', fontWeight: 'FLOAT', fontFamily: 'STRING', string: 'STRING' }
const PARTS: Record<string, string> = {
  'font-family': 'FONT_FAMILY', 'font-size': 'FONT_SIZE', 'font-weight': 'FONT_WEIGHT', 'line-height': 'LINE_HEIGHT', 'letter-spacing': 'LETTER_SPACING',
}
const FILLS = ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL']

/** Scopes from a variable's name and type alone, or null when the name says nothing. */
export function scopesByName(name: string, type: FigmaType): string[] | null {
  const parts = name.split('.')
  const last = parts[parts.length - 1]
  if (PARTS[last]) return [PARTS[last]]
  if (type === 'COLOR') {
    if (/^on-|(^|-)(text|link)($|-)|^link/.test(last)) return ['TEXT_FILL', 'SHAPE_FILL']
    if (/border|outline|divider|stroke|ring/.test(last)) return ['STROKE_COLOR']
    if (/shadow/.test(last)) return ['EFFECT_COLOR']
    // Backgrounds are fills. Anything else (primary, status, brand colors) serves text, icons, fills, and edges.
    if (/surface|container|background|^bg|hover|selected|highlight|footer|section|wash|subtle|scrim|overlay/.test(last)) return null
    return ['ALL_FILLS', 'STROKE_COLOR']
  }
  if (type === 'FLOAT') {
    const words = parts.join('-')
    if (/radius|rounded|corner/.test(words)) return ['CORNER_RADIUS']
    if (/opacity/.test(words)) return ['OPACITY']
    if (/border-width|stroke/.test(words)) return ['STROKE_FLOAT']
    if (/gap|padding|gutter|space|spacing|inset/.test(words)) return ['GAP']
    if (/height|width|size|container|measure/.test(words)) return ['WIDTH_HEIGHT']
    return null
  }
  if (type === 'STRING' && /font|family/.test(name)) return ['FONT_FAMILY']
  return null
}

/** Figma treats ALL_FILLS as every fill; it can't be combined with the single fills. */
function normalizeScopes(scopes: Iterable<string>): string[] {
  const set = new Set(scopes)
  if (FILLS.every(s => set.has(s)) || set.has('ALL_FILLS')) {
    for (const s of FILLS) set.delete(s)
    set.add('ALL_FILLS')
  }
  return [...set].sort()
}

const fallbackScopes = (type: FigmaType, primitive: boolean): string[] => {
  if (type === 'COLOR') return primitive ? ['ALL_FILLS', 'EFFECT_COLOR', 'STROKE_COLOR'] : ['FRAME_FILL', 'SHAPE_FILL']
  return ['ALL_SCOPES']
}

const figmaName = (name: string) => name.split('.').join('/')
const round = (n: number, d = 4) => Math.round(n * 10 ** d) / 10 ** d

/** Figma stores numbers as 32-bit floats, so both sides round the 32-bit value. */
const milli = (n: number) => Math.round(Math.fround(n) * 1000)

/** The text a variable's fingerprint hashes: type, values by mode, scopes, WEB code syntax, description. */
export function fingerprintText(v: { t: string; v: SetupValue[]; s: string[]; w?: string; d: string }, collectionNames: string[], own: string): string {
  const val = (x: SetupValue) => {
    if (typeof x === 'object' && x !== null && 'alias' in x) return '@' + (x.c === undefined ? own : collectionNames[x.c]) + '/' + x.alias
    if (typeof x === 'object' && x !== null) return [x.r, x.g, x.b, x.a].map(milli).join(',')
    if (typeof x === 'number') return String(milli(x))
    return JSON.stringify(x)
  }
  return [v.t, v.v.map(val).join(';'), [...v.s].sort().join(','), v.w ?? '', v.d].join('|')
}

/** FNV-1a, 32 bits, as hex. The runtime has the same function. */
export function hash(text: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h.toString(16).padStart(8, '0')
}

/** One file's nested tokens, flat by dotted name. */
function flat(tree: unknown, prefix = ''): Record<string, { $type: string; $value: unknown; $description?: string; $extensions?: Record<string, unknown> }> {
  const out: ReturnType<typeof flat> = {}
  if (!tree || typeof tree !== 'object') return out
  for (const [k, v] of Object.entries(tree as Record<string, unknown>)) {
    const name = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object' && '$value' in v) out[name] = v as ReturnType<typeof flat>[string]
    else Object.assign(out, flat(v, name))
  }
  return out
}

/** Build the setup steps from a project's DTCG token files. */
export function toFigmaSetup(files: Record<string, unknown>, opts: SetupOptions = {}): FigmaSetup {
  const exp = toFigma(files, opts)
  const primitivesHidden = opts.primitives === 'hidden'
  const collections: SetupCollection[] = exp.collections.map(c => ({ name: c.name, modes: c.modes.map(m => m.name) }))
  const index = new Map(collections.map((c, i) => [c.name, i]))
  // Typography roles split into parts; the parts compile to no single custom property.
  const split = new Set(exp.converted.filter(n => n.type === 'typography' && n.note.startsWith('split into')).map(n => n.token))
  const isPart = (name: string) => {
    const i = name.lastIndexOf('.')
    return i > 0 && split.has(name.slice(0, i)) && name.slice(i + 1) in PARTS
  }

  const vars: SetupVariable[] = []
  for (const [ci, c] of exp.collections.entries()) {
    const byMode = c.modes.map(m => flat(exp.files[m.file]))
    for (const name of Object.keys(byMode[0])) {
      const first = byMode[0][name]
      const t = TYPE_FOR[first.$type]
      if (!t) continue
      const v = byMode.map(tokens => {
        const tok = tokens[name]
        const ext = tok.$extensions?.[ALIAS_EXTENSION] as Record<string, string> | undefined
        if (ext) {
          const target = ext[ALIAS_KEYS[0].name]
          const setName = ext[ALIAS_KEYS[0].setName]
          return { alias: target, c: index.get(setName) } as SetupValue
        }
        if (typeof tok.$value === 'string' && /^\{[^}]+\}$/.test(tok.$value)) return { alias: figmaName(tok.$value.slice(1, -1)) } as SetupValue
        return literal(tok.$value, t)
      })
      const compiled = !name.startsWith('palette.') && !isPart(name)
      vars.push({
        c: ci,
        n: figmaName(name),
        k: name,
        t,
        v,
        d: first.$description ?? '',
        s: scopesByName(name, t) ?? [],
        ...(compiled ? { w: `var(--${name.split('.').join('-')})` } : {}),
      })
    }
  }

  // Scopes: roles by name; primitives where the roles that link to them appear, unless hidden.
  const key = (c: number, n: string) => `${c}|${n}`
  const byKey = new Map(vars.map(v => [key(v.c, v.n), v]))
  const usedBy = new Map<string, Set<string>>()
  for (const v of vars) {
    if (collections[v.c].name !== 'Primitives') v.s = normalizeScopes(scopesByName(v.k, v.t) ?? fallbackScopes(v.t, false))
  }
  for (const v of vars) {
    if (collections[v.c].name === 'Primitives') continue
    for (const x of v.v) {
      if (typeof x !== 'object' || x === null || !('alias' in x)) continue
      const k = key(x.c ?? v.c, x.alias)
      const set = usedBy.get(k) ?? new Set<string>()
      for (const s of v.s) set.add(s)
      usedBy.set(k, set)
    }
  }
  const group = (v: SetupVariable) => `${v.c}|${v.n.split('/').slice(0, -1).join('/')}`
  const groupUse = new Map<string, Set<string>>()
  for (const v of vars) {
    const used = usedBy.get(key(v.c, v.n))
    if (!used) continue
    const set = groupUse.get(group(v)) ?? new Set<string>()
    for (const s of used) set.add(s)
    groupUse.set(group(v), set)
  }
  for (const v of vars) {
    if (collections[v.c].name !== 'Primitives') continue
    if (primitivesHidden) {
      v.s = []
      continue
    }
    // A color primitive can serve any role, and a ramp shows the same in every picker.
    if (v.t === 'COLOR') {
      v.s = fallbackScopes('COLOR', true)
      continue
    }
    // Other primitives take the scopes of their whole group (all of size.*), so a scale has no gaps.
    const used = groupUse.get(group(v))
    v.s = normalizeScopes(used && !used.has('ALL_SCOPES') ? used : scopesByName(v.k, v.t) ?? fallbackScopes(v.t, true))
  }

  // Order so a link's target is written before it (targets are found by name in the file).
  const ordered: SetupVariable[] = []
  const state = new Map<string, 'visiting' | 'done'>()
  const visit = (v: SetupVariable) => {
    const k = key(v.c, v.n)
    if (state.get(k)) return
    state.set(k, 'visiting')
    for (const x of v.v) {
      if (typeof x === 'object' && x !== null && 'alias' in x) {
        const target = byKey.get(key(x.c ?? v.c, x.alias))
        if (target) visit(target)
      }
    }
    state.set(k, 'done')
    ordered.push(v)
  }
  vars.forEach(visit)

  const shared = { ns: NAMESPACE, adopt: !!opts.adopt, collections }
  const stepCode = (data: Record<string, unknown>) => `const D = ${JSON.stringify({ ...shared, ...data })};\n${RUNTIME}`

  // Write steps, chunked to stay under the budget.
  const steps: SetupStep[] = []
  let chunk: SetupVariable[] = []
  const flush = () => {
    if (chunk.length === 0) return
    const first = chunk[0].n
    const last = chunk[chunk.length - 1].n
    steps.push({ name: `write-${steps.length + 1}`, does: `Creates or updates ${chunk.length} variables (${first} to ${last}).`, code: stepCode({ op: 'write', vars: chunk }) })
    chunk = []
  }
  const overhead = stepCode({ op: 'write', vars: [] }).length
  let size = overhead
  for (const v of ordered) {
    const s = JSON.stringify(v).length + 1
    if (size + s > STEP_BUDGET && chunk.length) {
      flush()
      size = overhead
    }
    chunk.push(v)
    size += s
  }
  flush()

  const names = ordered.map(v => [v.c, v.n, v.k, v.t])
  const prints = ordered.map(v => [v.c, v.n, hash(fingerprintText(v, collections.map(c => c.name), collections[v.c].name))])
  const keys = ordered.map(v => v.k)

  const shadows = shadowStyles(files, opts)
  const aliases = vars.reduce((n, v) => n + (v.v.some(x => typeof x === 'object' && x !== null && 'alias' in x) ? 1 : 0), 0)
  return {
    collections: collections.map((c, i) => ({ ...c, variables: vars.filter(v => v.c === i).length })),
    plan: { name: 'plan', does: 'Reads the file and reports what the steps would create, update, rename, and leave alone. Changes nothing.', code: stepCode({ op: 'plan', vars: names }) },
    steps,
    check: { name: 'check', does: 'Reads every variable back and returns the ones that differ from the tokens. Changes nothing.', code: stepCode({ op: 'check', vars: prints }) },
    ...(shadows.styles.length ? { styles: { name: 'styles', does: `Creates or updates ${shadows.styles.length} effect styles for the shadow tokens.`, code: stepCode({ op: 'styles', styles: shadows.styles }) } } : {}),
    remove: { name: 'remove', does: 'Deletes variables Sistema created whose tokens no longer exist. Run only after the person agrees.', code: stepCode({ op: 'remove', keys }) },
    specimen: toFigmaSpecimen(files, opts),
    not_carried: exp.not_carried,
    converted: [...exp.converted, ...shadows.notes],
    errors: exp.errors,
    summary: { variables: vars.length, aliases, steps: steps.length, styles: shadows.styles.length, not_carried: exp.not_carried.length },
  }
}

function literal(value: unknown, t: FigmaType): SetupValue {
  if (t === 'COLOR') {
    const c = value as { components: number[]; alpha?: number }
    const [r, g, b] = c.components
    return { r: round(r), g: round(g), b: round(b), a: round(c.alpha ?? 1) }
  }
  if (t === 'FLOAT') return typeof value === 'number' ? value : Number((value as { value: number }).value)
  return String(value)
}

interface StyleSpec {
  n: string
  k: string
  d: string
  e: Array<{ type: 'DROP_SHADOW' | 'INNER_SHADOW'; color: Rgba; offset: { x: number; y: number }; radius: number; spread: number; visible: true; blendMode: 'NORMAL' }>
}

/**
 * Shadow tokens as effect styles. Styles have no modes, so when a shadow differs between themes,
 * every shadow gets one style per theme, grouped by the theme's name.
 */
function shadowStyles(files: Record<string, unknown>, opts: FigmaOptions): { styles: StyleSpec[]; notes: FigmaNote[] } {
  const set = readTokenFiles(files)
  const names = [...set.base.entries()].filter(([, t]) => t.type === 'shadow').map(([n]) => n)
  if (names.length === 0) return { styles: [], notes: [] }
  const themes = Object.entries(set.modes).filter(([, m]) => m.kind === 'theme').map(([m]) => m)
  const modes: Array<{ label: string; mode?: string }> = [{ label: opts.baseMode ?? 'Light' }, ...themes.map(m => ({ label: m.charAt(0).toUpperCase() + m.slice(1), mode: m }))]
  const layers = (name: string, mode?: string) => {
    const r = resolve(name, withMode(set, mode))
    if (!r.ok) return null
    const list = Array.isArray(r.value) ? r.value : [r.value]
    const out: StyleSpec['e'] = []
    for (const raw of list as Array<Record<string, unknown>>) {
      const color = toFigmaColor(raw.color)
      const x = toPx(raw.offsetX, opts.remPx), y = toPx(raw.offsetY, opts.remPx), blur = toPx(raw.blur, opts.remPx), spread = toPx(raw.spread ?? 0, opts.remPx)
      if (!color.ok || !x.ok || !y.ok || !blur.ok || !spread.ok) return null
      const [cr, cg, cb] = color.color.components as number[]
      out.push({
        type: raw.inset ? 'INNER_SHADOW' : 'DROP_SHADOW',
        color: { r: round(cr), g: round(cg), b: round(cb), a: round(color.color.alpha as number) },
        offset: { x: x.px, y: y.px },
        radius: blur.px,
        spread: spread.px,
        visible: true,
        blendMode: 'NORMAL',
      })
    }
    return out
  }
  const differ = names.some(n => modes.slice(1).some(m => JSON.stringify(layers(n, m.mode)) !== JSON.stringify(layers(n))))
  const styles: StyleSpec[] = []
  const notes: FigmaNote[] = []
  for (const name of names) {
    const d = describe(files, set.base.get(name)!.file, name)
    for (const m of differ ? modes : modes.slice(0, 1)) {
      const e = layers(name, m.mode)
      if (!e) {
        notes.push({ token: name, type: 'shadow', note: 'couldn\'t be read as a shadow, so no effect style was made' })
        break
      }
      styles.push({ n: (differ ? `${m.label}/` : '') + figmaName(name), k: name + (m.mode ? `@${m.mode}` : ''), d, e })
    }
    notes.push({ token: name, type: 'shadow', note: differ ? 'made into an effect style per theme, since styles have no modes' : 'made into an effect style' })
  }
  return { styles, notes }
}

function describe(files: Record<string, unknown>, file: string, name: string): string {
  const entry = Object.entries(files).find(([p]) => p.split('/').slice(-2).join('/') === file)
  let node: unknown = entry?.[1]
  if (typeof node === 'string') {
    try { node = JSON.parse(node) } catch { return '' }
  }
  for (const k of name.split('.')) node = node && typeof node === 'object' ? (node as Record<string, unknown>)[k] : undefined
  const d = node && typeof node === 'object' ? (node as Record<string, unknown>).$description : undefined
  return typeof d === 'string' ? d : ''
}

/**
 * The runtime every step carries after its data block `D`. Plain Plugin API, top-level await and
 * return (as `use_figma` runs code). Keep it in step with `fingerprintText` and `hash` above.
 */
export const RUNTIME = String.raw`const NS = D.ns;
const mark = (o, k) => o.getSharedPluginData(NS, k);
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const out = { op: D.op, collections: [], created: [], updated: 0, renamed: [], conflicts: [], errors: [] };
const ro = D.op === 'plan' || D.op === 'check';
const C = D.collections.map(spec => {
  let col = cols.find(x => mark(x, 'collection') === spec.name) || cols.find(x => x.name === spec.name) || null;
  let state = col ? (mark(col, 'collection') ? 'sistema' : 'other') : 'missing';
  if (state === 'other' && D.adopt && !ro) { col.setSharedPluginData(NS, 'collection', spec.name); state = 'adopted'; }
  if (!col && !ro && D.op !== 'remove' && D.op !== 'styles') {
    col = figma.variables.createVariableCollection(spec.name);
    col.setSharedPluginData(NS, 'collection', spec.name);
    col.renameMode(col.modes[0].modeId, spec.modes[0]);
    state = 'created';
  }
  const usable = col && (state !== 'other' || D.op === 'plan');
  if (col && usable && !ro && col.name !== spec.name) { out.renamed.push({ from: col.name, to: spec.name }); col.name = spec.name; }
  const missingModes = col ? spec.modes.filter(m => !col.modes.some(x => x.name === m)) : spec.modes.slice();
  if (col && usable && !ro) for (const m of missingModes) col.addMode(m);
  const modes = col ? spec.modes.map(m => (col.modes.find(x => x.name === m) || {}).modeId) : [];
  const extra = col ? col.modes.filter(x => !spec.modes.includes(x.name)).map(x => x.name) : [];
  out.collections.push({ name: spec.name, state, missingModes: ro ? missingModes : [], extraModes: extra });
  return { spec, col: usable ? col : null, state, modes };
});
const all = await figma.variables.getLocalVariablesAsync();
const inCol = (ci) => C[ci].col ? all.filter(v => v.variableCollectionId === C[ci].col.id) : [];
const find = (ci, name, key) => {
  const vs = inCol(ci);
  return (key && vs.find(v => mark(v, 'token') === key)) || vs.find(v => v.name === name) || null;
};
const nameOf = new Map(all.map(v => [v.id, v]));
const colName = new Map(cols.map(c => [c.id, mark(c, 'collection') || c.name]));
const milli = (n) => Math.round(Math.fround(n) * 1000);
const fnv = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
const valText = (x) => {
  if (x && typeof x === 'object' && x.type === 'VARIABLE_ALIAS') { const t = nameOf.get(x.id); return t ? '@' + colName.get(t.variableCollectionId) + '/' + t.name : '@?'; }
  if (x && typeof x === 'object') return [x.r, x.g, x.b, x.a === undefined ? 1 : x.a].map(milli).join(',');
  if (typeof x === 'number') return String(milli(x));
  return JSON.stringify(x);
};
// Figma returns some characters in descriptions as HTML entities (an apostrophe as &#39;).
const decode = (s) => String(s || '').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const print = (v, ci) => fnv([v.resolvedType, C[ci].modes.map(m => valText(v.valuesByMode[m])).join(';'), v.scopes.slice().sort().join(','), (v.codeSyntax && v.codeSyntax.WEB) || '', decode(v.description)].join('|'));

if (D.op === 'plan') {
  const plan = { create: 0, update: 0, rename: [], conflicts: [] };
  for (const [ci, name, key, type] of D.vars) {
    if (C[ci].state === 'other' && !D.adopt) { plan.conflicts.push({ name, reason: 'its collection, ' + C[ci].spec.name + ', wasn\'t created by Sistema' }); continue; }
    const v = find(ci, name, key);
    if (!v) { plan.create++; continue; }
    if (v.resolvedType !== type) { plan.conflicts.push({ name, reason: 'exists as ' + v.resolvedType + '; Figma can\'t change a variable\'s type' }); continue; }
    if (mark(v, 'managed') !== 'true' && !D.adopt) { plan.conflicts.push({ name, reason: 'exists and wasn\'t created by Sistema' }); continue; }
    if (v.name !== name) plan.rename.push({ from: v.name, to: name });
    plan.update++;
  }
  const keys = new Set(D.vars.map(x => x[2]));
  plan.stale = all.filter(v => mark(v, 'managed') === 'true' && !keys.has(mark(v, 'token'))).map(v => v.name);
  return { op: 'plan', adopt: D.adopt, collections: out.collections, ...plan };
}

if (D.op === 'check') {
  const res = { op: 'check', checked: 0, missing: [], different: [], unmarked: [] };
  for (const [ci, name, expected] of D.vars) {
    res.checked++;
    const v = C[ci].col ? inCol(ci).find(x => x.name === name) : null;
    if (!v) { res.missing.push(name); continue; }
    if (mark(v, 'managed') !== 'true') res.unmarked.push(name);
    if (print(v, ci) !== expected) res.different.push(name);
  }
  res.collections = out.collections;
  return res;
}

if (D.op === 'remove') {
  const keys = new Set(D.keys);
  const removed = [];
  for (const v of all) {
    if (mark(v, 'managed') !== 'true' || keys.has(mark(v, 'token'))) continue;
    removed.push(v.name);
    v.remove();
  }
  return { op: 'remove', removed };
}

if (D.op === 'styles') {
  const styles = await figma.getLocalEffectStylesAsync();
  const res = { op: 'styles', created: [], updated: [], conflicts: [] };
  for (const s of D.styles) {
    let st = styles.find(x => x.getSharedPluginData(NS, 'token') === s.k) || styles.find(x => x.name === s.n) || null;
    if (st && st.getSharedPluginData(NS, 'managed') !== 'true' && !D.adopt) { res.conflicts.push({ name: s.n, reason: 'exists and wasn\'t created by Sistema' }); continue; }
    if (!st) { st = figma.createEffectStyle(); res.created.push(s.n); } else res.updated.push(s.n);
    st.name = s.n;
    st.effects = s.e;
    st.description = s.d;
    st.setSharedPluginData(NS, 'managed', 'true');
    st.setSharedPluginData(NS, 'token', s.k);
  }
  return res;
}

// write
const written = new Map();
for (const s of D.vars) {
  const c = C[s.c];
  if (!c.col) { out.conflicts.push({ name: s.n, reason: 'its collection, ' + c.spec.name + ', wasn\'t created by Sistema' }); continue; }
  let v = find(s.c, s.n, s.k);
  if (v && v.resolvedType !== s.t) { out.conflicts.push({ name: s.n, reason: 'exists as ' + v.resolvedType + '; Figma can\'t change a variable\'s type' }); continue; }
  if (v && mark(v, 'managed') !== 'true' && !D.adopt) { out.conflicts.push({ name: s.n, reason: 'exists and wasn\'t created by Sistema' }); continue; }
  if (!v) { v = figma.variables.createVariable(s.n, c.col, s.t); all.push(v); nameOf.set(v.id, v); out.created.push(s.n); }
  else { if (v.name !== s.n) { out.renamed.push({ from: v.name, to: s.n }); v.name = s.n; } out.updated++; }
  v.setSharedPluginData(NS, 'managed', 'true');
  v.setSharedPluginData(NS, 'token', s.k);
  v.description = s.d;
  v.scopes = s.s;
  if (s.w) v.setVariableCodeSyntax('WEB', s.w);
  written.set(s.c + '|' + s.n, v);
  s.v.forEach((x, i) => {
    const modeId = c.modes[i];
    if (!modeId) { out.errors.push({ name: s.n, error: 'mode ' + c.spec.modes[i] + ' is missing' }); return; }
    if (x && typeof x === 'object' && 'alias' in x) {
      const tc = x.c === undefined ? s.c : x.c;
      const target = written.get(tc + '|' + x.alias) || (C[tc].col ? inCol(tc).find(t => t.name === x.alias) : null);
      if (!target) { out.errors.push({ name: s.n, error: 'links to ' + x.alias + ', which isn\'t in the file' }); return; }
      v.setValueForMode(modeId, figma.variables.createVariableAlias(target));
    } else v.setValueForMode(modeId, x);
  });
}
return out;`
