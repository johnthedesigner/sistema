'use client'

/**
 * The 404 page's collage (D52): a big 404 layered with pieces of Sistema's tools and specimens and a few loose
 * components. Three controls drive the pieces: a swatch set (every color), type sizes (text and icons), and spacing
 * steps (the space inside each piece and the ring's stroke, never where the pieces sit). On wide screens the pieces
 * can be dragged. Colors are the site's role tokens, sizes the type tokens, steps the spacing tokens.
 */
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { wcagContrast } from 'culori'
import { CircleAlert, CircleCheck, Component, Contrast, Info, Layers, Moon, Palette, Ruler, Shapes, Type, TriangleAlert, X } from 'lucide-react'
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
  s: { label: 'S', role: 'body', size: 'var(--size-base)', px: 16, icon: 20 },
  m: { label: 'M', role: 'heading-md', size: 'var(--size-xl)', px: 25, icon: 24 },
  l: { label: 'L', role: 'heading-xl', size: 'var(--size-3xl)', px: 39, icon: 28 },
  xl: { label: 'XL', role: 'title', size: 'var(--size-4xl)', px: 49, icon: 32 },
} as const
type TypeStep = keyof typeof TYPE

/** `cols` keeps the swatch rows even at every step: six swatches as two rows of three, or three rows of two. */
const SPACE = {
  '1': { px: 4, v: 'var(--space-1)', cols: 3 },
  '2': { px: 8, v: 'var(--space-2)', cols: 3 },
  '4': { px: 16, v: 'var(--space-4)', cols: 3 },
  '6': { px: 24, v: 'var(--space-6)', cols: 3 },
  '12': { px: 48, v: 'var(--space-12)', cols: 2 },
} as const
type SpaceStep = keyof typeof SPACE

/**
 * The heading face's "4": its ink is 0.745em tall and starts 0.163em below the top of a line-height-1 box (measured
 * from Plus Jakarta Sans 800). Boxing each digit to its ink lets the 4s and the ring line up exactly.
 */
const DIGIT = { size: 'clamp(7.7rem, 26.4vw, 22rem)', ink: 0.745, top: 0.163 }

/** Pieces can be dragged where they're layered (the lg collage); below that they stack. */
const DRAG_QUERY = '(min-width: 1024px)'
let topLayer = 40

type ContrastRequired = { text?: number; large_text?: number; ui?: number }

/** A raised piece of the collage, turned slightly, with padding that follows the spacing step. */
function Piece({ children, tilt = 0, className = '', style, pad, reset, straight, label }: {
  children: ReactNode; tilt?: number; className?: string; style?: CSSProperties; pad: string; reset: number; straight: boolean; label: string
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [z, setZ] = useState<number | undefined>(undefined)
  const [dragging, setDragging] = useState(false)
  const start = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)

  useEffect(() => { setOffset({ x: 0, y: 0 }); setZ(undefined) }, [reset])

  function down(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0 || !window.matchMedia(DRAG_QUERY).matches) return
    if ((e.target as HTMLElement).closest('button, a, input, label, [role="radio"], [role="switch"]')) return
    start.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y }
    e.currentTarget.setPointerCapture(e.pointerId)
    setZ(++topLayer)
    setDragging(true)
  }
  function move(e: ReactPointerEvent<HTMLDivElement>) {
    const s = start.current
    if (s) setOffset({ x: s.ox + e.clientX - s.x, y: s.oy + e.clientY - s.y })
  }
  function up() { start.current = null; setDragging(false) }

  const turn = straight ? 0 : tilt
  return (
    <div aria-label={label} role="group" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      className={`rounded-radius-lg bg-surface-raised shadow-featured lg:cursor-grab lg:touch-none lg:select-none ${dragging ? 'lg:cursor-grabbing shadow-overlay' : 'motion-safe:transition-[transform,padding,box-shadow]'} ${className}`}
      style={{ padding: pad, zIndex: z, transform: `translate(${offset.x}px, ${offset.y}px) rotate(${turn}deg) scale(${dragging ? 1.02 : 1})`, ...style }}>
      {children}
    </div>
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
  const [checked, setChecked] = useState<Record<string, boolean>>({})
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

  const shapes = ['var(--radius-none)', 'var(--radius-md)', 'var(--radius-xl)', 'var(--radius-full)']
  const digit = (color: string) => (
    <span aria-hidden className="block shrink-0" style={{ fontSize: DIGIT.size, height: `${DIGIT.ink}em` }}>
      <span className="block font-heading font-extrabold leading-none motion-safe:transition-colors" style={{ color, marginTop: `-${DIGIT.top}em` }}>4</span>
    </span>
  )

  return (
    <div className="relative overflow-x-clip">
      {/* The stage: on wide screens the pieces are layered over and around the 404; narrower, they sit in a grid below it. */}
      <div className="relative grid gap-6 md:grid-cols-2 lg:block lg:h-[70rem]">
        {/* Shapes behind the digits, sized by the type step. */}
        <div aria-hidden className="hidden lg:block">
          {shapes.map((r, i) => (
            <span key={r} className="absolute block motion-safe:transition-all" style={{
              width: `calc(${t.size} * ${i % 2 ? 2.5 : 3.5})`, height: `calc(${t.size} * ${i % 2 ? 2.5 : 3.5})`, borderRadius: r,
              background: i % 2 ? v(h.soft) : v(h.strong), opacity: i % 2 ? 1 : 0.9,
              left: ['12%', '74%', '60%', '24%'][i], top: ['50%', '54%', '12%', '10%'][i], transform: `rotate(${(i - 1.5) * 14}deg)`,
            }} />
          ))}
        </div>

        {/* The 404: two 4s and a ring, each boxed to the 4's ink so all three are level. The ring's stroke follows the spacing step. */}
        <h1 className="m-0 flex items-center justify-center select-none md:col-span-2 lg:absolute lg:inset-x-0 lg:top-[17.5rem] lg:z-10" style={{ gap: 'clamp(0.25rem, 1.5vw, 1.25rem)' }} aria-label="404: page not found">
          {digit(v(h.strong))}
          <span aria-hidden className="relative block shrink-0 rounded-radius-full motion-safe:transition-all" style={{ fontSize: DIGIT.size, height: `${DIGIT.ink}em`, width: '0.56em', background: v(h.soft), border: `min(calc(${gap} + var(--space-2)), 4vw) solid ${v(h.ink)}` }}>
            <span className="absolute inset-0 flex items-center justify-center font-heading font-bold" style={{ fontSize: `min(${t.size}, 7vw)`, color: v(h.ink) }}>Aa</span>
          </span>
          {digit('var(--color-on-surface)')}
        </h1>

        <Piece {...piece} label="Swatches" tilt={-2} className="lg:absolute lg:left-0 lg:top-0 lg:w-[21rem] lg:z-20">
          <Label gap={gap}><span>Swatches</span><span>{h.label}</span></Label>
          <div role="radiogroup" aria-label="Swatch" className="grid" style={{ gap, gridTemplateColumns: `repeat(${s.cols}, minmax(0, 1fr))` }}>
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

        <Piece {...piece} label="Spacing" tilt={2} className="lg:absolute lg:right-0 lg:top-8 lg:w-72 lg:z-20">
          <Label gap={gap}><span>Spacing</span><span className="font-mono">space-{space} · {s.px}px</span></Label>
          <Segmented label="Spacing" value={space} onChange={setSpace} options={(Object.keys(SPACE) as SpaceStep[]).map(k => ({ value: k, label: String(SPACE[k].px) }))} />
          <div aria-hidden className="flex flex-col" style={{ gap, marginTop: gap }}>
            {[0.35, 0.65, 1].map(f => <span key={f} className="block h-3 rounded-radius-full motion-safe:transition-all" style={{ width: `${f * 100}%`, background: f === 1 ? v(h.strong) : v(h.soft) }} />)}
          </div>
        </Piece>

        <Piece {...piece} label="Icons" tilt={-3} className="lg:absolute lg:left-[38%] lg:top-4 lg:z-20">
          <Label gap={gap}><span>Icons</span><span>{t.icon}px</span></Label>
          <div aria-hidden className="grid grid-cols-4" style={{ gap }}>
            {[Palette, Type, Ruler, Contrast, Moon, Shapes, Layers, Component].map((I, i) => (
              <span key={i} className="grid place-items-center rounded-radius-md motion-safe:transition-all" style={{ background: v(h.soft), color: v(h.ink), width: t.icon + 16, height: t.icon + 16 }}>
                <I size={t.icon} strokeWidth={1.75} />
              </span>
            ))}
          </div>
        </Piece>

        <Piece {...piece} label="Type size" tilt={-1.5} className="lg:absolute lg:left-[1%] lg:top-[37rem] lg:w-[22rem] lg:z-20">
          <Label gap={gap}><span>Type size</span><span className="font-mono">{t.role} · {t.px}px</span></Label>
          <Segmented label="Type size" value={type} onChange={setType} options={(Object.keys(TYPE) as TypeStep[]).map(k => ({ value: k, label: TYPE[k].label }))} />
          <p aria-hidden className="font-heading font-bold m-0 leading-tight motion-safe:transition-all" style={{ fontSize: t.size, color: v(h.ink), marginTop: gap }}>Sphinx of black quartz, judge my vow.</p>
        </Piece>

        <Piece {...piece} label="Contrast" tilt={2.5} className="lg:absolute lg:left-[35%] lg:top-[39rem] lg:w-[23rem] lg:z-30">
          <Label gap={gap}><span>Contrast</span><span>{standard}</span></Label>
          <div className="grid grid-cols-2 rounded-radius-md overflow-hidden ring-1 ring-border">
            <ContrastSide mode="light" hue={hue} type={type} required={required} gap={gap} />
            <ContrastSide mode="dark" hue={hue} type={type} required={required} gap={gap} />
          </div>
          <p className="font-mono text-caption text-on-surface-muted m-0 break-words" style={{ marginTop: 'var(--space-2)' }}>{h.ink} on {h.soft}</p>
        </Piece>

        <Piece {...piece} label="Buttons" tilt={-2} className="lg:absolute lg:right-[1%] lg:top-[35rem] lg:w-[19rem] lg:z-20">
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
            <button type="button" onClick={() => { setReset(n => n + 1); setStraight(false) }} className={`text-label text-on-surface-muted hover:text-on-surface rounded-radius-md px-1 ${focusRing}`}>Tidy up</button>
          </div>
        </Piece>

        <Piece {...piece} label="Messages" tilt={1.5} className="lg:absolute lg:left-[8%] lg:top-[57rem] lg:w-[22rem] lg:z-20">
          <Label gap={gap}><span>Messages</span></Label>
          <div className="flex flex-col" style={{ gap }}>
            {[
              { I: Info, bg: 'info-container', fg: 'on-info-container', text: 'The link may be old, or the address mistyped.' },
              { I: TriangleAlert, bg: 'warning-container', fg: 'on-warning-container', text: 'There’s no page at this address.' },
              { I: CircleCheck, bg: 'success-container', fg: 'on-success-container', text: 'You found the 404. That part works.' },
            ].map(({ I, bg, fg, text }) => (
              <p key={bg} className="m-0 flex items-start gap-2 rounded-radius-md px-3 py-2 text-body-sm" style={{ background: v(bg), color: v(fg) }}>
                <I size={16} aria-hidden className="shrink-0 mt-0.5" />{text}
              </p>
            ))}
          </div>
        </Piece>

        <Piece {...piece} label="Checklist" tilt={-2.5} className="lg:absolute lg:right-[8%] lg:top-[55rem] lg:w-72 lg:z-20">
          <Label gap={gap}><span>Next steps</span><span>{Object.values(checked).filter(Boolean).length} of 3</span></Label>
          <div className="flex flex-col" style={{ gap }}>
            {['Check the address', 'Try the home page', 'Start a design system'].map(item => (
              <label key={item} className="flex items-center gap-2 text-body text-on-surface cursor-pointer">
                <input type="checkbox" checked={!!checked[item]} onChange={e => setChecked(c => ({ ...c, [item]: e.target.checked }))} className="size-4" style={{ accentColor: v(h.ink) }} />
                <span className={checked[item] ? 'line-through text-on-surface-muted' : ''}>{item}</span>
              </label>
            ))}
          </div>
        </Piece>
      </div>

      <p className="text-heading-md font-heading text-on-surface text-center m-0 mt-section-gap">This page isn’t here.</p>
      <p className="text-body text-on-surface-muted text-center m-0 mt-2 mx-auto max-w-reading-width">The link may be old, or the address mistyped. While you’re here, the pieces above are live: pick a swatch, a type size, or a spacing step, and the page follows. On a wide screen, drag them around.</p>
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <Link href="/" className={`inline-flex items-center h-control-height px-4 rounded-radius-md bg-primary text-on-primary text-label shadow-control hover:bg-primary-hover ${focusRing}`}>Go to the home page</Link>
        <Link href="/start" className={`inline-flex items-center h-control-height px-4 rounded-radius-md text-label text-on-surface border border-border-strong hover:bg-surface-hover ${focusRing}`}>Start a design system</Link>
      </div>

      <dialog ref={dialog} aria-labelledby="nf-modal-title" className="rounded-radius-lg bg-surface-overlay text-on-surface shadow-overlay p-panel-padding max-w-sm w-[calc(100%-2.5rem)] backdrop:bg-surface-inverse backdrop:opacity-60">
        <div className="flex items-start justify-between gap-4">
          <h2 id="nf-modal-title" className="font-heading text-heading-sm m-0">A modal, at least</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={`rounded-radius-md p-1 text-on-surface-muted hover:bg-surface-hover ${focusRing}`}><X size={18} aria-hidden /></button>
        </div>
        <p className="text-body text-on-surface-muted m-0 mt-2">This opened fine. The page you wanted didn’t.</p>
        <div className="flex flex-wrap justify-end gap-2 mt-5">
          <button type="button" onClick={() => dialog.current?.close()} className={`inline-flex items-center h-control-height px-4 rounded-radius-md text-label text-on-surface border border-border-strong hover:bg-surface-hover ${focusRing}`}>Stay here</button>
          <Link href="/" className={`inline-flex items-center h-control-height px-4 rounded-radius-md bg-primary text-on-primary text-label shadow-control hover:bg-primary-hover ${focusRing}`}>Go home</Link>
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
