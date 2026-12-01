import { describe, expect, it } from 'vitest'
import { STOPS, toCssGroup, toTailwindGroup, type PaletteResult } from './palette-format'

const ramp = (hex: string): PaletteResult => ({ seed: hex, stops: Object.fromEntries(STOPS.map(s => [s, { hex, contrast_white: 1, contrast_black: 1 }])) })
const group: Array<[string, PaletteResult]> = [['primary', ramp('#111111')], ['brand-2', ramp('#222222')]]

describe('group exports (the palette demo exports every ramp at once)', () => {
  it('writes every ramp into one :root block, in order', () => {
    const css = toCssGroup(group)
    expect(css.match(/:root/g)).toHaveLength(1)
    expect(css.indexOf('--color-primary-50')).toBeLessThan(css.indexOf('--color-brand-2-50'))
    expect(css.match(/--color-/g)).toHaveLength(STOPS.length * 2)
  })

  it('writes one Tailwind colors object, quoting names that need it', () => {
    const tw = toTailwindGroup(group)
    expect(tw).toContain("  primary: {")
    expect(tw).toContain("  'brand-2': {")
    expect(tw).toContain("'950': '#222222'")
    // The object between the braces parses as JavaScript.
    expect(() => new Function(`return ${tw.slice(tw.indexOf('{'))}`)()).not.toThrow()
  })
})
