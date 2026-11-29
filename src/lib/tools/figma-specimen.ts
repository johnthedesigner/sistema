/**
 * Specimen pages in Figma (V7.4): pages that use the variables the setup created, so a designer
 * sees the system and every swatch, size, and text style updates with it. Like the setup, each
 * page is a data block plus one fixed runtime, sent through `use_figma`, one page per call.
 *
 * Every fill, size, and text property on a page is bound to a variable. Labels that state a value
 * (a contrast ratio, a font size) are text, so they are current as of the last run; running the
 * page again redraws it.
 */
import { wcagContrast } from 'culori'
import { toFigma, type FigmaOptions } from './figma'
import { rolePairs } from './pairs'
import { readTokenFiles } from './tokens'

export interface SpecimenStep {
  name: string
  does: string
  code: string
}

type Flat = Record<string, { $type: string; $value: unknown; $extensions?: Record<string, unknown> }>

export const SPECIMEN_PAGES = { color: 'Tokens / Color', type: 'Tokens / Type', space: 'Tokens / Spacing and shape' } as const
const PARTS = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing'] as const

function flat(tree: unknown, prefix = ''): Flat {
  const out: Flat = {}
  if (!tree || typeof tree !== 'object') return out
  for (const [k, v] of Object.entries(tree as Record<string, unknown>)) {
    const name = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object' && '$value' in v) out[name] = v as Flat[string]
    else Object.assign(out, flat(v, name))
  }
  return out
}

/** A token's literal value in one file, following links inside the file (links across files carry their value). */
function literal(tokens: Flat, name: string, seen = 0): unknown {
  const t = tokens[name]
  if (!t || seen > 20) return undefined
  if (typeof t.$value === 'string' && /^\{[^}]+\}$/.test(t.$value)) return literal(tokens, t.$value.slice(1, -1), seen + 1)
  return t.$value
}
const num = (v: unknown) => (typeof v === 'number' ? v : v && typeof v === 'object' && 'value' in v ? Number((v as { value: number }).value) : NaN)
const hexOf = (v: unknown) => (v && typeof v === 'object' && 'hex' in v ? String((v as { hex: string }).hex) : null)
const alphaOf = (v: unknown) => (v && typeof v === 'object' && 'alpha' in v ? Number((v as { alpha: number }).alpha) : 1)
const fig = (name: string) => name.split('.').join('/')
const ratio = (a: string | null, b: string | null) => (a && b ? Math.round(wcagContrast(a, b) * 100) / 100 : null)

interface TypeRole { ref: string; parts: string[]; f: string; w: number; s: number; lh: number; ls: number }

/** Build the specimen page steps from a project's DTCG token files. */
export function toFigmaSpecimen(files: Record<string, unknown>, opts: FigmaOptions = {}): SpecimenStep[] {
  const exp = toFigma(files, opts)
  const coll = (name: string) => exp.collections.find(c => c.name === name)
  const prim = coll('Primitives')
  const roles = coll('Roles')
  const primFlat = prim ? flat(exp.files[prim.modes[0].file]) : {}
  const roleModes = roles ? roles.modes.map(m => ({ name: m.name, tokens: flat(exp.files[m.file]) })) : []
  const roleFlat = roleModes[0]?.tokens ?? {}
  const ref = (collection: string, name: string) => `${collection}|${fig(name)}`
  const where = (name: string) => (name in roleFlat ? 'Roles' : name in primFlat ? 'Primitives' : null)
  const refOf = (name: string) => { const c = where(name); return c ? ref(c, name) : null }

  // Type roles, from the split parts.
  const typeRoles: Record<string, TypeRole> = {}
  const allFlat = { ...primFlat, ...roleFlat }
  const tokensFor = (name: string) => (name in roleFlat ? roleFlat : primFlat)
  for (const name of Object.keys(allFlat)) {
    if (!name.endsWith('.font-size')) continue
    const base = name.slice(0, -'.font-size'.length)
    const t = tokensFor(name)
    const parts = PARTS.filter(p => `${base}.${p}` in allFlat)
    const family = literal(t, `${base}.font-family`)
    typeRoles[base] = {
      ref: `${where(name)}|${fig(base)}`,
      parts: [...parts],
      f: typeof family === 'string' ? family : 'Inter',
      w: num(literal(t, `${base}.font-weight`)) || 400,
      s: num(literal(t, name)) || 16,
      lh: num(literal(t, `${base}.line-height`)) || Math.round((num(literal(t, name)) || 16) * 1.4),
      ls: num(literal(t, `${base}.letter-spacing`)) || 0,
    }
  }
  const pickType = (...names: string[]) => names.map(n => Object.keys(typeRoles).find(k => k.endsWith(`.${n}`))).find(Boolean)
  const typeOf = (...names: string[]) => { const k = pickType(...names); return k ? typeRoles[k] : null }
  const chrome = {
    surface: refOf('color.surface'),
    text: refOf('color.on-surface'),
    muted: refOf('color.on-surface-muted') ?? refOf('color.on-surface'),
    raised: refOf('color.surface-raised') ?? refOf('color.surface'),
    border: refOf('color.border') ?? refOf('color.border-strong'),
    accent: refOf('color.primary') ?? refOf('color.on-surface'),
    container: refOf('color.primary-container') ?? refOf('color.surface-raised') ?? refOf('color.surface'),
  }
  const labels = {
    title: typeOf('heading-xl', 'title', 'heading-lg'),
    heading: typeOf('heading-md', 'heading-sm', 'heading-lg'),
    label: typeOf('label', 'body-sm', 'body'),
    caption: typeOf('caption', 'body-sm', 'label'),
    code: typeOf('code', 'mono', 'caption'),
  }
  // Space steps for the pages' own padding and gaps, when the project has them.
  const spaceAt = (px: number) => {
    const hit = Object.keys(primFlat).find(n => /^space\./.test(n) && num(primFlat[n].$value) === px)
    return hit ? ref('Primitives', hit) : null
  }
  const gaps = { xs: spaceAt(4), sm: spaceAt(8), md: spaceAt(16), lg: spaceAt(24), xl: spaceAt(48) ?? spaceAt(40) ?? spaceAt(32) }
  const shared = { ns: 'sistema', modes: roleModes.map(m => m.name), chrome, labels, gaps }
  const step = (page: keyof typeof SPECIMEN_PAGES, does: string, data: Record<string, unknown>): SpecimenStep => ({
    name: `specimen-${page}`,
    does,
    code: `const D = ${JSON.stringify({ ...shared, page: SPECIMEN_PAGES[page], ...data })};\n${SPECIMEN_RUNTIME}`,
  })

  // Color: ramps, then each role in every theme mode, with the contrast against its pair.
  const ramps: Array<{ name: string; stops: Array<{ label: string; ref: string }> }> = []
  for (const name of Object.keys(primFlat)) {
    if (primFlat[name].$type !== 'color') continue
    const parts = name.split('.')
    const group = parts.slice(0, -1).join('.')
    const r = ramps.find(x => x.name === group) ?? ramps[ramps.push({ name: group, stops: [] }) - 1]
    r.stops.push({ label: parts[parts.length - 1], ref: ref('Primitives', name) })
  }
  const colorRoles = Object.keys(roleFlat).filter(n => roleFlat[n].$type === 'color' && n.startsWith('color.')).map(n => n.slice('color.'.length))
  const pairs = rolePairs(colorRoles)
  const hex = (role: string, mode: number) => hexOf(literal(roleModes[mode].tokens, `color.${role}`))
  const roleRows = colorRoles.map(role => {
    const asFg = pairs.find(p => p.foreground === role)
    const asBg = pairs.find(p => p.background === role)
    const translucent = alphaOf(literal(roleFlat, `color.${role}`)) < 1
    const kind = /border|outline|divider|stroke|ring/.test(role) ? 'stroke' : asFg || /^on-|^link|(^|-)text($|-)/.test(role) ? 'text' : 'fill'
    const other = kind === 'fill' ? asBg?.foreground : asFg?.background
    const ratios = roleModes.map((_, i) => (other && !translucent ? ratio(hex(role, i), hex(other, i)) : null))
    return {
      role,
      ref: ref('Roles', `color.${role}`),
      kind,
      other: other ? ref('Roles', `color.${other}`) : null,
      otherName: other ?? null,
      ratios,
      group: role.replace(/^on-/, '').split('-')[0],
    }
  })

  // Each group once, in the order it first appears.
  const groupOrder = [...new Set(roleRows.map(r => r.group))]
  roleRows.sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group))

  // Type: every role, with what it's set in.
  const typeRows = Object.entries(typeRoles).map(([name, t]) => ({ name: name.split('.').slice(1).join('.') || name, ...t }))

  // Spacing and shape.
  const dims = (prefix: RegExp) => Object.keys(primFlat).filter(n => prefix.test(n) && primFlat[n].$type === 'dimension').map(n => ({ name: n, ref: ref('Primitives', n), px: num(primFlat[n].$value) }))
  const spacing = [...dims(/^space\./), ...dims(/^layout\./)]
  const radii = dims(/^radius\./)
  const set = readTokenFiles(files)
  const shadowNames = [...set.base.entries()].filter(([, t]) => t.type === 'shadow').map(([n]) => n)
  const themes = Object.entries(set.modes).filter(([, m]) => m.kind === 'theme').map(([m]) => m)

  const steps = [
    step('color', 'Draws the Color page: each palette ramp, and each color role in every theme with the contrast against its pair.', { ramps, roles: roleRows }),
    step('type', 'Draws the Type page: each type role set in its own family, size, weight, line height, and letter spacing.', { types: typeRows }),
  ]
  if (spacing.length || radii.length || shadowNames.length) {
    steps.push(step('space', 'Draws the Spacing and shape page: spacing and layout sizes, radii, and elevation with the effect styles.', {
      spacing,
      radii,
      shadows: shadowNames.map(n => ({ name: n, keys: [n, ...themes.map(t => `${n}@${t}`)] })),
    }))
  }
  return steps
}

/**
 * The runtime every specimen page carries after its data block `D`. Plain Plugin API.
 * It finds the variables by Sistema's collection marks, redraws only what it drew before
 * (marked frames on a marked page), and reports any binding that failed.
 */
export const SPECIMEN_RUNTIME = String.raw`const NS = D.ns;
const mark = (o, k) => o.getSharedPluginData(NS, k);
const report = { page: D.page, nodes: 0, unbound: [], fonts: [], errors: [] };
const note = (list, s) => { if (!report[list].includes(s)) report[list].push(s); };
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const colBy = {};
for (const c of cols) { const n = mark(c, 'collection'); if (n) colBy[n] = c; }
if (!colBy.Roles && !colBy.Primitives) return { page: D.page, error: 'No Sistema collections in this file. Run the setup steps first.' };
const V = {};
for (const v of await figma.variables.getLocalVariablesAsync()) for (const n in colBy) if (v.variableCollectionId === colBy[n].id) V[n + '|' + v.name] = v;
const vget = (r) => (r && V[r]) || null;
const available = await figma.listAvailableFontsAsync();
const STYLE = { 100: ['Thin'], 200: ['Extra Light', 'ExtraLight'], 300: ['Light'], 400: ['Regular'], 500: ['Medium'], 600: ['Semi Bold', 'SemiBold'], 700: ['Bold'], 800: ['Extra Bold', 'ExtraBold'], 900: ['Black'] };
const loaded = {};
const fontFor = async (family, weight) => {
  let fam = family;
  let styles = available.filter(f => f.fontName.family === fam).map(f => f.fontName.style);
  if (!styles.length) { note('fonts', family + ' isn\'t available in this Figma account, so Inter stands in'); fam = 'Inter'; styles = available.filter(f => f.fontName.family === fam).map(f => f.fontName.style); }
  const w = Math.round((weight || 400) / 100) * 100;
  const style = (STYLE[w] || ['Regular']).find(s => styles.includes(s)) || (styles.includes('Regular') ? 'Regular' : styles[0]);
  const fn = { family: fam, style };
  const key = fam + '|' + style;
  if (!loaded[key]) { await figma.loadFontAsync(fn); loaded[key] = true; }
  return fn;
};
const PLAIN = { r: 0.5, g: 0.5, b: 0.5 };
const paint = (r) => { const v = vget(r); if (!v) { if (r) note('unbound', r); return { type: 'SOLID', color: PLAIN }; } return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: PLAIN }, 'color', v); };
const fill = (node, r) => { node.fills = [paint(r)]; };
const stroke = (node, r) => { node.strokes = [paint(r)]; node.strokeWeight = 1; };
const bind = (node, field, r) => { const v = vget(r); if (!v) { if (r) note('unbound', r); return false; } try { node.setBoundVariable(field, v); return true; } catch (e) { note('errors', field + ' to ' + r + ': ' + e.message); return false; } };
const SIZE = { xs: 4, sm: 8, md: 16, lg: 24, xl: 48 };
const box = (name, dir, gap, pad) => {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.fills = [];
  f.clipsContent = false;
  if (gap) { f.itemSpacing = SIZE[gap]; bind(f, 'itemSpacing', D.gaps[gap]); }
  if (pad) { for (const side of ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight']) { f[side] = SIZE[pad]; bind(f, side, D.gaps[pad]); } }
  report.nodes++;
  return f;
};
const FIELDS = [['fontFamily', 'font-family'], ['fontSize', 'font-size'], ['fontWeight', 'font-weight'], ['lineHeight', 'line-height'], ['letterSpacing', 'letter-spacing']];
const text = async (chars, role, color, width) => {
  const t = figma.createText();
  const r = role || { f: 'Inter', w: 400, s: 14, lh: 20, ls: 0, parts: [] };
  t.fontName = await fontFor(r.f, r.w);
  t.characters = String(chars);
  t.fontSize = r.s;
  t.lineHeight = { unit: 'PIXELS', value: r.lh };
  t.letterSpacing = { unit: 'PIXELS', value: r.ls || 0 };
  if (role && role.ref) for (const [field, part] of FIELDS) if (r.parts.includes(part)) bind(t, field, role.ref + '/' + part);
  fill(t, color);
  if (width) { t.textAutoResize = 'HEIGHT'; t.resize(width, t.height); }
  report.nodes++;
  return t;
};
const rect = (name, w, h, color) => { const r = figma.createRectangle(); r.name = name; r.resize(Math.max(w, 0.01), Math.max(h, 0.01)); if (color) fill(r, color); report.nodes++; return r; };
const L = D.labels, CH = D.chrome;

// The page: found by Sistema's mark; only what Sistema drew there is removed.
let page = figma.root.children.find(p => mark(p, 'specimen') === D.page);
if (!page) { page = figma.createPage(); page.name = D.page; page.setSharedPluginData(NS, 'specimen', D.page); }
await figma.setCurrentPageAsync(page);
for (const n of page.children.slice()) if (mark(n, 'managed') === 'true') n.remove();
const root = box(D.page, 'VERTICAL', 'xl', 'xl');
root.setSharedPluginData(NS, 'managed', 'true');
fill(root, CH.surface);
root.appendChild(await text(D.page.replace(/^Tokens \/ /, ''), L.title, CH.text));
const section = async (title, intro) => {
  const s = box(title, 'VERTICAL', 'md');
  s.appendChild(await text(title, L.heading, CH.text));
  if (intro) s.appendChild(await text(intro, L.caption, CH.muted, 720));
  root.appendChild(s);
  return s;
};
const themed = (name) => {
  const row = box(name, 'HORIZONTAL', 'lg');
  const columns = D.modes.map(m => {
    const col = box(m, 'VERTICAL', 'md', 'xl');
    fill(col, CH.surface);
    stroke(col, CH.border);
    col.cornerRadius = 12;
    col.clipsContent = true;
    if (colBy.Roles) { const mode = colBy.Roles.modes.find(x => x.name === m); if (mode) col.setExplicitVariableModeForCollection(colBy.Roles, mode.modeId); }
    row.appendChild(col);
    return col;
  });
  return { row, columns };
};

if (D.ramps) {
  const s = await section('Palette', 'Each ramp from the primitives. Designs use the roles below; the ramps are what the roles link to.');
  for (const ramp of D.ramps) {
    const row = box(ramp.name, 'HORIZONTAL', 'xs');
    const name = await text(ramp.name.replace(/^palette\./, ''), L.label, CH.text, 120);
    row.appendChild(name);
    for (const stop of ramp.stops) {
      const cell = box(stop.label, 'VERTICAL', 'xs');
      const sw = rect(stop.label, 48, 48, stop.ref);
      cell.appendChild(sw);
      cell.appendChild(await text(stop.label, L.caption, CH.muted, 48));
      row.appendChild(cell);
    }
    s.appendChild(row);
  }
}

if (D.roles) {
  const s = await section('Roles', 'Each color role in every theme. Text roles are shown on the surface they pair with, surfaces with the text that pairs with them, and borders on their surface, with the contrast between the two.');
  const { row, columns } = themed('Roles by theme');
  for (const [i, col] of columns.entries()) {
    col.appendChild(await text(D.modes[i], L.heading, CH.text));
    let group = null;
    for (const r of D.roles) {
      if (r.group !== group) { group = r.group; col.appendChild(await text(group, L.label, CH.muted)); }
      const line = box(r.role, 'HORIZONTAL', 'md');
      line.counterAxisAlignItems = 'CENTER';
      const sample = box('sample', 'HORIZONTAL', null, 'sm');
      sample.primaryAxisSizingMode = 'FIXED'; sample.counterAxisSizingMode = 'FIXED';
      sample.resize(88, 44);
      sample.primaryAxisAlignItems = 'CENTER'; sample.counterAxisAlignItems = 'CENTER';
      sample.cornerRadius = 6;
      if (r.kind === 'text') { fill(sample, r.other || CH.surface); sample.appendChild(await text('Aa', L.label, r.ref)); }
      else if (r.kind === 'stroke') { fill(sample, r.other || CH.surface); const inner = rect('border', 56, 24, null); inner.fills = []; stroke(inner, r.ref); inner.cornerRadius = 4; sample.appendChild(inner); }
      else { fill(sample, r.ref); stroke(sample, CH.border); if (r.other) sample.appendChild(await text('Aa', L.label, r.other)); }
      line.appendChild(sample);
      line.appendChild(await text(r.role, L.code, CH.text, 220));
      const ratio = r.ratios[i];
      line.appendChild(await text(ratio ? ratio.toFixed(2) + ':1 with ' + r.otherName : '', L.caption, CH.muted, 200));
      col.appendChild(line);
    }
  }
  s.appendChild(row);
}

if (D.types) {
  const s = await section('Type roles', 'Each type role, set from its variables: family, size, weight, line height, and letter spacing.');
  for (const t of D.types) {
    const line = box(t.name, 'HORIZONTAL', 'lg');
    const meta = box('meta', 'VERTICAL', 'xs');
    meta.appendChild(await text(t.name, L.label, CH.text, 220));
    const px = (n) => (Math.round(n * 10) / 10) + 'px';
    meta.appendChild(await text(t.f + ' ' + t.w + ', ' + px(t.s) + ' on ' + px(t.lh) + (t.ls ? ', ' + px(t.ls) + ' tracking' : ''), L.caption, CH.muted, 220));
    line.appendChild(meta);
    line.appendChild(await text('The quick brown fox jumps over the lazy dog', t, CH.text, 760));
    s.appendChild(line);
  }
}

if (D.spacing && D.spacing.length) {
  const s = await section('Spacing and layout', 'Each bar is as long as the value it shows.');
  for (const d of D.spacing) {
    const line = box(d.name, 'HORIZONTAL', 'md');
    line.counterAxisAlignItems = 'CENTER';
    line.appendChild(await text(d.name, L.code, CH.text, 220));
    const bar = rect(d.name, d.px, 16, CH.accent);
    bind(bar, 'width', d.ref);
    line.appendChild(bar);
    line.appendChild(await text(d.px + 'px', L.caption, CH.muted));
    s.appendChild(line);
  }
}

if (D.radii && D.radii.length) {
  const s = await section('Radius', null);
  const row = box('radii', 'HORIZONTAL', 'lg');
  for (const d of D.radii) {
    const cell = box(d.name, 'VERTICAL', 'sm');
    const r = rect(d.name, 96, 96, CH.container);
    stroke(r, CH.border);
    for (const corner of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) { r[corner] = Math.min(d.px, 48); bind(r, corner, d.ref); }
    cell.appendChild(r);
    cell.appendChild(await text(d.name, L.code, CH.text));
    cell.appendChild(await text(d.px + 'px', L.caption, CH.muted));
    row.appendChild(cell);
  }
  s.appendChild(row);
}

if (D.shadows && D.shadows.length) {
  const s = await section('Elevation', 'Each shadow as an effect style, on a raised surface, in every theme.');
  const styles = await figma.getLocalEffectStylesAsync();
  const { row, columns } = themed('Elevation by theme');
  for (const [i, col] of columns.entries()) {
    col.appendChild(await text(D.modes[i], L.heading, CH.text));
    const cards = box('cards', 'HORIZONTAL', 'lg');
    for (const sh of D.shadows) {
      const key = i === 0 ? sh.keys[0] : (sh.keys.find(k => k.toLowerCase().endsWith('@' + D.modes[i].toLowerCase())) || sh.keys[0]);
      const style = styles.find(x => mark(x, 'token') === key) || styles.find(x => mark(x, 'token') === sh.keys[0]);
      const card = box(sh.name, 'VERTICAL', 'xs', 'md');
      card.primaryAxisSizingMode = 'FIXED'; card.counterAxisSizingMode = 'FIXED';
      card.resize(160, 96);
      card.cornerRadius = 8;
      fill(card, CH.raised);
      if (style) await card.setEffectStyleIdAsync(style.id); else note('unbound', 'effect style ' + sh.name + ' (run the styles step)');
      card.appendChild(await text(sh.name.replace(/^shadow\./, ''), L.label, CH.text));
      cards.appendChild(card);
    }
    col.appendChild(cards);
  }
  s.appendChild(row);
}

root.x = 0; root.y = 0;
return { ...report, rootId: root.id, pageId: page.id, size: [Math.round(root.width), Math.round(root.height)] };`
