/**
 * Grammar C, exploded layers: the system as a stack of planes, from records at the
 * bottom to what the app uses at the top. Files sit on their layer in the same shapes
 * as the terraces; dependencies rise between layers as lines; approvals are frames
 * above the layers they close.
 */
import type { Art, Model } from '../model'
import type { View } from '../views'
import { Scene } from '../iso'
import { artCls, place } from '../shapes'
import { gateText, pack } from './a-architecture'

const LAYERS = ['Records', 'Direction and guidance', 'Primitives', 'Roles and scales', 'Output']
const GAP = 6.2, SHIFT = -1.6, T = 0.22

function layerOf(m: Model, a: Art): number {
  switch (a.type) {
    case 'record': return 0
    case 'doc': return 1
    case 'ramps': return 2
    case 'roles': case 'theme': case 'scale': case 'shape': case 'spacing': return 3
    case 'review': return m.plays.find(p => p.id === a.play)?.milestone === 'direction' ? 1 : 4
    default: return 4
  }
}

export function drawC(m: Model, v: View, o: { labels: boolean; S?: number; label: string; minW?: number }): string {
  const s = new Scene(o.S ?? 20)
  const shown = m.arts.filter(a => v.art[a.id] === 'produced' || v.showOptional || !m.plays.find(p => p.id === a.play)?.optional)
  const byLayer = LAYERS.map((_, i) => shown.filter(a => layerOf(m, a) === i))
  // Pack each layer's files in rows; every plane is the size of the largest.
  const packs = byLayer.map(arts => pack(arts, 8, 2.2, 0.5, 2.4))
  const W = Math.max(7, ...packs.map(p => p.w)) + 2.0
  const Dp = Math.max(3.5, ...packs.map(p => p.d)) + 1.8
  const gateOfLayer = (i: number) => {
    const gs = byLayer[i].map(a => m.plays.find(p => p.id === a.play)?.gate)
    return gs.length ? gs : undefined
  }
  packs.forEach((pk, i) => {
    const ox = i * SHIFT, z = i * GAP
    const gs = gateOfLayer(i)
    const approved = !!gs && gs.every(g => g && v.gate[g] === 'approved')
    const empty = !pk.items.some(r => v.art[r.art.id] === 'produced')
    s.box(ox, 0, z, W, Dp, T, empty ? 'ghost' : approved ? 'base appr' : 'base', 'layer:' + i)
    const y0 = (Dp - pk.d) / 2
    for (const { art: a, rels, x, y } of pk.items) {
      const [dx, dy] = v.drift[a.id] ?? [0, 0]
      place(s, rels, ox + 1.0 + x + dx, y0 + y + dy, z + T, artCls(v, a), a.id)
      if (o.labels) s.labelOn(a.id, a.label, { cls: v.focus === a.play ? 'lb sm foc' : 'lb sm', front: true, dy: 12 })
    }
    if (o.labels) s.label([ox, Dp, z], LAYERS[i].toUpperCase(), { cls: 'cap', anchor: 'end', dx: -10, dy: 2 })
  })
  // Approval frames: above the highest layer each approval closes.
  for (const g of m.gates) {
    const top = Math.max(-1, ...byLayer.map((arts, i) => (arts.some(a => m.plays.find(p => p.id === a.play)?.gate === g.id) ? i : -1)))
    if (top < 0) continue
    const st = v.gate[g.id]
    const cls = st === 'approved' ? 'arch appr' : st === 'waiting' ? 'arch prod' : 'ghost'
    const ox = (top + 0.5) * SHIFT, z = top * GAP + GAP * 0.55, b = 0.22, id = 'gate:' + g.id
    s.box(ox, 0, z, W, b, b, cls, id)
    s.box(ox, Dp - b, z, W, b, b, cls, id)
    s.box(ox, b, z, b, Dp - 2 * b, b, cls, id)
    s.box(ox + W - b, b, z, b, Dp - 2 * b, b, cls, id)
    if (st === 'waiting') s.mark([ox + W - 0.1, Dp / 2, z + b], 'wait')
    if (o.labels) s.label([ox + W, Dp, z], gateText(g, st), { cls: st === 'waiting' ? 'lb strong' : 'lb', anchor: 'start', dx: 10, dy: 2 })
  }
  // Dependencies rise from what is needed to what uses it.
  for (const e of m.edges) {
    const a = s.groups.get(e.from), b = s.groups.get(e.to)
    if (!a || !b || layerOf(m, m.arts.find(x => x.id === e.from)!) === layerOf(m, m.arts.find(x => x.id === e.to)!)) continue
    const hot = v.focus && [e.from, e.to].some(id => m.arts.find(x => x.id === id)?.play === v.focus)
    const ghost = v.art[e.from] !== 'produced' || v.art[e.to] !== 'produced'
    s.line([[a.x + a.w / 2, a.y + a.d / 2, a.z + a.h], [b.x + b.w / 2, b.y + b.d / 2, b.z]], `link rise${hot ? ' foc' : ''}${ghost ? ' ghost' : ''}`)
  }
  if (v.focus) for (const a of m.arts) if (a.play === v.focus) s.halo(a.id, 0.3)
  for (const [id, t] of Object.entries(v.marks)) s.markOn(id, t)
  return s.svg({ label: o.label, minW: o.minW ? 460 : undefined, cls: 'tall' })
}
