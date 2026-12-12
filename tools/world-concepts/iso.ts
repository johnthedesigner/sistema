/**
 * Orthographic isometric renderer over a renderer-neutral scene: boxes, flat paths on
 * planes, marks, and labels. Depth order by a topological sort of overlapping boxes.
 */
export type V3 = [number, number, number]
interface Bx { x: number; y: number; z: number; w: number; d: number; h: number }
interface BoxItem extends Bx { k: 'box'; cls: string }
interface FlatItem extends Bx { k: 'flat'; pts: V3[]; cls: string; closed: boolean }
type Item = BoxItem | FlatItem
interface MarkItem { at: V3; t: string }
interface LabelItem { at: V3; text: string; cls: string; dx: number; dy: number; anchor: string }

const C = Math.cos(Math.PI / 6)

export class Scene {
  items: Item[] = []
  marks: MarkItem[] = []
  labels: LabelItem[] = []
  overlays: Array<{ pts: V3[]; cls: string }> = []
  groups = new Map<string, Bx>()
  constructor(public S = 20) {}

  P([x, y, z]: V3): [number, number] { return [(x - y) * C * this.S, (x + y) * 0.5 * this.S - z * this.S] }

  box(x: number, y: number, z: number, w: number, d: number, h: number, cls: string, g?: string) {
    this.items.push({ k: 'box', x, y, z, w, d, h, cls })
    if (g) this.extend(g, { x, y, z, w, d, h })
  }
  extend(g: string, b: Bx) {
    const o = this.groups.get(g)
    if (!o) { this.groups.set(g, { ...b }); return }
    const x1 = Math.max(o.x + o.w, b.x + b.w), y1 = Math.max(o.y + o.d, b.y + b.d), z1 = Math.max(o.z + o.h, b.z + b.h)
    o.x = Math.min(o.x, b.x); o.y = Math.min(o.y, b.y); o.z = Math.min(o.z, b.z)
    o.w = x1 - o.x; o.d = y1 - o.y; o.h = z1 - o.z
  }
  /** A path or outline lying on a plane (links, halos, grid lines). */
  flat(pts: V3[], cls: string, closed = false) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), zs = pts.map(p => p[2])
    const x = Math.min(...xs), y = Math.min(...ys), z = Math.min(...zs)
    this.items.push({ k: 'flat', pts, cls, closed, x, y, z, w: Math.max(...xs) - x, d: Math.max(...ys) - y, h: Math.max(...zs) - z })
  }
  /** Outline of a group's footprint, on the plane it stands on. */
  halo(g: string, pad = 0.4, cls = 'halo') {
    const b = this.groups.get(g); if (!b) return
    const z = b.z + 0.01, x0 = b.x - pad, y0 = b.y - pad, x1 = b.x + b.w + pad, y1 = b.y + b.d + pad
    this.flat([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], cls, true)
  }
  /** A line drawn over the scene (a dependency rising between planes). */
  line(pts: V3[], cls: string) { this.overlays.push({ pts, cls }) }
  mark(at: V3, t: string) { this.marks.push({ at, t }) }
  markOn(g: string, t: string) { const b = this.groups.get(g); if (b) this.mark([b.x + b.w / 2, b.y + b.d / 2, b.z + b.h], t) }
  label(at: V3, text: string, o: { cls?: string; dx?: number; dy?: number; anchor?: string } = {}) {
    this.labels.push({ at, text, cls: o.cls ?? 'lb', dx: o.dx ?? 0, dy: o.dy ?? 0, anchor: o.anchor ?? 'middle' })
  }
  /** Label a group: above its top, or on the floor in front of it (`front`), where rows leave room. */
  labelOn(g: string, text: string, o: { cls?: string; dy?: number; dx?: number; anchor?: string; front?: boolean } = {}) {
    const b = this.groups.get(g); if (!b) return
    if (o.front) this.label([b.x + b.w / 2 + 0.3, b.y + b.d + 0.3, b.z], text, { dy: 14, ...o })
    else this.label([b.x + b.w / 2, b.y + b.d / 2, b.z + b.h], text, { dy: -12, ...o })
  }

  private rect(it: Item) {
    const pts = it.k === 'flat' ? it.pts : corners(it)
    const s = pts.map(p => this.P(p))
    const xs = s.map(p => p[0]), ys = s.map(p => p[1])
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
  }

  private sorted(): Item[] {
    const n = this.items.length
    const rects = this.items.map(i => this.rect(i))
    const after: number[][] = Array.from({ length: n }, () => [])
    const indeg = new Array(n).fill(0)
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = rects[i], b = rects[j]
      if (a[2] <= b[0] + 0.5 || b[2] <= a[0] + 0.5 || a[3] <= b[1] + 0.5 || b[3] <= a[1] + 0.5) continue
      const o = ahead(this.items[j], this.items[i])
      if (o === null) continue
      const [first, second] = o ? [i, j] : [j, i]
      after[first].push(second); indeg[second]++
    }
    const depth = (b: Bx) => b.x + b.w / 2 + b.y + b.d / 2 + b.z + b.h / 2
    const ready = this.items.map((_, i) => i).filter(i => indeg[i] === 0)
    const out: Item[] = []
    const done = new Array(n).fill(false)
    while (out.length < n) {
      if (!ready.length) { // a cycle: release the shallowest remaining item
        let best = -1
        for (let i = 0; i < n; i++) if (!done[i] && (best < 0 || depth(this.items[i]) < depth(this.items[best]))) best = i
        ready.push(best); indeg[best] = 0
      }
      ready.sort((a, b) => depth(this.items[b]) - depth(this.items[a]))
      const i = ready.pop()!
      if (done[i]) continue
      done[i] = true; out.push(this.items[i])
      for (const j of after[i]) if (--indeg[j] === 0 && !done[j]) ready.push(j)
    }
    return out
  }

  svg(o: { label: string; cls?: string; pad?: number; minW?: number } ): string {
    const pt = (p: V3) => this.P(p).map(v => v.toFixed(1)).join(',')
    const body: string[] = []
    const bounds: number[][] = []
    for (const it of this.sorted()) {
      if (it.k === 'flat') {
        bounds.push(this.rect(it))
        const tag = it.closed ? 'polygon' : 'polyline'
        body.push(`<${tag} class="${it.cls}" points="${it.pts.map(pt).join(' ')}"/>`)
        continue
      }
      const { x, y, z, w, d, h } = it
      bounds.push(this.rect(it))
      const t = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]] as V3[]
      const r = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]] as V3[]
      const l = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]] as V3[]
      body.push(`<g class="b ${it.cls}"><polygon class="l" points="${l.map(pt).join(' ')}"/><polygon class="r" points="${r.map(pt).join(' ')}"/><polygon class="t" points="${t.map(pt).join(' ')}"/></g>`)
    }
    for (const o of this.overlays) body.push(`<polyline class="${o.cls}" points="${o.pts.map(pt).join(' ')}"/>`)
    for (const m of this.marks) {
      const [sx, sy] = this.P(m.at)
      const top = sy - 22
      bounds.push([sx - 8, top - 8, sx + 8, sy])
      body.push(`<g class="mk ${m.t}"><line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${sx.toFixed(1)}" y2="${(top + 6).toFixed(1)}"/><circle cx="${sx.toFixed(1)}" cy="${top.toFixed(1)}" r="6"/></g>`)
    }
    for (const l of this.labels) {
      const [sx0, sy0] = this.P(l.at)
      const sx = sx0 + l.dx, sy = sy0 + l.dy
      const wdt = l.text.length * (l.cls.includes('cap') ? 6.6 : 6.2)
      const x0 = l.anchor === 'middle' ? sx - wdt / 2 : l.anchor === 'end' ? sx - wdt : sx
      bounds.push([x0, sy - 12, x0 + wdt, sy + 4])
      body.push(`<text class="${l.cls}" x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" text-anchor="${l.anchor}">${esc(l.text)}</text>`)
    }
    const pad = o.pad ?? 14
    let x0 = Math.min(...bounds.map(b => b[0])) - pad, y0 = Math.min(...bounds.map(b => b[1])) - pad
    let x1 = Math.max(...bounds.map(b => b[2])) + pad, y1 = Math.max(...bounds.map(b => b[3])) + pad
    const W = x1 - x0, H = y1 - y0
    return `<svg class="world ${o.cls ?? ''}" viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${W.toFixed(0)} ${H.toFixed(0)}" role="img" aria-label="${esc(o.label)}"${o.minW ? ` style="min-width:${o.minW}px"` : ''}>${body.join('')}</svg>`
  }
}

function corners(b: Bx): V3[] {
  const out: V3[] = []
  for (const dx of [0, b.w]) for (const dy of [0, b.d]) for (const dz of [0, b.h]) out.push([b.x + dx, b.y + dy, b.z + dz])
  return out
}

/**
 * Whether b sits in front of a (drawn after it). Separated on one side only: that side
 * decides. Separated both ways (b ahead on one axis, a on another): neither can hide the
 * other, so no order is needed (null). Intersecting: compare centers.
 */
function ahead(b: Bx, a: Bx): boolean | null {
  const e = 1e-6
  const bF = b.x >= a.x + a.w - e || b.y >= a.y + a.d - e || b.z >= a.z + a.h - e
  const aF = a.x >= b.x + b.w - e || a.y >= b.y + b.d - e || a.z >= b.z + b.h - e
  if (bF && aF) return null
  if (bF !== aF) return bF
  return b.x + b.w / 2 + b.y + b.d / 2 + b.z + b.h / 2 > a.x + a.w / 2 + a.y + a.d / 2 + a.z + a.h / 2
}

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
