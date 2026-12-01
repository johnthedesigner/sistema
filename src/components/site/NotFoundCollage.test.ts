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
  const size = 62
  const spacing = Math.max(size * 2.2, 88)

  it('keeps the message clear and no two items closer than the spacing', () => {
    const marks = texture(area, keepOut, size, 23, seeded(7))
    const half = size / 2
    for (const m of marks) expect(hits({ x: m.x - half, y: m.y - half, w: size, h: size }, keepOut)).toBe(false)
    for (let i = 0; i < marks.length; i++)
      for (let j = i + 1; j < marks.length; j++) expect(Math.hypot(marks[i].x - marks[j].x, marks[i].y - marks[j].y)).toBeGreaterThanOrEqual(spacing - 1e-9)
  })

  it('runs past every edge, so the texture is cut off there rather than framed', () => {
    const marks = texture(area, { x: 0, y: 0, w: 0, h: 0 }, size, 23, seeded(11))
    expect(marks.some(m => m.x < size / 2)).toBe(true)
    expect(marks.some(m => m.x > area.w - size / 2)).toBe(true)
    expect(marks.some(m => m.y < size / 2)).toBe(true)
    expect(marks.some(m => m.y > area.h - size / 2)).toBe(true)
  })

  it('fills the area evenly: about as many items as the spacing allows', () => {
    const marks = texture(area, { x: 0, y: 0, w: 0, h: 0 }, size, 23, seeded(5))
    // Poisson-disk sampling packs roughly one item per 1.5 to 2.5 spacing-squares.
    const per = (area.w + size) * (area.h + size) / marks.length / spacing ** 2
    expect(per).toBeGreaterThan(1.2)
    expect(per).toBeLessThan(2.6)
  })

  it('never gives near neighbors the same kind', () => {
    const marks = texture(area, { x: 0, y: 0, w: 0, h: 0 }, 40, 23, seeded(3))
    for (let i = 0; i < marks.length; i++)
      for (let j = i + 1; j < marks.length; j++)
        if (Math.hypot(marks[i].x - marks[j].x, marks[i].y - marks[j].y) < 88 * 1.6) expect(marks[i].kind).not.toBe(marks[j].kind)
  })
})
