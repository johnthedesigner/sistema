/**
 * Grammar B, dependency landscape: one gridded plane. Every file is the same pillar,
 * in columns filled in workflow order; its height is how many things depend on it.
 * Links on the ground are the contracts' `requires`. Approvals are walls; approved
 * ground is settled (smooth, inverse), open ground still shows its grid.
 */
import type { Art, Model } from '../model'
import type { View } from '../views'
import { Scene, type V3 } from '../iso'
import { gateText } from './a-architecture'

const CX = 3.6, RY = 3.0, N = 1.1, PER = 3

export function drawB(m: Model, v: View, o: { labels: boolean; S?: number; label: string; minW?: number }): string {
  const s = new Scene(o.S ?? 20)
  // Columns of up to three files, filled in workflow order; a play's files stay together,
  // and each approval starts a new column behind a wall.
  const cols: Array<{ arts: Art[]; wall?: string }> = []
  let col: { arts: Art[] } | null = null
  for (const it of m.items) {
    if (it.kind === 'gate') { cols.push({ wall: it.id, arts: [] }); col = null; continue }
    const shown = it.arts.filter(a => v.art[a.id] === 'produced' || v.showOptional || !it.optional)
    if (!shown.length) continue
    if (!col || col.arts.length + shown.length > PER) { col = { arts: [] }; cols.push(col) }
    col.arts.push(...shown)
  }
  const rows = Math.max(...cols.map(c => c.arts.length))
  const D = rows * RY + 0.8
  const pos = new Map<string, [number, number]>()
  let x = 1.4
  const wallX: Record<string, number> = {}
  for (const c of cols) {
    if (c.wall) { wallX[c.wall] = x - 1.0; x += 0.8; continue }
    const y0 = (D - c.arts.length * RY + (RY - N)) / 2
    c.arts.forEach((a, j) => {
      const [dx, dy] = v.drift[a.id] ?? [0, 0]
      pos.set(a.id, [x + dx, y0 + j * RY + dy])
    })
    x += CX
  }
  const nextX = x
  if (v.showOptional && m.next) x += CX
  const W = x + 0.4, T = 0.4

  s.box(0, 0, 0, W, D, T, 'base plane')
  // Settled ground behind each approved wall; the grid shows only on open ground.
  const settled: Array<[number, number]> = []
  let from = 0
  for (const g of m.gates) {
    const gx = wallX[g.id]
    if (gx === undefined) continue
    if (v.gate[g.id] === 'approved') { s.box(from + 0.15, 0.15, T, gx - from - 0.15, D - 0.3, 0.02, 'settled'); settled.push([from, gx]) }
    from = gx + 0.3
  }
  const open = (a: number) => !settled.some(([l, r]) => a > l && a < r + 0.3)
  for (let gx = 1; gx < W; gx++) if (open(gx)) s.flat([[gx, 0.1, T + 0.005], [gx, D - 0.1, T + 0.005]], 'grid')
  const x0 = settled.length ? Math.max(...settled.map(r => r[1])) + 0.3 : 0.1
  for (let gy = 1; gy < D; gy++) s.flat([[x0, gy, T + 0.005], [W - 0.1, gy, T + 0.005]], 'grid')

  // Links, routed on the grid: out along x, across in y, in along x.
  const fan = new Map<string, number>()
  m.edges.forEach(e => fan.set(e.from, (fan.get(e.from) ?? 0) + 1))
  const byTarget = new Map<string, number>()
  for (const e of m.edges) {
    const a = pos.get(e.from), b = pos.get(e.to)
    if (!a || !b) continue
    const k = byTarget.get(e.to) ?? 0; byTarget.set(e.to, k + 1)
    const z = T + 0.06
    const sy = a[1] + N / 2, ty = b[1] + N / 2 + (k % 3 - 1) * 0.16
    const mx = b[0] - 0.55 - (k % 3) * 0.12
    const pts: V3[] = b[0] > a[0]
      ? [[a[0] + N, sy, z], [mx, sy, z], [mx, ty, z], [b[0], ty, z]]
      : [[a[0] + N / 2, a[1] + N, z], [a[0] + N / 2, ty, z], [b[0], ty, z]]
    const art = (id: string) => m.arts.find(x => x.id === id)!
    const hot = v.focus && (art(e.from).play === v.focus || art(e.to).play === v.focus)
    const ghost = v.art[e.from] !== 'produced' || v.art[e.to] !== 'produced'
    s.flat(pts, `link${hot ? ' foc' : ''}${ghost ? ' ghost' : ''}`)
  }

  for (const a of m.arts) {
    const p = pos.get(a.id)
    if (!p) continue
    const h = 0.5 + 0.38 * (fan.get(a.id) ?? 0)
    const cls = [v.art[a.id] === 'produced' ? 'prod' : 'ghost', v.changed.has(a.id) ? 'chg' : '', v.focus === a.play ? 'foc' : ''].join(' ')
    s.box(p[0], p[1], T + 0.04, N, N, h, cls, a.id)
    s.extend('play:' + a.play, s.groups.get(a.id)!)
    if (o.labels) s.labelOn(a.id, a.label, { cls: v.focus === a.play ? 'lb sm foc' : 'lb sm', front: true })
  }
  for (const g of m.gates) {
    const gx = wallX[g.id]
    if (gx === undefined) continue
    const st = v.gate[g.id]
    const id = 'gate:' + g.id
    s.box(gx, 0.2, T, 0.3, D - 0.4, 0.8, st === 'approved' ? 'arch appr' : st === 'waiting' ? 'arch prod' : 'ghost', id)
    if (st === 'waiting') s.mark([gx + 0.15, 0.6, T + 0.8], 'wait')
    if (o.labels) s.label([gx + 0.15, D - 0.2, T], gateText(g, st), { cls: st === 'waiting' ? 'lb strong' : 'lb', dy: 20 })
  }
  if (v.showOptional && m.next) {
    s.box(nextX, D / 2 - N / 2, T, N, N, 0.6, 'ghost', 'next')
    if (o.labels) s.labelOn('next', 'Patterns, optional', { cls: 'lb sm', front: true })
  }
  if (v.focus) s.halo('play:' + v.focus, 0.3)
  for (const [id, t] of Object.entries(v.marks)) s.markOn(id, t)
  return s.svg({ label: o.label, minW: o.minW })
}
