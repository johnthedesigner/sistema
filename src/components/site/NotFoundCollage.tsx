'use client'

/**
 * The 404 page's collage (D52): a big 404 layered with pieces of Sistema's tools and specimens and a few
 * components. Three controls drive the pieces: a swatch set (every color), type sizes, and spacing
 * steps (the space inside each piece, never where the pieces sit). On wide screens the pieces
 * and the digits can be dragged. Colors are the site's role tokens, sizes the type tokens, steps the spacing tokens.
 */
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { wcagContrast } from 'culori'
import { Baseline, Blend, CircleAlert, CircleCheck, Component, Contrast, Frame, LayoutGrid, Layers, Moon, Palette, PenTool, Pipette, Ruler, SwatchBook, Type, X } from 'lucide-react'
import { Segmented } from '@/components/tools/ToolControls'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'

/** Each swatch is a strong color, its soft container, and the ink that reads on the container (token names, no `--color-`). */
const HUES = {
  blue: { label: 'Blue', strong: 'brand-blue', soft: 'section-start', ink: 'on-section-start' },
  red: { label: 'Red', strong: 'brand-red', soft: 'section-plays', ink: 'on-section-plays' },
  yellow: { label: 'Yellow', strong: 'brand-yellow', soft: 'section-tools', ink: 'on-section-tools' },
  green: { label: 'Green', strong: 'on-section-guides', soft: 'section-guides', ink: 'on-section-guides' },
  purple: { label: 'Purple', strong: 'on-section-reference', soft: 'section-reference', ink: 'on-section-reference' },
  graphite: { label: 'Graphite', strong: 'secondary', soft: 'secondary-container', ink: 'on-secondary-container' },
} as const
type Hue = keyof typeof HUES
const v = (token: string) => `var(--color-${token})`

const TYPE = {
  s: { label: 'S', role: 'body', size: 'var(--size-base)', px: 16 },
  m: { label: 'M', role: 'heading-md', size: 'var(--size-xl)', px: 25 },
  l: { label: 'L', role: 'heading-xl', size: 'var(--size-3xl)', px: 39 },
  xl: { label: 'XL', role: 'title', size: 'var(--size-4xl)', px: 49 },
} as const
type TypeStep = keyof typeof TYPE

/** Spacing steps for inside the pieces. Six swatches sit as two even rows of three at every step. */
const SPACE = {
  '1': { px: 4, v: 'var(--space-1)' },
  '2': { px: 8, v: 'var(--space-2)' },
  '4': { px: 16, v: 'var(--space-4)' },
  '6': { px: 24, v: 'var(--space-6)' },
} as const
type SpaceStep = keyof typeof SPACE

/** The backdrop: shapes, design-tool icons, and letter specimens, each one flat color, all at one scale for an even texture. */
const BACK_ICONS = [Palette, Type, Ruler, Contrast, Layers, Component, Pipette, SwatchBook, LayoutGrid, PenTool, Baseline, Blend, Frame]
const BACK_GLYPHS = ['Ab', 'fi', '&', 'Rg', 'fl', 'Qq']
const BACK_SHAPES = ['var(--radius-none)', 'var(--radius-md)', 'var(--radius-xl)', 'var(--radius-full)']
/** The cards gather around the message: cost per pixel of distance from it, weighed against overlap in square pixels. */
const CARD_PULL = 150
/** The backdrop's spacing: no two items closer than this many times an item's size, nor than the minimum (in pixels). */
const BACK_CELL = 2.2
const BACK_CELL_MIN = 88

/**
 * The heading face's "4": its ink is 0.745em tall and starts 0.163em below the top of a line-height-1 box (measured
 * from Plus Jakarta Sans 800). Boxing each digit to that lets all three sit level.
 */
const DIGIT = { size: 'var(--nf-digit)', ink: 0.745, top: 0.163 }

/** Pieces can be dragged where they're layered (the xl collage); below that they sit in a grid. */
const DRAG_QUERY = '(min-width: 1280px)'
let topLayer = 40

type ContrastRequired = { text?: number; large_text?: number; ui?: number }

/** `pull` draws a box toward the message (cost per pixel of gap), so the cards gather around it. */
export interface Box { id: string; w: number; h: number; layer: 'front' | 'back'; pull?: number }
export interface Rect { x: number; y: number; w: number; h: number }

const overlap = (a: Rect, b: Rect) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))

/**
 * Places boxes at random in an area, never over `keepOut` (the message and buttons) when there's room, and with as
 * little overlap as it can find: pieces and digits in front, the backdrop (shapes, icons, letters) behind, which also
 * avoids the front so it shows between the pieces. Boxes with `pull` are drawn toward the message. Each box takes the
 * best of a few hundred random spots. The 4, 0, 4 are then given their spots left to right, so they read.
 */
export function scatter(area: { w: number; h: number }, keepOut: Rect, boxes: Box[], rand = Math.random, edge = 24): Record<string, { x: number; y: number }> {
  const out: Record<string, { x: number; y: number }> = {}
  const placed: Array<Rect & { layer: Box['layer'] }> = []
  // Front first, pulled boxes first within it, then by size.
  const rank = (b: Box) => (b.layer === 'front' ? 0 : 2) + (b.pull ? 0 : 1)
  const sorted = [...boxes].sort((a, b) => rank(a) - rank(b) || b.w * b.h - a.w * a.h)
  for (const b of sorted) {
    let best: { x: number; y: number; cover: number; cost: number } | null = null
    for (let k = 0; k < 400; k++) {
      // Half the tries snap one side to the message's or the area's edge, so the narrow strips beside the message get found.
      const maxX = Math.max(edge, area.w - edge - b.w), maxY = Math.max(edge, area.h - edge - b.h)
      const clamp = (n: number, max: number) => Math.min(Math.max(n, edge), max)
      const snapX = [edge, keepOut.x - b.w, keepOut.x + keepOut.w, maxX], snapY = [edge, keepOut.y - b.h, keepOut.y + keepOut.h, maxY]
      const x = k % 4 === 1 ? clamp(snapX[Math.floor(rand() * 4)], maxX) : edge + rand() * (maxX - edge)
      const y = k % 4 === 3 ? clamp(snapY[Math.floor(rand() * 4)], maxY) : edge + rand() * (maxY - edge)
      const r = { x, y, w: b.w, h: b.h }
      // Covering the message is worse than any overlap between pieces: compare that first.
      const cover = overlap(r, keepOut)
      const gap = Math.hypot(Math.max(0, keepOut.x - (x + b.w), x - (keepOut.x + keepOut.w)), Math.max(0, keepOut.y - (y + b.h), y - (keepOut.y + keepOut.h)))
      const cost = placed.reduce((sum, p) => sum + overlap(r, p) * (p.layer === b.layer ? 1 : 0.5), 0) + gap * (b.pull ?? 0)
      if (!best || cover < best.cover || (cover === best.cover && cost < best.cost)) best = { x, y, cover, cost }
      if (cover === 0 && cost === 0) break
    }
    out[b.id] = { x: best!.x, y: best!.y }
    placed.push({ x: best!.x, y: best!.y, w: b.w, h: b.h, layer: b.layer })
  }
  const digits = boxes.filter(b => b.id.startsWith('digit-')).map(b => b.id).sort()
  const spots = digits.map(id => out[id]).sort((a, b) => a.x - b.x)
  digits.forEach((id, i) => { out[id] = spots[i] })
  return out
}

export interface Mark { x: number; y: number; kind: number; tone: number; turn: number }

/**
 * The backdrop texture: Poisson-disk sampling (Bridson's method), so items are random but evenly spread, no two
 * closer than the spacing and no grid to see. It runs past the area's edges, so items are cut off there and the
 * texture reads as continuous. Each item takes a random kind unlike its near neighbors, and a random tone and turn.
 * It's laid out on its own, under the pieces and digits; only the message (`keepOut`) stays clear. `size` is an item's size.
 */
export function texture(area: { w: number; h: number }, keepOut: Rect, size: number, kinds: number, rand = Math.random): Mark[] {
  const r = Math.max(size * BACK_CELL, BACK_CELL_MIN)
  const x0 = -size / 2, y0 = -size / 2, x1 = area.w + size / 2, y1 = area.h + size / 2
  const g = r / Math.SQRT2
  const cols = Math.ceil((x1 - x0) / g), rows = Math.ceil((y1 - y0) / g)
  const grid = new Array<number>(cols * rows).fill(-1)
  const pts: Array<{ x: number; y: number }> = []
  const cellOf = (p: { x: number; y: number }) => [Math.floor((p.x - x0) / g), Math.floor((p.y - y0) / g)]
  const near = (p: { x: number; y: number }, dist: number) => {
    const [cx, cy] = cellOf(p), span = Math.ceil(dist / g), found: number[] = []
    for (let yy = Math.max(0, cy - span); yy <= Math.min(rows - 1, cy + span); yy++)
      for (let xx = Math.max(0, cx - span); xx <= Math.min(cols - 1, cx + span); xx++) {
        const k = grid[yy * cols + xx]
        if (k >= 0 && Math.hypot(pts[k].x - p.x, pts[k].y - p.y) < dist) found.push(k)
      }
    return found
  }
  const add = (p: { x: number; y: number }) => { const [cx, cy] = cellOf(p); grid[cy * cols + cx] = pts.length; pts.push(p); return pts.length - 1 }
  const active = [add({ x: x0 + rand() * (x1 - x0), y: y0 + rand() * (y1 - y0) })]
  while (active.length) {
    const ai = Math.floor(rand() * active.length)
    const base = pts[active[ai]]
    let placed = false
    for (let k = 0; k < 30; k++) {
      const a = rand() * Math.PI * 2, d = r * (1 + rand())
      const p = { x: base.x + Math.cos(a) * d, y: base.y + Math.sin(a) * d }
      if (p.x < x0 || p.x >= x1 || p.y < y0 || p.y >= y1 || near(p, r).length) continue
      active.push(add(p)); placed = true; break
    }
    if (!placed) active.splice(ai, 1)
  }

  const kindOf = new Map<number, number>()
  const marks: Mark[] = []
  const half = size / 2 + 12
  pts.forEach((p, i) => {
    if (overlap({ x: p.x - half, y: p.y - half, w: half * 2, h: half * 2 }, keepOut) > 0) return
    const taken = new Set(near(p, r * 1.6).map(k => kindOf.get(k)))
    let kind = Math.floor(rand() * kinds)
    for (let n = 0; n < kinds && taken.has(kind); n++) kind = (kind + 1) % kinds
    kindOf.set(i, kind)
    marks.push({ x: p.x, y: p.y, kind, tone: Math.floor(rand() * 3), turn: rand() * 24 - 12 })
  })
  return marks
}

/** Dragging for the collage's free pieces: an offset that follows the pointer, and the top layer while held. Tidy up resets it. */
function useDrag(reset: number) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [z, setZ] = useState<number | undefined>(undefined)
  const [dragging, setDragging] = useState(false)
  const start = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)

  useEffect(() => { setOffset({ x: 0, y: 0 }); setZ(undefined) }, [reset])

  function down(e: ReactPointerEvent<HTMLElement>) {
    if (e.button !== 0 || !window.matchMedia(DRAG_QUERY).matches) return
    if ((e.target as HTMLElement).closest('button, a, input, label, [role="radio"], [role="switch"]')) return
    start.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y }
    e.currentTarget.setPointerCapture(e.pointerId)
    setZ(++topLayer)
    setDragging(true)
  }
  function move(e: ReactPointerEvent<HTMLElement>) {
    const s = start.current
    if (s) setOffset({ x: s.ox + e.clientX - s.x, y: s.oy + e.clientY - s.y })
  }
  function up() { start.current = null; setDragging(false) }

  return {
    offset, z, dragging,
    handlers: { onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up },
    className: `xl:cursor-grab xl:touch-none xl:select-none ${dragging ? 'xl:cursor-grabbing' : ''}`,
  }
}

/** A raised piece of the collage, turned slightly, with padding that follows the spacing step. */
function Piece({ children, tilt = 0, className = '', style, pad, reset, straight, label }: {
  children: ReactNode; tilt?: number; className?: string; style?: CSSProperties; pad: string; reset: number; straight: boolean; label: string
}) {
  const d = useDrag(reset)
  const turn = straight ? 0 : tilt
  return (
    <div aria-label={label} role="group" {...d.handlers}
      className={`rounded-radius-lg bg-surface-raised shadow-featured ${d.className} ${d.dragging ? 'shadow-overlay' : 'motion-safe:transition-[transform,padding,box-shadow]'} ${className}`}
      style={{ padding: pad, zIndex: d.z, transform: `translate(${d.offset.x}px, ${d.offset.y}px) rotate(${turn}deg) scale(${d.dragging ? 1.02 : 1})`, ...style }}>
      {children}
    </div>
  )
}

/**
 * One digit of the 404, boxed to the 4's ink so the three sit level on one baseline (the 0's overshoot falls just
 * outside the box, as it does in type). flow-root keeps the glyph's negative margin inside the box, so the box measures
 * the ink. Each is free: it can be dragged like the pieces.
 */
function Digit({ char, color, reset }: { char: string; color: string; reset: number }) {
  const d = useDrag(reset)
  return (
    <span aria-hidden {...d.handlers} className={`relative flow-root shrink-0 ${d.className} ${d.dragging ? '' : 'motion-safe:transition-transform'}`}
      style={{ fontSize: DIGIT.size, height: `${DIGIT.ink}em`, zIndex: d.z ?? 10, transform: `translate(${d.offset.x}px, ${d.offset.y}px) scale(${d.dragging ? 1.03 : 1})` }}>
      <span className="block font-heading font-extrabold leading-none motion-safe:transition-colors" style={{ color, marginTop: `-${DIGIT.top}em` }}>{char}</span>
    </span>
  )
}

const Label = ({ children, gap }: { children: ReactNode; gap?: string }) => (
  <p className="text-caption text-on-surface-muted m-0 flex justify-between gap-2" style={{ marginBottom: gap ?? 'var(--space-2)' }}>{children}</p>
)

/** The current value of a color token on an element, as hex; follows the site theme. */
function useTokenHex(tokens: string[]) {
  const [hex, setHex] = useState<Record<string, string>>({})
  const key = tokens.join(' ')
  useEffect(() => {
    const read = () => {
      const cs = getComputedStyle(document.documentElement)
      setHex(Object.fromEntries(key.split(' ').map(t => [t, cs.getPropertyValue(`--color-${t}`).trim().toUpperCase()])))
    }
    read()
    const mo = new MutationObserver(read)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', read)
    return () => { mo.disconnect(); mq.removeEventListener('change', read) }
  }, [key])
  return hex
}

/** One side of the contrast card, forced to a mode, with the measured ratio of the ink on its container. */
function ContrastSide({ mode, hue, type, required, gap }: { mode: 'light' | 'dark'; hue: Hue; type: TypeStep; required: ContrastRequired; gap: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [ratio, setRatio] = useState<number | null>(null)
  const h = HUES[hue]
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const cs = getComputedStyle(el)
    const fg = cs.getPropertyValue(`--color-${h.ink}`).trim()
    const bg = cs.getPropertyValue(`--color-${h.soft}`).trim()
    setRatio(fg && bg ? wcagContrast(fg, bg) : null)
  }, [h.ink, h.soft])

  const shown = ratio === null ? '–' : (Math.floor(ratio * 100) / 100).toFixed(2)
  const verdict = ratio === null ? null
    : required.text !== undefined && ratio >= required.text ? { ok: true, text: 'Passes for text' }
    : required.large_text !== undefined && ratio >= required.large_text ? { ok: true, text: 'Large text only' }
    : { ok: false, text: 'Fails for text' }
  return (
    <div ref={ref} data-theme={mode} className="flex flex-col min-w-0" style={{ background: v(h.soft), color: v(h.ink), padding: `calc(var(--space-3) + ${gap} / 4)`, gap: 'var(--space-2)' }}>
      <span className="text-caption flex items-center gap-1 opacity-90">{mode === 'dark' ? <Moon size={12} aria-hidden /> : <Contrast size={12} aria-hidden />}{mode === 'dark' ? 'Dark' : 'Light'}</span>
      <span aria-hidden className="font-heading font-bold leading-none" style={{ fontSize: `min(${TYPE[type].size}, 2.75rem)` }}>Aa</span>
      <span className="font-heading font-bold text-heading-sm tabular-nums">{shown}<span className="text-body-sm font-normal">:1</span></span>
      {verdict && (
        <span className="inline-flex items-center gap-1 self-start whitespace-nowrap rounded-radius-full px-2 py-0.5 text-caption bg-surface-raised text-on-surface">
          {verdict.ok ? <CircleCheck size={12} aria-hidden /> : <CircleAlert size={12} aria-hidden />}{verdict.text}
        </span>
      )}
    </div>
  )
}

/** A burst of dots from a click point, in the swatch color. Skipped when reduced motion is preferred. */
function burst(e: React.MouseEvent<HTMLElement>, color: string) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const host = e.currentTarget
  const r = host.getBoundingClientRect()
  const x = e.clientX ? e.clientX - r.left : r.width / 2
  const y = e.clientY ? e.clientY - r.top : r.height / 2
  for (let i = 0; i < 10; i++) {
    const dot = document.createElement('span')
    const a = (i / 10) * Math.PI * 2
    Object.assign(dot.style, { position: 'absolute', left: `${x}px`, top: `${y}px`, width: '6px', height: '6px', borderRadius: '9999px', background: color, pointerEvents: 'none' })
    host.appendChild(dot)
    dot.animate([{ transform: 'translate(-50%, -50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * 36}px), calc(-50% + ${Math.sin(a) * 36}px)) scale(0.2)`, opacity: 0 }],
      { duration: 520, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => dot.remove()
  }
}

export function NotFoundCollage({ required, standard }: { required: ContrastRequired; standard: string }) {
  const [hue, setHue] = useState<Hue>('blue')
  const [type, setType] = useState<TypeStep>('l')
  const [space, setSpace] = useState<SpaceStep>('4')
  const [straight, setStraight] = useState(false)
  const [reset, setReset] = useState(0)
  const [toast, setToast] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const h = HUES[hue]
  const t = TYPE[type]
  const s = SPACE[space]
  const gap = s.v
  const pad = `calc(var(--space-3) + ${gap} / 4)`
  const hex = useTokenHex((Object.keys(HUES) as Hue[]).map(k => HUES[k].strong))
  const piece = { pad, reset, straight }

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(false), 3200)
    return () => clearTimeout(id)
  }, [toast])

  // The wide layout: one screen under the header, the message centered, everything else scattered around it (D52).
  const hero = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const items = useRef(new Map<string, HTMLElement>())
  const [spots, setSpots] = useState<Record<string, { x: number; y: number }> | null>(null)
  const [heroH, setHeroH] = useState<number | null>(null)
  const [shuffle, setShuffle] = useState(0)
  const [frame, setFrame] = useState<{ w: number; h: number; keepOut: Rect } | null>(null)
  const [marks, setMarks] = useState<Mark[]>([])
  const register = (id: string) => (el: HTMLElement | null) => { if (el) items.current.set(id, el); else items.current.delete(id) }

  useEffect(() => {
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const layout = () => {
      const el = hero.current
      if (cancelled || !el) return
      if (!window.matchMedia(DRAG_QUERY).matches) { setSpots(null); setHeroH(null); setFrame(null); return }
      const top = el.getBoundingClientRect().top + window.scrollY
      const H = Math.max(window.innerHeight - top, 560)
      setHeroH(H)
      const W = el.clientWidth
      const c = content.current!
      // The message is centered by a transform, which offsetLeft and offsetTop don't include.
      const keepOut = { x: (W - c.offsetWidth) / 2 - 24, y: (H - c.offsetHeight) / 2 - 24, w: c.offsetWidth + 48, h: c.offsetHeight + 48 }
      const boxes: Box[] = [...items.current].map(([id, node]) => ({ id, w: node.offsetWidth + 12, h: node.offsetHeight + 12, layer: 'front', pull: id.startsWith('digit-') ? undefined : CARD_PULL }))
      setSpots(scatter({ w: W, h: H }, keepOut, boxes))
      setFrame({ w: W, h: H, keepOut })
    }
    document.fonts.ready.then(layout)
    const onResize = () => { clearTimeout(timer); timer = setTimeout(layout, 150) }
    window.addEventListener('resize', onResize)
    return () => { cancelled = true; clearTimeout(timer); window.removeEventListener('resize', onResize) }
  }, [shuffle])

  // The backdrop follows the hero and the type step on its own; the pieces and digits keep their places.
  const backSize = Math.round(t.px * 1.6)
  useEffect(() => {
    setMarks(frame ? texture({ w: frame.w, h: frame.h }, frame.keepOut, backSize, BACK_SHAPES.length + BACK_ICONS.length + BACK_GLYPHS.length) : [])
  }, [frame, backSize])

  /** A scattered item: placed absolutely on wide screens once laid out, in the flow below that. */
  const place = (id: string, child: ReactNode, className = '') => {
    const at = spots?.[id]
    return (
      <div key={id} ref={register(id)} className={`xl:absolute motion-safe:transition-opacity duration-300 ${at ? '' : 'xl:opacity-0'} ${className}`} style={at ? { left: at.x, top: at.y } : undefined}>
        {child}
      </div>
    )
  }

  return (
    <div ref={hero} className="relative isolate overflow-x-clip xl:overflow-hidden xl:h-[calc(100svh-60px)] [--nf-digit:clamp(7.7rem,26.4vw,22rem)] xl:[--nf-digit:min(15vw,16rem)]" style={heroH ? { height: heroH } : undefined}>
      {/*
        The backdrop, behind everything: an even texture of shapes, icons, and letter specimens over the whole hero,
        each one flat color from the swatch. All follow the type step at one scale (shapes at 1.6 times the size, letters
        at 1.25, icons the letters' height with a matching stroke).
      */}
      <div aria-hidden className="hidden xl:block absolute inset-0 z-0 pointer-events-none">
        {marks.map((m, i) => {
          const tone = [v(h.strong), v(h.soft), 'var(--color-border-strong)'][m.tone]
          const shapes = BACK_SHAPES.length, icons = BACK_ICONS.length
          const Icon = BACK_ICONS[m.kind - shapes]
          return (
            <span key={i} className="absolute block motion-safe:transition-colors" style={{ left: m.x, top: m.y, color: tone, transform: `translate(-50%, -50%) rotate(${m.turn}deg)` }}>
              {m.kind < shapes ? <span className="block" style={{ width: `calc(${t.size} * 1.6)`, height: `calc(${t.size} * 1.6)`, borderRadius: BACK_SHAPES[m.kind], background: 'currentColor' }} />
                : m.kind < shapes + icons ? <Icon size={Math.round(t.px * 1.25)} strokeWidth={2.25} className="block" />
                : <span className="block font-heading font-bold leading-none" style={{ fontSize: `calc(${t.size} * 1.25)` }}>{BACK_GLYPHS[m.kind - shapes - icons]}</span>}
            </span>
          )
        })}
      </div>

      {/* The digits: in a row on narrow screens, scattered (still reading 4, 0, 4 left to right) on wide ones. */}
      <div aria-hidden className="flex items-center justify-center select-none xl:contents" style={{ gap: 'clamp(0.25rem, 1.5vw, 1.25rem)' }}>
        {place('digit-1', <Digit char="4" color="var(--color-on-surface)" reset={reset} />)}
        {place('digit-2', <Digit char="0" color="var(--color-on-surface)" reset={reset} />)}
        {place('digit-3', <Digit char="4" color="var(--color-on-surface)" reset={reset} />)}
      </div>

      {/* The message, centered in the hero on wide screens; never covered when the pieces are placed. */}
      <div ref={content} className="relative z-10 mt-8 text-center xl:mt-0 xl:absolute xl:left-1/2 xl:top-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2 xl:w-[28rem]">
        <h1 className="text-heading-md font-heading text-on-surface m-0"><span className="sr-only">404: </span>This page isn’t here.</h1>
        <p className="text-body text-on-surface-muted m-0 mt-2 mx-auto max-w-reading-width">The link may be old, or the address mistyped. While you’re here, the pieces on this page are live: pick a swatch, a type size, or a spacing step, and the page follows. On a wide screen, drag them around.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <Link href="/" className={`inline-flex items-center h-control-height px-4 rounded-radius-md bg-primary text-on-primary text-label shadow-control hover:bg-primary-hover ${focusRing}`}>Go to the home page</Link>
          <Link href="/start" className={`inline-flex items-center h-control-height px-4 rounded-radius-md text-label text-on-surface border border-border-strong hover:bg-surface-hover ${focusRing}`}>Start a design system</Link>
        </div>
      </div>

      {/* The pieces: a grid on narrow screens, scattered on wide ones. */}
      <div className="grid gap-6 mt-10 md:grid-cols-2 xl:contents">
        {place('swatches', (
            <Piece {...piece} label="Swatches" tilt={-2} className="relative z-20 xl:w-[21rem]">
              <Label gap={gap}><span>Swatches</span><span>{h.label}</span></Label>
              <div role="radiogroup" aria-label="Swatch" className="grid" style={{ gap, gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                {(Object.keys(HUES) as Hue[]).map(k => (
                  <button key={k} type="button" role="radio" aria-checked={k === hue} aria-label={HUES[k].label} onClick={() => setHue(k)}
                    className={`group text-left rounded-radius-md overflow-hidden bg-surface-raised ring-1 ring-border motion-safe:transition-transform hover:-translate-y-0.5 aria-checked:ring-2 aria-checked:ring-on-surface ${focusRing}`}>
                    <span className="block aspect-[4/3]" style={{ background: v(HUES[k].strong) }} />
                    <span className="block px-2 py-1.5">
                      <span className="block text-label text-on-surface leading-tight">{HUES[k].label}</span>
                      <span className="block font-mono text-caption text-on-surface-muted">{hex[HUES[k].strong] || ' '}</span>
                    </span>
                  </button>
                ))}
              </div>
            </Piece>
        ))}
        {place('spacing', (
            <Piece {...piece} label="Spacing" tilt={2} className="relative z-20 xl:w-72">
              <Label gap={gap}><span>Spacing</span><span className="font-mono">space-{space} · {s.px}px</span></Label>
              <Segmented label="Spacing" value={space} onChange={setSpace} options={(Object.keys(SPACE) as SpaceStep[]).map(k => ({ value: k, label: String(SPACE[k].px) }))} />
              <div aria-hidden className="flex flex-col" style={{ gap, marginTop: gap }}>
                {[0.35, 0.65, 1].map(f => <span key={f} className="block h-3 rounded-radius-full motion-safe:transition-all" style={{ width: `${f * 100}%`, background: f === 1 ? v(h.strong) : v(h.soft) }} />)}
              </div>
            </Piece>
        ))}
        {place('type', (
            <Piece {...piece} label="Type size" tilt={-1.5} className="relative z-20 xl:w-[22rem]">
              <Label gap={gap}><span>Type size</span><span className="font-mono">{t.role} · {t.px}px</span></Label>
              <Segmented label="Type size" value={type} onChange={setType} options={(Object.keys(TYPE) as TypeStep[]).map(k => ({ value: k, label: TYPE[k].label }))} />
              <p aria-hidden className="font-heading font-bold m-0 leading-tight motion-safe:transition-all" style={{ fontSize: t.size, color: v(h.ink), marginTop: gap }}>Sphinx of black quartz, judge my vow.</p>
            </Piece>
        ))}
        {place('buttons', (
            <Piece {...piece} label="Buttons" tilt={-2} className="relative z-20 xl:w-[19rem]">
              <Label gap={gap}><span>Buttons</span></Label>
              <div className="flex flex-wrap" style={{ gap }}>
                <button type="button" onClick={e => burst(e, v(h.strong))}
                  className={`relative inline-flex items-center h-control-height px-4 rounded-radius-md text-label shadow-control motion-safe:transition-transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${focusRing}`}
                  style={{ background: v(h.ink), color: v(h.soft) }}>Press me</button>
                <button type="button" onClick={() => dialog.current?.showModal()}
                  className={`inline-flex items-center h-control-height px-4 rounded-radius-md text-label border-2 motion-safe:transition-colors hover:bg-[var(--hover)] active:scale-95 ${focusRing}`}
                  style={{ borderColor: v(h.ink), color: v(h.ink), '--hover': v(h.soft) } as CSSProperties}>Open a modal</button>
                <button type="button" onClick={() => setToast(true)}
                  className={`inline-flex items-center h-control-height px-3 rounded-radius-md text-label underline decoration-2 underline-offset-4 decoration-transparent hover:decoration-current motion-safe:transition-colors active:scale-95 ${focusRing}`}
                  style={{ color: v(h.ink) }}>Show a toast</button>
              </div>
              <div className="flex items-center justify-between border-t border-border" style={{ marginTop: gap, paddingTop: gap, gap }}>
                <button type="button" role="switch" aria-checked={straight} onClick={() => setStraight(x => !x)} className={`inline-flex items-center gap-2 text-label text-on-surface rounded-radius-md ${focusRing}`}>
                  <span className="relative inline-block w-9 h-5 rounded-radius-full motion-safe:transition-colors" style={{ background: straight ? v(h.ink) : 'var(--color-border-strong)' }}>
                    <span className="absolute top-0.5 left-0.5 size-4 rounded-radius-full bg-surface-raised shadow-control motion-safe:transition-transform" style={{ transform: straight ? 'translateX(1rem)' : 'none' }} />
                  </span>
                  Straighten
                </button>
                <span className="flex gap-2">
                <button type="button" onClick={() => { setReset(n => n + 1); setStraight(false) }} className={`text-label text-on-surface-muted hover:text-on-surface rounded-radius-md px-1 ${focusRing}`}>Tidy up</button>
                <button type="button" onClick={() => { setReset(n => n + 1); setStraight(false); setShuffle(n => n + 1) }} className={`text-label text-on-surface-muted hover:text-on-surface rounded-radius-md px-1 ${focusRing}`}>Shuffle</button>
                </span>
              </div>
            </Piece>
        ))}
        {place('contrast', (
            <Piece {...piece} label="Contrast" tilt={2.5} className="relative z-20 xl:w-[22rem]">
              <Label gap={gap}><span>Contrast</span><span>{standard}</span></Label>
              <div className="grid grid-cols-2 rounded-radius-md overflow-hidden ring-1 ring-border">
                <ContrastSide mode="light" hue={hue} type={type} required={required} gap={gap} />
                <ContrastSide mode="dark" hue={hue} type={type} required={required} gap={gap} />
              </div>
              <p className="font-mono text-caption text-on-surface-muted m-0 break-words" style={{ marginTop: 'var(--space-2)' }}>{h.ink} on {h.soft}</p>
            </Piece>
        ))}
      </div>

      {/* A click on the scrim lands on the dialog itself (the padding is on the inner box), so it closes the modal. */}
      <dialog ref={dialog} aria-labelledby="nf-modal-title" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
        className="rounded-radius-lg bg-surface-overlay text-on-surface shadow-overlay p-0 max-w-sm w-[calc(100%-2.5rem)] backdrop:bg-surface-inverse backdrop:opacity-60">
        <div className="p-panel-padding">
        <div className="flex items-start justify-between gap-4">
          <h2 id="nf-modal-title" className="font-heading text-heading-sm m-0">A modal, at least</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={`rounded-radius-md p-1 text-on-surface-muted hover:bg-surface-hover ${focusRing}`}><X size={18} aria-hidden /></button>
        </div>
        <p className="text-body text-on-surface-muted m-0 mt-2">This opened fine. The page you wanted didn’t.</p>
        <div className="flex flex-wrap justify-end gap-2 mt-5">
          <button type="button" onClick={() => dialog.current?.close()} className={`inline-flex items-center h-control-height px-4 rounded-radius-md text-label text-on-surface border border-border-strong hover:bg-surface-hover ${focusRing}`}>Stay here</button>
          <Link href="/" className={`inline-flex items-center h-control-height px-4 rounded-radius-md bg-primary text-on-primary text-label shadow-control hover:bg-primary-hover ${focusRing}`}>Go home</Link>
        </div>
        </div>
      </dialog>

      <div role="status" aria-live="polite" className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-5 pointer-events-none">
        {toast && (
          <div className="pointer-events-auto flex items-center gap-3 rounded-radius-lg bg-surface-inverse text-on-surface-inverse shadow-overlay px-4 py-3 text-body-sm motion-safe:animate-[nf-toast_240ms_ease-out]">
            <CircleCheck size={16} aria-hidden style={{ color: v(h.soft) }} />
            Saved nowhere. This page doesn’t exist.
            <button type="button" aria-label="Dismiss" onClick={() => setToast(false)} className={`rounded-radius-sm p-0.5 opacity-80 hover:opacity-100 ${focusRing}`}><X size={14} aria-hidden /></button>
          </div>
        )}
      </div>
      <style>{'@keyframes nf-toast{from{transform:translateY(1rem);opacity:0}to{transform:none;opacity:1}}'}</style>
    </div>
  )
}
