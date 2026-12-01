import { describe, expect, it } from 'vitest'
import { scatter, texture, type Box } from './NotFoundCollage'

/** A repeatable random sequence, so failures can be reproduced. */
function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
}

const area = { w: 1280, h: 740 }
// At 1280 by 800: the message block (28rem plus its margin) and the pieces at their wide-screen sizes.
const keepOut = { x: 392, y: 220, w: 496, h: 300 }
const boxes: Box[] = [
  { pull: 150, id: 'swatches', w: 348, h: 310, layer: 'front' },
  { pull: 150, id: 'type', w: 364, h: 280, layer: 'front' },
  { pull: 150, id: 'spacing', w: 300, h: 180, layer: 'front' },
  { pull: 150, id: 'buttons', w: 316, h: 200, layer: 'front' },
  { pull: 150, id: 'contrast', w: 364, h: 250, layer: 'front' },
  { id: 'digit-1', w: 140, h: 155, layer: 'front' },
  { id: 'digit-2', w: 146, h: 155, layer: 'front' },
  { id: 'digit-3', w: 140, h: 155, layer: 'front' },
  ...Array.from({ length: 20 }, (_, i): Box => ({ id: `bg-${i}`, w: 96, h: 96, layer: 'back' })),
]
const hits = (a: { x: number; y: number; w: number; h: number }, b: typeof a) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

describe('scatter (the 404 collage)', () => {
  it('places every box inside the area and none over the message', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const out = scatter(area, keepOut, boxes, seeded(seed))
      for (const b of boxes) {
        const r = { ...out[b.id], w: b.w, h: b.h }
        expect(r.x).toBeGreaterThanOrEqual(0)
        expect(r.y).toBeGreaterThanOrEqual(0)
        expect(r.x + r.w).toBeLessThanOrEqual(area.w)
        expect(r.y + r.h).toBeLessThanOrEqual(area.h)
        expect(hits(r, keepOut), `${b.id} with seed ${seed}`).toBe(false)
      }
    }
  })

  it('keeps the digits reading 4, 0, 4 from left to right', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const out = scatter(area, keepOut, boxes, seeded(seed))
      expect(out['digit-1'].x).toBeLessThanOrEqual(out['digit-2'].x)
      expect(out['digit-2'].x).toBeLessThanOrEqual(out['digit-3'].x)
    }
  })

  it('gathers the cards around the message', () => {
    const cards = boxes.filter(b => b.pull)
    const gap = (b: Box, at: { x: number; y: number }) => Math.hypot(Math.max(0, keepOut.x - (at.x + b.w), at.x - (keepOut.x + keepOut.w)), Math.max(0, keepOut.y - (at.y + b.h), at.y - (keepOut.y + keepOut.h)))
    let pulled = 0, free = 0
    for (let seed = 1; seed <= 50; seed++) {
      const a = scatter(area, keepOut, boxes, seeded(seed))
      const b = scatter(area, keepOut, boxes.map(x => ({ ...x, pull: undefined })), seeded(seed))
      for (const c of cards) { pulled += gap(c, a[c.id]); free += gap(c, b[c.id]) }
    }
    expect(pulled).toBeLessThan(free * 0.6)
  })

  it('arranges differently each time', () => {
    const a = scatter(area, keepOut, boxes, seeded(1))
    const b = scatter(area, keepOut, boxes, seeded(2))
    expect(a.swatches).not.toEqual(b.swatches)
  })
})

describe('texture (the 404 backdrop)', () => {
  it('covers the area evenly and keeps the message clear', () => {
    const size = 62
    const marks = texture(area, keepOut, size, 23, seeded(7))
    const half = size / 2
    for (const m of marks) expect(hits({ x: m.x - half, y: m.y - half, w: size, h: size }, keepOut)).toBe(false)
    // Every grid cell outside the message has one mark: about the area's cells less the message's.
    const cell = Math.max(size * 2.6, 88)
    const cells = Math.floor(area.w / cell) * Math.floor(area.h / cell)
    expect(marks.length).toBeGreaterThan(cells * 0.6)
    expect(marks.length).toBeLessThanOrEqual(cells)
  })

  it('never repeats a kind beside itself in a row', () => {
    const marks = texture(area, { x: 0, y: 0, w: 0, h: 0 }, 40, 23, seeded(3))
    for (let i = 1; i < marks.length; i++) if (Math.abs(marks[i].y - marks[i - 1].y) < 40) expect(marks[i].kind).not.toBe(marks[i - 1].kind)
  })
})
