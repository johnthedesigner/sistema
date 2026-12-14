/**
 * Grammar A, architectural progression: each stretch of work between approvals is a
 * terrace; a path runs across them, through a gate at each approval and over a bridge
 * where the tokens compile. Files stand on their terrace as objects.
 */
import type { Art, Gate, Model, Play } from '../model'
import type { View } from '../views'
import { Scene } from '../iso'
import { artCls, baseCls, footprint, place, shape } from '../shapes'

interface Terrace { k: 'terrace'; name: string; plays: Play[]; arts: Art[]; ghost?: boolean; spur?: Play }
interface Gap { k: 'gap'; t: 'plain' | 'gate' | 'bridge'; gate?: Gate; art?: Art }
type Seg = Terrace | Gap

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

function segments(m: Model, v: View): Seg[] {
  const raw: Seg[] = []
  let cur: Terrace | null = null
  const open = (name: string) => { cur = { k: 'terrace', name, plays: [], arts: [] }; raw.push(cur); return cur }
  for (const it of m.items) {
    if (it.kind === 'gate') { raw.push({ k: 'gap', t: 'gate', gate: it }); cur = null; continue }
    const shown = it.arts.filter(a => v.art[a.id] === 'produced' || v.showOptional || !it.optional)
    if (!shown.length) continue
    if (it.playKind === 'orient') { const t = open('Project'); t.plays.push(it); t.arts.push(...shown); cur = null; continue }
    const build = shown.find(a => a.type === 'build')
    if (build) {
      raw.push({ k: 'gap', t: 'bridge', art: build })
      const t = open('Compiled output'); t.plays.push(it); t.arts.push(...shown.filter(a => a !== build)); continue
    }
    if (shown.every(a => a.type === 'figma')) {
      const t = (cur ?? [...raw].reverse().find((s): s is Terrace => s.k === 'terrace'))!
      t.spur = it; continue
    }
    const t: Terrace = cur ?? open(cap(it.milestone))
    t.plays.push(it); t.arts.push(...shown)
    t.name = cap(it.milestone) // a terrace is named for where its work ends up
  }
  if (v.showOptional && m.next) raw.push({ k: 'terrace', name: 'Patterns, optional', plays: [], arts: [], ghost: true })
  const segs: Seg[] = []
  for (const s of raw) {
    const prev = segs[segs.length - 1]
    if (s.k === 'terrace' && prev?.k === 'terrace') segs.push({ k: 'gap', t: 'plain' })
    segs.push(s)
  }
  return segs
}

interface Packed { art: Art; x: number; y: number; rels: ReturnType<typeof shape> }
/** Lay a terrace's files out in rows, keeping each play's files together. */
export function pack(arts: Art[], maxW = 12, playGap = 2.2, artGap = 0.5, rowGap = 2.4): { items: Packed[]; w: number; d: number } {
  const plays: Art[][] = []
  for (const a of arts) (plays.length && plays[plays.length - 1][0].play === a.play ? plays[plays.length - 1] : (plays.push([]), plays[plays.length - 1])).push(a)
  const items: Packed[] = []
  let x = 0, y = 0, rowD = 0, w = 0
  for (const group of plays) {
    const shapes = group.map(a => ({ a, rels: shape(a), fp: footprint(shape(a)) }))
    const gw = shapes.reduce((t, s, i) => t + s.fp[0] + (i ? artGap : 0), 0)
    if (x > 0 && x + playGap + gw > maxW) { y += rowD + rowGap; x = 0; rowD = 0 } else if (x > 0) x += playGap
    shapes.forEach((s, i) => {
      if (i) x += artGap
      items.push({ art: s.a, x, y, rels: s.rels })
      x += s.fp[0]; rowD = Math.max(rowD, s.fp[1])
    })
    w = Math.max(w, x)
  }
  return { items, w, d: y + rowD }
}

export function drawA(m: Model, v: View, o: { labels: boolean; S?: number; label: string; minW?: number }): string {
  const s = new Scene(o.S ?? 20)
  const segs = segments(m, v)
  const packs = new Map<Seg, ReturnType<typeof pack>>()
  for (const g of segs) if (g.k === 'terrace') packs.set(g, pack(g.arts))
  const D = Math.max(...[...packs.values()].map(p => p.d)) + 0.6 + 2.0
  const walkY = D - 1.45
  // Terrace heights rise along the path.
  const H = new Map<Seg, number>()
  let ti = 0
  for (const g of segs) if (g.k === 'terrace') H.set(g, 0.8 + 0.5 * ti++)
  const heightNear = (i: number, dir: number) => { for (let j = i; j >= 0 && j < segs.length; j += dir) if (H.has(segs[j])) return H.get(segs[j])!; return 0.8 }

  const gateState = (id?: string) => (id ? v.gate[id] : undefined)
  let x = 0
  segs.forEach((g, i) => {
    if (g.k === 'terrace') {
      const h = H.get(g)!, p = packs.get(g)!
      const W = g.ghost ? 3.2 : Math.max(p.w + 2.0, 4.5)
      // Terraces share a front edge, so the path runs straight; each is only as deep as its work.
      const dT = g.ghost ? Math.min(D, 5.5) : Math.min(D, Math.max(5.5, p.d + 0.9 + 2.2)), y0 = D - dT
      const approved = g.plays.length > 0 && g.plays.every(pl => gateState(pl.gate) === 'approved')
      s.box(x, y0, 0, W, dT, h, g.ghost ? 'ghost' : baseCls(approved ? 'approved' : undefined), 'terrace:' + i)
      if (!g.ghost) s.box(x, walkY, h, W, 1.0, 0.06, 'walk')
      for (const it of p.items) {
        const [dx, dy] = v.drift[it.art.id] ?? [0, 0]
        place(s, it.rels, x + 1.0 + it.x + dx, y0 + 0.9 + it.y + dy, h, artCls(v, it.art), it.art.id)
        const b = s.groups.get(it.art.id)!
        s.extend('play:' + it.art.play, b)
        s.extend(`tp:${i}:${it.art.play}`, b)
      }
      if (g.spur) {
        // An optional branch off the back of the terrace.
        const sh = h * 0.75, sx = x + W - 3.0
        const on = g.spur.arts.some(a => v.art[a.id] === 'produced')
        s.box(sx + 0.6, y0 - 1.0, sh - 0.12, 1.0, 1.0, 0.12, on ? 'walk' : 'ghost')
        s.box(sx, y0 - 3.2, 0, 2.2, 2.2, sh, on ? 'base' : 'ghost', 'spur')
        for (const a of g.spur.arts) { place(s, shape(a), sx + 0.55, y0 - 2.65, sh, artCls(v, a), a.id); s.extend('play:' + a.play, s.groups.get(a.id)!) }
        if (o.labels) s.labelOn('play:' + g.spur.id, g.spur.short + (g.spur.optional ? ', optional' : ''), { cls: lbCls(v, g.spur.id) })
      }
      if (o.labels) {
        s.label([x, D, 0], g.name.toUpperCase(), { cls: 'cap', anchor: 'end', dy: 4, dx: -10 })
        for (const pl of g.plays) s.labelOn(`tp:${i}:${pl.id}`, g.name === 'Compiled output' ? 'token-check.html' : pl.short, { cls: lbCls(v, pl.id), front: true })
      }
      x += W
      return
    }
    const Ha = heightNear(i, -1), Hb = heightNear(i, 1), G = 3
    if (g.t === 'plain') {
      for (let k = 0; k < 3; k++) s.box(x + k, walkY - 0.1, 0, 1, 1.2, Ha + ((Hb - Ha) * (k + 1)) / 4, 'base')
    } else if (g.t === 'gate') {
      const st = gateState(g.gate!.id)
      s.box(x, walkY - 0.5, 0, 2, 2.0, Ha, 'base')
      s.box(x + 2, walkY - 0.3, 0, 1, 1.6, (Ha + Hb) / 2, 'base')
      s.box(x, walkY, Ha, 2, 1.0, 0.06, 'walk')
      const cls = st === 'approved' ? 'arch appr' : st === 'waiting' ? 'arch prod' : 'ghost'
      const id = 'gate:' + g.gate!.id
      s.box(x + 0.8, walkY - 0.55, Ha, 0.4, 0.4, 2.3, cls, id)
      s.box(x + 0.8, walkY + 1.15, Ha, 0.4, 0.4, 2.3, cls, id)
      s.box(x + 0.8, walkY - 0.55, Ha + 2.3, 0.4, 2.1, 0.35, cls, id)
      if (st === 'waiting') s.markOn(id, 'wait')
      if (o.labels) s.labelOn(id, gateText(g.gate!, st), { cls: st === 'waiting' ? 'lb strong' : 'lb', front: true, dy: 18 })
    } else {
      const a = g.art!
      const cls = artCls(v, a)
      // The bridge: a deck at the output terrace's height on two piers, with a step up from the lower side.
      s.box(x, walkY - 0.1, 0, 0.8, 1.2, (Ha + Hb) / 2, 'base')
      s.box(x + 0.8, walkY - 0.2, Hb - 0.3, G - 0.8, 1.4, 0.3, cls, a.id)
      s.box(x + 1.2, walkY + 0.3, 0, 0.4, 0.4, Hb - 0.3, cls)
      s.box(x + 2.3, walkY + 0.3, 0, 0.4, 0.4, Hb - 0.3, cls)
      s.extend('play:' + a.play, s.groups.get(a.id)!)
      if (o.labels) s.labelOn(a.id, 'Token build: ' + a.label, { cls: lbCls(v, a.play), dy: -10 })
    }
    x += G
  })
  if (v.focus) s.halo('play:' + v.focus, 0.35)
  for (const [id, t] of Object.entries(v.marks)) s.markOn(id, t)
  return s.svg({ label: o.label, minW: o.minW })
}

const lbCls = (v: View, play: string) => (v.focus === play ? 'lb foc' : 'lb')

export function gateText(g: Gate, st?: string): string {
  const name = g.id.replace(/-approved$/, '')
  const n = name.charAt(0).toUpperCase() + name.slice(1)
  return st === 'approved' ? `${n} approved` : st === 'waiting' ? `${n}: waiting for your approval` : `${n} approval`
}
