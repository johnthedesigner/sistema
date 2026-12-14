/**
 * The live illustrations' shared runtime (Illustration.tsx): one renderer (in pieces.generated.js), one
 * animation loop, drawing only what's on screen and moving: floating orbs, and hover flourishes while they
 * play. three.js loads with the first illustration that comes into view, only with WebGL and without
 * reduced motion. The site's theme switch rebuilds every piece.
 */
type Pieces = typeof import('@/components/world/pieces.generated.js')
type Card = NonNullable<ReturnType<Pieces['preparePiece']>>

interface Item {
  id: string
  aspect: number
  motion: 'idle' | 'hover'
  frame: HTMLElement
  canvas: HTMLCanvasElement
  onLive: (b: boolean) => void
  card?: Card
  visible: boolean
  hoverAt?: number
}

const items = new Set<Item>()
let pieces: Pieces | null = null
let loading: Promise<Pieces | null> | null = null
let running = false
let watching = false

function siteTheme(): 'light' | 'dark' {
  const t = document.documentElement.getAttribute('data-theme')
  if (t === 'light' || t === 'dark') return t
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function canRun() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

function load() {
  loading ??= import('@/components/world/pieces.generated.js').then(m => (pieces = m)).catch(() => null)
  return loading
}

/** Size the canvas to its frame, in device pixels. */
function size(item: Item) {
  const r = Math.min(devicePixelRatio || 1, 2), w = item.frame.clientWidth, h = item.frame.clientHeight
  item.canvas.width = Math.max(1, Math.round(w * r)); item.canvas.height = Math.max(1, Math.round(h * r))
}

function prepare(item: Item) {
  if (!pieces) return
  pieces.setPieceTheme(siteTheme())
  const card = pieces.preparePiece(item.id, item.aspect)
  if (!card) return
  item.card = card
  size(item)
  pieces.drawPiece(card, item.canvas, performance.now() / 1000)
  item.onLive(true)
}

function moving(item: Item, now: number) {
  return item.visible && !!item.card && (item.card.orbs.length > 0 || (item.hoverAt !== undefined && now - item.hoverAt < item.card.hoverMs))
}

function loop(now: number) {
  let any = false
  for (const item of items) {
    if (!item.card || !item.visible) continue
    const hovering = item.hoverAt !== undefined && now - item.hoverAt < item.card.hoverMs
    if (item.card.orbs.length === 0 && !hovering && item.hoverAt === undefined) continue
    const p = hovering ? (now - item.hoverAt!) / item.card.hoverMs : null
    pieces!.drawPiece(item.card, item.canvas, now / 1000, p)
    if (!hovering && item.hoverAt !== undefined) { item.hoverAt = undefined; pieces!.drawPiece(item.card, item.canvas, now / 1000) }
    if (moving(item, now)) any = true
  }
  running = any
  if (any) requestAnimationFrame(loop)
}
function kick() { if (!running) { running = true; requestAnimationFrame(loop) } }

/** Rebuild every piece when the site's theme changes. */
function watchTheme() {
  if (watching) return
  watching = true
  const again = () => { for (const item of items) if (item.card) prepare(item); kick() }
  new MutationObserver(again).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', again)
}

export function register(item: Omit<Item, 'visible'>): () => void {
  if (!canRun()) return () => {}
  const it: Item = { ...item, visible: false }
  items.add(it)
  watchTheme()
  const io = new IntersectionObserver(([e]) => {
    it.visible = e.isIntersecting
    if (!it.visible) return
    if (it.card) { kick(); return }
    load().then(m => { if (m && items.has(it)) { prepare(it); kick() } })
  }, { rootMargin: '120px' })
  io.observe(it.frame)
  const host = (it.motion === 'hover' && (it.frame.closest('[data-illustration-hover]') as HTMLElement | null)) || it.frame
  const onEnter = () => { if (it.motion !== 'hover' || !it.card) return; it.hoverAt = performance.now(); kick() }
  host.addEventListener('mouseenter', onEnter)
  host.addEventListener('focusin', onEnter)
  const onResize = () => { if (it.card && pieces) { size(it); pieces.drawPiece(it.card, it.canvas, performance.now() / 1000) } }
  window.addEventListener('resize', onResize)
  return () => {
    items.delete(it); io.disconnect()
    host.removeEventListener('mouseenter', onEnter); host.removeEventListener('focusin', onEnter)
    window.removeEventListener('resize', onResize)
  }
}
