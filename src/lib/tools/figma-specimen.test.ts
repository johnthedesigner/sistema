import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { SPECIMEN_PAGES, toFigmaSpecimen } from './figma-specimen'
import { STEP_BUDGET, toFigmaSetup } from './figma-setup'

const site = () => {
  const dir = path.join(process.cwd(), 'tokens/src')
  return Object.fromEntries(readdirSync(dir).map(f => [f, JSON.parse(readFileSync(path.join(dir, f), 'utf8'))]))
}
const data = (code: string) => JSON.parse(code.slice('const D = '.length, code.indexOf(';\n')))
const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor

describe('toFigmaSpecimen on Sistema\'s own tokens', () => {
  const steps = toFigmaSpecimen(site())
  it('makes the three pages, each valid code under the step budget', () => {
    expect(steps.map(s => data(s.code).page)).toEqual(Object.values(SPECIMEN_PAGES))
    for (const s of steps) {
      expect(s.code.length).toBeLessThan(STEP_BUDGET)
      expect(() => new AsyncFunction('figma', s.code)).not.toThrow()
    }
  })
  it('labels each role with the contrast against its pair, in every theme', () => {
    const roles = data(steps[0].code).roles
    const onSurface = roles.find((r: { role: string }) => r.role === 'on-surface')
    expect(onSurface).toMatchObject({ kind: 'text', otherName: 'surface' })
    expect(onSurface.ratios.every((x: number) => x > 4.5)).toBe(true)
    expect(roles.find((r: { role: string }) => r.role === 'border-strong').kind).toBe('stroke')
  })
  it('binds the type roles to their variables', () => {
    const types = data(steps[1].code).types
    expect(types.map((t: { name: string }) => t.name)).toContain('body')
    expect(types.find((t: { name: string }) => t.name === 'body')).toMatchObject({ ref: 'Roles|type/body', f: 'Inter', s: 16 })
  })
  it('refers only to variables the setup creates', () => {
    const setup = toFigmaSetup(site())
    const names = new Set(setup.steps.flatMap(st => data(st.code).vars.map((v: { c: number; n: string }) => `${setup.collections[v.c].name}|${v.n}`)))
    const refs = steps.flatMap(s => [...s.code.matchAll(/"((?:Primitives|Roles)\|[^"]+)"/g)].map(m => m[1]))
    expect(refs.length).toBeGreaterThan(100)
    // Type roles are referred to by their prefix; the runtime adds each part (type/body/font-size).
    const missing = refs.filter(r => !names.has(r) && !names.has(`${r}/font-size`))
    expect(missing).toEqual([])
  })
})
