import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { ALIAS_EXTENSION, toFigma, toFigmaColor, toPx, toSeconds } from './figma'

const site = () => {
  const dir = path.join(process.cwd(), 'tokens/src')
  return Object.fromEntries(readdirSync(dir).map(f => [f, JSON.parse(readFileSync(path.join(dir, f), 'utf8'))]))
}

const tok = (type: string, value: unknown, description?: string) => ({ $type: type, $value: value, ...(description ? { $description: description } : {}) })

describe('value conversions', () => {
  it('reads dimensions in px, converting rem and em', () => {
    expect(toPx('16px')).toEqual({ ok: true, px: 16 })
    expect(toPx('1.5rem')).toEqual({ ok: true, px: 24, from: '1.5rem' })
    expect(toPx({ value: 2, unit: 'rem' }, 10)).toEqual({ ok: true, px: 20, from: '2rem' })
    expect(toPx('50%').ok).toBe(false)
  })
  it('reads durations in seconds', () => {
    expect(toSeconds('200ms')).toEqual({ ok: true, s: 0.2 })
    expect(toSeconds({ value: 0.3, unit: 's' })).toEqual({ ok: true, s: 0.3 })
    expect(toSeconds('fast').ok).toBe(false)
  })
  it('writes colors as Figma sRGB objects, with alpha', () => {
    expect(toFigmaColor('#FF0000')).toEqual({ ok: true, color: { colorSpace: 'srgb', components: [1, 0, 0], alpha: 1, hex: '#FF0000' } })
    const c = toFigmaColor('rgba(0, 0, 0, 0.5)')
    expect(c.ok && c.color.alpha).toBe(0.5)
    expect(toFigmaColor({ colorSpace: 'oklch', components: [0.7, 0.4, 145] })).toMatchObject({ ok: true, mapped: true })
  })
})

describe('toFigma', () => {
  const files = {
    'palette.json': {
      palette: { blue: { '500': tok('color', '#1F5FD1'), '300': tok('color', '#7FA8F0') }, white: tok('color', '#FFFFFF') },
      space: { '4': tok('dimension', '1rem') },
      font: { sans: tok('fontFamily', ['Inter', 'sans-serif']) },
      ease: tok('cubicBezier', [0, 0, 0.2, 1]),
    },
    'color.json': { color: { primary: tok('color', '{palette.blue.500}', 'The main action.'), surface: tok('color', '{palette.white}'), link: tok('color', '{color.primary}') } },
    'color.dark.json': { color: { primary: tok('color', '{palette.blue.300}') } },
    'type.json': { type: { body: tok('typography', { fontFamily: '{font.sans}', fontSize: '16px', fontWeight: 400, lineHeight: 1.5, letterSpacing: '0px' }) } },
  }
  const out = toFigma(files)

  it('puts literals in Primitives and aliases in Roles, a file per theme', () => {
    expect(out.collections.map(c => [c.name, c.modes.map(m => m.name)])).toEqual([
      ['Primitives', ['Value']],
      ['Roles', ['Light', 'Dark']],
    ])
    expect(Object.keys(out.files).sort()).toEqual(['Primitives/Value.tokens.json', 'Roles/Dark.tokens.json', 'Roles/Light.tokens.json'])
  })

  it('aliases across collections through com.figma.aliasData, with the resolved value', () => {
    const light = out.files['Roles/Light.tokens.json'] as any
    const dark = out.files['Roles/Dark.tokens.json'] as any
    expect(light.color.primary.$extensions[ALIAS_EXTENSION]).toEqual({ targetVariableName: 'palette/blue/500', targetVariableSetName: 'Primitives', variableName: 'palette/blue/500', variableSetName: 'Primitives' })
    expect(light.color.primary.$value.hex).toBe('#1F5FD1')
    expect(dark.color.primary.$extensions[ALIAS_EXTENSION].targetVariableName).toBe('palette/blue/300')
    expect(light.color.primary.$description).toBe('The main action.')
  })

  it('keeps an alias inside the same collection as a DTCG alias', () => {
    expect((out.files['Roles/Light.tokens.json'] as any).color.link.$value).toBe('{color.primary}')
  })

  it('writes every token into every mode file, since Figma needs it in each', () => {
    const names = (f: any) => JSON.stringify(Object.keys(f.color)) + JSON.stringify(Object.keys(f.type.body))
    expect(names(out.files['Roles/Dark.tokens.json'])).toBe(names(out.files['Roles/Light.tokens.json']))
    expect((out.files['Roles/Dark.tokens.json'] as any).color.surface.$value.hex).toBe('#FFFFFF')
  })

  it('converts units and font stacks, and says so', () => {
    const prim = out.files['Primitives/Value.tokens.json'] as any
    expect(prim.space['4'].$value).toEqual({ value: 16, unit: 'px' })
    expect(prim.font.sans.$value).toBe('Inter')
    expect(out.converted.map(c => c.token)).toEqual(expect.arrayContaining(['space.4', 'font.sans', 'type.body']))
  })

  it('splits typography into variables Figma can bind', () => {
    const body = (out.files['Roles/Light.tokens.json'] as any).type.body
    expect(Object.keys(body)).toEqual(['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing'])
    expect(body['font-weight']).toMatchObject({ $type: 'number', $value: 400 })
    expect(body['line-height'].$value).toEqual({ value: 24, unit: 'px' })
    expect(body['font-family'].$extensions[ALIAS_EXTENSION].targetVariableName).toBe('font/sans')
  })

  it('reports what it can\'t carry instead of dropping it', () => {
    expect(out.not_carried).toEqual([expect.objectContaining({ token: 'ease', type: 'cubicBezier' })])
    expect(JSON.stringify(out.files)).not.toContain('"ease"')
  })

  it('uses a separate collection for density modes', () => {
    const r = toFigma({ 'space.json': { control: tok('dimension', '36px') }, 'space.compact.json': { control: tok('dimension', '28px') } })
    expect(r.collections).toEqual([{ name: 'Density', modes: [{ name: 'Default', file: 'Density/Default.tokens.json' }, { name: 'Compact', file: 'Density/Compact.tokens.json' }], variables: 1 }])
  })

  it('carries Sistema\'s own tokens: roles alias primitives, both themes as modes, only shadows left out', () => {
    const r = toFigma(site())
    expect(r.errors).toEqual([])
    expect(r.collections.map(c => c.name)).toEqual(['Primitives', 'Roles'])
    expect(r.collections[1].modes.map(m => m.name)).toEqual(['Light', 'Dark'])
    expect(new Set(r.not_carried.map(n => n.type))).toEqual(new Set(['shadow']))
    const light = r.files['Roles/Light.tokens.json'] as any
    expect(light.color['on-surface'].$extensions[ALIAS_EXTENSION].targetVariableSetName).toBe('Primitives')
  })

  it('matches the committed tokens/figma files (run npm run tokens after changing tokens/src)', () => {
    const r = toFigma(site())
    const dir = path.join(process.cwd(), 'tokens/figma')
    for (const [name, json] of Object.entries(r.files)) expect(JSON.parse(readFileSync(path.join(dir, name), 'utf8')), name).toEqual(json)
    const written = readdirSync(dir, { recursive: true }).map(String).filter(f => f.endsWith('.tokens.json'))
    expect(written.sort()).toEqual(Object.keys(r.files).sort())
  })
})

describe('the palette tool\'s Figma file', () => {
  it('is the Primitives file from the same export', async () => {
    const { toFigmaPalette } = await import('@/lib/palette-format')
    const stops = Object.fromEntries(['50','100','150','200','250','300','350','400','450','500','550','600','650','700','750','800','850','900','950'].map((s, i) => [s, { hex: `#${(i * 13).toString(16).padStart(2, '0')}2050`.toUpperCase(), contrast_white: 1, contrast_black: 1 }]))
    const file = toFigmaPalette(['accent'], { accent: { seed: '#1F5FD1', stops } }) as any
    expect(Object.keys(file.palette.accent)).toHaveLength(19)
    expect(file.palette.accent['500']).toEqual({ $type: 'color', $value: { colorSpace: 'srgb', components: expect.any(Array), alpha: 1, hex: stops['500'].hex } })
  })
})
