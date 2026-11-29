import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { fingerprintText, hash, scopesByName, STEP_BUDGET, toFigmaSetup, type FigmaSetup } from './figma-setup'

const site = () => {
  const dir = path.join(process.cwd(), 'tokens/src')
  return Object.fromEntries(readdirSync(dir).map(f => [f, JSON.parse(readFileSync(path.join(dir, f), 'utf8'))]))
}
const tok = (type: string, value: unknown, description?: string) => ({ $type: type, $value: value, ...(description ? { $description: description } : {}) })

/**
 * A fake of the parts of Figma's Plugin API the setup uses: only published calls, numbers kept as
 * 32-bit floats as Figma keeps them. It checks the logic, not Figma itself (the V7.5 run does that).
 */
function fakeFigma() {
  let next = 1
  const id = (p: string) => `${p}:${next++}`
  const plugin = () => {
    const data = new Map<string, string>()
    return {
      setSharedPluginData: (ns: string, k: string, v: string) => void data.set(`${ns}|${k}`, v),
      getSharedPluginData: (ns: string, k: string) => data.get(`${ns}|${k}`) ?? '',
    }
  }
  const f32 = (v: unknown): unknown => {
    if (typeof v === 'number') return Math.fround(v)
    if (v && typeof v === 'object' && 'r' in v) return Object.fromEntries(Object.entries(v).map(([k, n]) => [k, Math.fround(n as number)]))
    return v
  }
  const collections: any[] = []
  const variables: any[] = []
  const styles: any[] = []
  const figma = {
    variables: {
      getLocalVariableCollectionsAsync: async () => collections.slice(),
      getLocalVariablesAsync: async () => variables.slice(),
      createVariableCollection(name: string) {
        const modeId = id('m')
        const c = {
          id: id('VariableCollectionId'), name, modes: [{ modeId, name: 'Mode 1' }], ...plugin(),
          renameMode(m: string, n: string) { this.modes.find((x: any) => x.modeId === m)!.name = n },
          addMode(n: string) { const m = id('m'); this.modes.push({ modeId: m, name: n }); return m },
        }
        collections.push(c)
        return c
      },
      createVariable(name: string, col: any, type: string) {
        const v = {
          id: id('VariableID'), name, resolvedType: type, variableCollectionId: col.id, valuesByMode: {} as Record<string, unknown>,
          description: '', scopes: ['ALL_SCOPES'], codeSyntax: {} as Record<string, string>, ...plugin(),
          setValueForMode(m: string, val: unknown) { this.valuesByMode[m] = f32(val) },
          setVariableCodeSyntax(p: string, s: string) { this.codeSyntax[p] = s },
          remove() { variables.splice(variables.indexOf(this), 1) },
        }
        variables.push(v)
        return v
      },
      createVariableAlias: (v: any) => ({ type: 'VARIABLE_ALIAS', id: v.id }),
    },
    getLocalEffectStylesAsync: async () => styles.slice(),
    createEffectStyle() {
      const s = { id: id('S'), name: '', effects: [], description: '', ...plugin() }
      styles.push(s)
      return s
    },
  }
  return { figma, collections, variables, styles }
}

const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor
const run = (figma: unknown, code: string) => new AsyncFunction('figma', code)(figma)
const writeAll = async (figma: unknown, setup: FigmaSetup) => {
  const results = []
  for (const s of setup.steps) results.push(await run(figma, s.code))
  return results
}

const files = {
  'palette.json': {
    palette: { neutral: { '50': tok('color', '#FBFBFC'), '900': tok('color', '#171B20') } },
    space: { '4': tok('dimension', '1rem') },
    radius: { md: tok('dimension', '6px') },
    font: { sans: tok('fontFamily', ['Inter', 'sans-serif']) },
    size: { base: tok('dimension', '16px') },
  },
  'color.json': {
    color: {
      surface: tok('color', '{palette.neutral.50}', 'The page.'),
      'on-surface': tok('color', '{palette.neutral.900}', 'Main text.'),
      border: tok('color', '{palette.neutral.900}'),
    },
    type: { body: tok('typography', { fontFamily: '{font.sans}', fontSize: '{size.base}', fontWeight: 400, lineHeight: 1.5 }) },
  },
  'color.dark.json': {
    color: { surface: tok('color', '{palette.neutral.900}'), 'on-surface': tok('color', '{palette.neutral.50}'), border: tok('color', '{palette.neutral.50}') },
  },
  'shape.json': {
    shadow: { raised: tok('shadow', [{ offsetX: '0px', offsetY: '1px', blur: '2px', spread: '0px', color: 'rgba(0, 0, 0, 0.1)' }], 'Cards.') },
  },
}

describe('scopes', () => {
  it('reads roles by name', () => {
    expect(scopesByName('color.on-surface', 'COLOR')).toEqual(['TEXT_FILL', 'SHAPE_FILL'])
    expect(scopesByName('color.link', 'COLOR')).toEqual(['TEXT_FILL', 'SHAPE_FILL'])
    expect(scopesByName('color.border-strong', 'COLOR')).toEqual(['STROKE_COLOR'])
    expect(scopesByName('color.surface', 'COLOR')).toBeNull()
    expect(scopesByName('color.primary-container', 'COLOR')).toBeNull()
    expect(scopesByName('color.error', 'COLOR')).toEqual(['ALL_FILLS', 'STROKE_COLOR'])
    expect(scopesByName('radius.md', 'FLOAT')).toEqual(['CORNER_RADIUS'])
    expect(scopesByName('space.4', 'FLOAT')).toEqual(['GAP'])
    expect(scopesByName('layout.control-height', 'FLOAT')).toEqual(['WIDTH_HEIGHT'])
    expect(scopesByName('type.body.line-height', 'FLOAT')).toEqual(['LINE_HEIGHT'])
  })
  it('gives color primitives every color picker, other primitives their group\'s use, or none when hidden', () => {
    const vars = (s: FigmaSetup) => s.steps.flatMap(st => JSON.parse(st.code.slice('const D = '.length, st.code.indexOf(';\n'))).vars)
    const scoped = vars(toFigmaSetup(files))
    const byName = (n: string, list = scoped) => list.find((v: any) => v.n === n)
    expect(byName('palette/neutral/900').s).toEqual(['ALL_FILLS', 'EFFECT_COLOR', 'STROKE_COLOR'])
    expect(byName('palette/neutral/50').s).toEqual(byName('palette/neutral/900').s)
    expect(byName('size/base').s).toEqual(['FONT_SIZE'])
    expect(byName('font/sans').s).toEqual(['FONT_FAMILY'])
    expect(byName('space/4').s).toEqual(['GAP'])
    expect(byName('color/surface').s).toEqual(['FRAME_FILL', 'SHAPE_FILL'])
    const hidden = vars(toFigmaSetup(files, { primitives: 'hidden' }))
    expect(byName('palette/neutral/900', hidden).s).toEqual([])
    expect(byName('color/surface', hidden).s).toEqual(['FRAME_FILL', 'SHAPE_FILL'])
  })
})

describe('toFigmaSetup', () => {
  it('writes collections, modes, links, marks, descriptions, scopes, and code syntax', async () => {
    const setup = toFigmaSetup(files)
    const f = fakeFigma()
    const [res] = await writeAll(f.figma, setup)
    expect(res.errors).toEqual([])
    expect(f.collections.map(c => [c.name, c.modes.map((m: any) => m.name)])).toEqual([['Primitives', ['Value']], ['Roles', ['Light', 'Dark']]])
    const v = (n: string) => f.variables.find(x => x.name === n)
    const surface = v('color/surface')
    const roles = f.collections[1]
    expect(surface.valuesByMode[roles.modes[0].modeId]).toEqual({ type: 'VARIABLE_ALIAS', id: v('palette/neutral/50').id })
    expect(surface.valuesByMode[roles.modes[1].modeId]).toEqual({ type: 'VARIABLE_ALIAS', id: v('palette/neutral/900').id })
    expect(surface.description).toBe('The page.')
    expect(surface.codeSyntax).toEqual({ WEB: 'var(--color-surface)' })
    expect(surface.getSharedPluginData('sistema', 'managed')).toBe('true')
    expect(surface.getSharedPluginData('sistema', 'token')).toBe('color.surface')
    expect(v('palette/neutral/50').codeSyntax).toEqual({})
    expect(v('type/body/font-size').codeSyntax).toEqual({})
    expect(v('space/4').codeSyntax).toEqual({ WEB: 'var(--space-4)' })
    expect(v('space/4').valuesByMode[f.collections[0].modes[0].modeId]).toBe(16)
  })

  it('adds nothing when run again, and the check finds no differences', async () => {
    const setup = toFigmaSetup(files)
    const f = fakeFigma()
    await writeAll(f.figma, setup)
    const ids = f.variables.map(v => v.id)
    const [again] = await writeAll(f.figma, setup)
    expect(again.created).toEqual([])
    expect(again.updated).toBe(ids.length)
    expect(f.variables.map(v => v.id)).toEqual(ids)
    expect(f.collections).toHaveLength(2)
    const check = await run(f.figma, setup.check.code)
    expect(check).toMatchObject({ checked: ids.length, missing: [], different: [], unmarked: [] })
  })

  it('updates a changed value in place, and the check reports the difference before the update', async () => {
    const f = fakeFigma()
    await writeAll(f.figma, toFigmaSetup(files))
    const changed = structuredClone(files)
    changed['palette.json'].palette.neutral['900'] = tok('color', '#101418')
    const setup = toFigmaSetup(changed)
    expect((await run(f.figma, setup.check.code)).different).toEqual(['palette/neutral/900'])
    const count = f.variables.length
    await writeAll(f.figma, setup)
    expect(f.variables).toHaveLength(count)
    expect((await run(f.figma, setup.check.code)).different).toEqual([])
  })

  it('leaves alone a same-named variable Sistema didn\'t create, unless told to adopt it', async () => {
    const f = fakeFigma()
    const col = f.figma.variables.createVariableCollection('Primitives')
    col.setSharedPluginData('sistema', 'collection', 'Primitives')
    col.renameMode(col.modes[0].modeId, 'Value')
    const theirs = f.figma.variables.createVariable('palette/neutral/50', col, 'COLOR')
    theirs.setValueForMode(col.modes[0].modeId, { r: 1, g: 0, b: 0, a: 1 })
    const plan = await run(f.figma, toFigmaSetup(files).plan.code)
    expect(plan.conflicts).toEqual([{ name: 'palette/neutral/50', reason: 'exists and wasn\'t created by Sistema' }])
    const [res] = await writeAll(f.figma, toFigmaSetup(files))
    expect(res.conflicts.map((c: any) => c.name)).toEqual(['palette/neutral/50'])
    expect(theirs.valuesByMode[col.modes[0].modeId]).toEqual({ r: 1, g: 0, b: 0, a: 1 })
    expect(theirs.getSharedPluginData('sistema', 'managed')).toBe('')
    // The role still links to it by name.
    const surface = f.variables.find(v => v.name === 'color/surface')
    expect(Object.values(surface.valuesByMode)[0]).toEqual({ type: 'VARIABLE_ALIAS', id: theirs.id })
    await writeAll(f.figma, toFigmaSetup(files, { adopt: true }))
    expect(theirs.getSharedPluginData('sistema', 'managed')).toBe('true')
    expect(f.variables.filter(v => v.name === 'palette/neutral/50')).toHaveLength(1)
  })

  it('doesn\'t write into a collection with Sistema\'s name that Sistema didn\'t create, unless told to adopt it', async () => {
    const f = fakeFigma()
    const theirs = f.figma.variables.createVariableCollection('Roles')
    const plan = await run(f.figma, toFigmaSetup(files).plan.code)
    expect(plan.collections.find((c: any) => c.name === 'Roles').state).toBe('other')
    const [res] = await writeAll(f.figma, toFigmaSetup(files))
    expect(res.conflicts.some((c: any) => c.name === 'color/surface')).toBe(true)
    expect(f.variables.some(v => v.variableCollectionId === theirs.id)).toBe(false)
    await writeAll(f.figma, toFigmaSetup(files, { adopt: true }))
    expect(theirs.modes.map((m: any) => m.name)).toEqual(['Mode 1', 'Light', 'Dark'])
    expect(f.variables.filter(v => v.variableCollectionId === theirs.id).length).toBeGreaterThan(0)
  })

  it('finds a renamed collection by its mark, and names it back', async () => {
    const f = fakeFigma()
    await writeAll(f.figma, toFigmaSetup(files))
    f.collections[1].name = 'Theme'
    const [res] = await writeAll(f.figma, toFigmaSetup(files))
    expect(res.created).toEqual([])
    expect(res.renamed).toEqual([{ from: 'Theme', to: 'Roles' }])
    expect(f.collections).toHaveLength(2)
  })

  it('removes only variables Sistema created whose tokens are gone', async () => {
    const f = fakeFigma()
    await writeAll(f.figma, toFigmaSetup(files))
    const mine = f.figma.variables.createVariable('color/extra', f.collections[1], 'COLOR')
    void mine
    const fewer = structuredClone(files) as any
    delete fewer['color.json'].color.border
    delete fewer['color.dark.json'].color.border
    const setup = toFigmaSetup(fewer)
    expect((await run(f.figma, setup.plan.code)).stale).toEqual(['color/border'])
    expect(await run(f.figma, setup.remove.code)).toEqual({ op: 'remove', removed: ['color/border'] })
    expect(f.variables.some(v => v.name === 'color/extra')).toBe(true)
  })

  it('makes shadows into effect styles, per theme when they differ', async () => {
    const setup = toFigmaSetup(files)
    expect(setup.summary.styles).toBe(1)
    const f = fakeFigma()
    const res = await run(f.figma, setup.styles!.code)
    expect(res.created).toEqual(['shadow/raised'])
    expect(f.styles[0].effects[0]).toMatchObject({ type: 'DROP_SHADOW', offset: { x: 0, y: 1 }, radius: 2, color: { a: 0.1 } })
    expect((await run(f.figma, setup.styles!.code)).updated).toEqual(['shadow/raised'])
    const themed = structuredClone(files) as any
    themed['shape.dark.json'] = { shadow: { raised: tok('shadow', [{ offsetX: '0px', offsetY: '2px', blur: '4px', spread: '0px', color: 'rgba(0, 0, 0, 0.4)' }]) } }
    expect(toFigmaSetup(themed).summary.styles).toBe(2)
  })

  it('reads descriptions back as Figma returns them, with HTML entities', async () => {
    const setup = toFigmaSetup(files)
    const f = fakeFigma()
    await writeAll(f.figma, setup)
    const v = f.variables.find(x => x.name === 'color/surface')
    v.description = 'The page&#39;s &amp; &quot;base&quot;'
    const changed = structuredClone(files) as any
    changed['color.json'].color.surface.$description = 'The page\'s & "base"'
    expect((await run(f.figma, toFigmaSetup(changed).check.code)).different).toEqual([])
  })

  it('keeps the fingerprint in step with Figma\'s 32-bit values', () => {
    const v = { t: 'COLOR', v: [{ r: 0.1255, g: 0.0005, b: 1, a: 1 }], s: [], d: '' }
    const stored = { ...v, v: [{ r: Math.fround(0.1255), g: Math.fround(0.0005), b: 1, a: 1 }] }
    expect(hash(fingerprintText(v, ['Primitives'], 'Primitives'))).toBe(hash(fingerprintText(stored, ['Primitives'], 'Primitives')))
  })
})

describe('Sistema\'s own tokens', () => {
  const setup = toFigmaSetup(site())
  it('fit each step under use_figma\'s code limit', () => {
    for (const s of [setup.plan, ...setup.steps, setup.check, setup.remove, setup.styles!]) expect(s.code.length).toBeLessThan(STEP_BUDGET + 2000)
    expect(setup.steps.length).toBeGreaterThan(1)
  })
  it('set up every variable, link, and style, and check clean', async () => {
    const f = fakeFigma()
    const results = await writeAll(f.figma, setup)
    expect(results.flatMap(r => r.errors)).toEqual([])
    expect(f.variables).toHaveLength(setup.summary.variables)
    expect(await run(f.figma, setup.check.code)).toMatchObject({ missing: [], different: [], unmarked: [] })
    expect((await run(f.figma, setup.styles!.code)).created.length).toBe(setup.summary.styles)
  })
  it('give every compiled role the custom property the CSS has', () => {
    const css = readFileSync(path.join(process.cwd(), 'src/styles/tokens/generated.css'), 'utf8')
    const vars = setup.steps.flatMap(st => JSON.parse(st.code.slice('const D = '.length, st.code.indexOf(';\n'))).vars)
    const syntax = vars.filter((v: any) => v.w).map((v: any) => v.w.slice(4, -1))
    expect(syntax.length).toBeGreaterThan(100)
    for (const name of syntax) expect(css, name).toContain(`${name}:`)
  })
})
