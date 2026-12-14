/**
 * Primitive shapes for each kind of file, as boxes relative to an origin, plus the
 * rule that turns a view's state into classes. Shared by the grammars that draw files as objects.
 */
import type { Art } from './model'
import type { View } from './views'
import type { Scene } from './iso'

/** [x, y, z, w, d, h] */
export type Rel = [number, number, number, number, number, number]

export function shape(a: Art): Rel[] {
  switch (a.type) {
    case 'record': return [[0, 0, 0, 1.1, 1.1, 0.7]]
    case 'doc': {
      // One slab per section: DESIGN.md is a stack of its sections.
      const n = a.sections ?? 3
      if (n === 1) return [[0, 0, 0, 2.0, 1.5, 0.32]]
      return Array.from({ length: n }, (_, i) => [0, 0, i * 0.24, 2.0, 1.5, 0.16] as Rel)
    }
    case 'review': return [[0.1, 0.1, 0, 0.9, 0.9, 2.6], [0, 0, 2.6, 1.1, 1.1, 0.18]] // a lookout: you open it to see the result
    case 'ramps': {
      // Three ramps, each a row of stops rising from light to dark.
      const out: Rel[] = []
      for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) out.push([i * 0.44, r * 0.52, 0, 0.34, 0.38, 0.25 + i * 0.2])
      return out
    }
    case 'roles': return [[0, 0, 0, 1.6, 1.6, 0.8], ...[0, 1].flatMap(i => [0, 1].map(j => [0.2 + i * 0.7, 0.2 + j * 0.7, 0.8, 0.5, 0.5, 0.3] as Rel))]
    case 'theme': return [[0, 0, 0, 1.6, 1.6, 0.5], [0.2, 0.2, 0.5, 1.2, 1.2, 0.25]]
    case 'scale': {
      // A stair whose risers grow by the scale's ratio.
      let h = 0
      return Array.from({ length: 6 }, (_, i) => { h += 0.22 * 1.25 ** i; return [i * 0.4, 0, 0, 0.4, 1.4, h] as Rel })
    }
    case 'shape': return [[0, 0, 0, 1.8, 1.8, 0.28], [0.3, 0.3, 0.28, 1.2, 1.2, 0.28], [0.6, 0.6, 0.56, 0.6, 0.6, 0.28]]
    case 'spacing': return Array.from({ length: 5 }, (_, i) => [i * 0.5, 0, 0, 0.26, 0.26, 1.3] as Rel)
    case 'build': return [[0, 0, 0, 1.4, 1.0, 0.9], [0.2, 0.2, 0.9, 1.0, 0.6, 0.5]]
    case 'figma': return [[0, 0, 0, 1.1, 1.1, 0.55]]
  }
}

export function footprint(rels: Rel[]): [number, number] {
  return [Math.max(...rels.map(r => r[0] + r[3])), Math.max(...rels.map(r => r[1] + r[4]))]
}

/** Classes for a file's object in a view: produced or outline, just changed, selected. */
export function artCls(v: View, a: Art): string {
  const c = [v.art[a.id] === 'produced' ? 'prod' : 'ghost']
  if (v.changed.has(a.id)) c.push('chg')
  if (v.focus === a.play) c.push('foc')
  return c.join(' ')
}

export function place(s: Scene, rels: Rel[], ox: number, oy: number, oz: number, cls: string, g: string) {
  for (const [x, y, z, w, d, h] of rels) s.box(ox + x, oy + y, oz + z, w, d, h, cls, g)
}

/** Base class for a plane that carries the work closed by a gate. */
export function baseCls(state: string | undefined): string {
  return state === 'approved' ? 'base appr' : 'base'
}
