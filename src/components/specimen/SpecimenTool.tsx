'use client'

/**
 * The specimen tool's demonstration (D46): pick a page and a few visual choices,
 * then flip between the options of one choice on the same screen. Every option
 * stays loaded, so flipping is instant and the differences are easy to see.
 */
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { trackToolPage } from '@/lib/analytics/browser'
import type { Swatch } from '@/lib/tools/swatches'
import { ColorField, ControlGroup, DemoLayout, Segmented } from '@/components/tools/ToolControls'

type Params = {
  layout: string
  accent: string
  neutral: string
  presence: string
  radius: string
  chips: string
  separation: string
  density: string
  font: string
  theme: string
}

const DEFAULTS: Params = {
  layout: 'operations',
  accent: '#1E6B5C',
  neutral: 'neutral',
  presence: 'quiet',
  radius: '8',
  chips: 'scaled',
  separation: 'tone',
  density: 'comfortable',
  font: 'Instrument Sans',
  theme: 'light',
}

/** Each choice, its options, and plain words for what each option looks like. */
const CHOICES: Array<{ key: keyof Params; label: string; options: Array<{ value: string; label: string; says: string }> }> = [
  {
    key: 'presence', label: 'How much color',
    options: [
      { value: 'quiet', label: 'Quiet', says: 'Almost all neutral. Color on the main button, selection, and status only.' },
      { value: 'brand', label: 'Brand', says: 'The brand color also marks the selected navigation item.' },
      { value: 'tinted', label: 'Tinted', says: 'The navigation is a deep block of brand color, and the page takes a faint tint.' },
    ],
  },
  {
    key: 'neutral', label: 'Warm or cool',
    options: [
      { value: 'cool', label: 'Cool', says: 'Grays lean blue.' },
      { value: 'neutral', label: 'Neutral', says: 'Grays carry a trace of the brand hue.' },
      { value: 'warm', label: 'Warm', says: 'Grays lean toward sand.' },
    ],
  },
  {
    key: 'radius', label: 'How round',
    options: [
      { value: '3', label: 'Crisp', says: 'About 3px on controls, 5px on panels.' },
      { value: '8', label: 'Soft', says: 'About 8px on controls, 12px on panels.' },
      { value: '12', label: 'Round', says: 'About 12px on controls, 18px on panels.' },
    ],
  },
  {
    key: 'separation', label: 'How panels separate',
    options: [
      { value: 'tone', label: 'Tone', says: 'No outlines. Panels are a shade lighter than the page.' },
      { value: 'line', label: 'Line', says: 'Panels sit on the page color, outlined with a fine line.' },
      { value: 'shadow', label: 'Shadow', says: 'Panels lift slightly with a soft shadow, no outline.' },
    ],
  },
  {
    key: 'density', label: 'Density',
    options: [
      { value: 'compact', label: 'Compact', says: '13px text, 34px rows.' },
      { value: 'comfortable', label: 'Comfortable', says: '14px text, 42px rows.' },
      { value: 'spacious', label: 'Spacious', says: '15px text, 50px rows.' },
    ],
  },
  {
    key: 'font', label: 'Typeface',
    options: [
      { value: 'Instrument Sans', label: 'Instrument Sans', says: 'Contemporary grotesque, slightly narrow.' },
      { value: 'IBM Plex Sans', label: 'IBM Plex Sans', says: 'Engineered, with a technical edge.' },
      { value: 'Figtree', label: 'Figtree', says: 'Geometric and friendly.' },
      { value: 'Source Sans 3', label: 'Source Sans 3', says: 'Humanist, calm, very readable.' },
      { value: 'Inter', label: 'Inter', says: 'Neutral and familiar; the most common choice.' },
      { value: 'Atkinson Hyperlegible Next', label: 'Atkinson Hyperlegible', says: 'Built so similar letters never look alike.' },
    ],
  },
  {
    key: 'theme', label: 'Theme',
    options: [
      { value: 'light', label: 'Light', says: '' },
      { value: 'dark', label: 'Dark', says: '' },
    ],
  },
  {
    key: 'chips', label: 'Status chips',
    options: [
      { value: 'scaled', label: 'Scaled', says: 'Chips follow the radius.' },
      { value: 'pill', label: 'Pill', says: 'Chips are fully rounded.' },
    ],
  },
]

const LAYOUT_OPTIONS = [
  { value: 'operations', label: 'Operations list' },
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'record', label: 'Record and forms' },
  { value: 'marketing', label: 'Marketing page' },
  { value: 'article', label: 'Article' },
  { value: 'shop', label: 'Product listing' },
  { value: 'phone', label: 'Phone app' },
]

/** Desktop pages draw at 1280 by 900; the phone layout at a phone's 390 by 844, shown no larger than 1:1. */
const sizeOf = (layout: string) => (layout === 'phone' ? { W: 390, H: 844 } : { W: 1280, H: 900 })
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'
const selectClass = `w-full h-10 px-3 rounded-radius-md border border-border-strong bg-surface-raised text-body-sm text-on-surface ${focusRing}`

function src(p: Params): string {
  return `/api/specimen?${new URLSearchParams({ ...p, format: 'html' }).toString()}`
}

type Variant = { value: string; label: string; says: string; url: string }

/** The screen at the width of the column, every option stacked and only the chosen one visible. */
function Stage({ variants, current, layout }: { variants: Variant[]; current: number; layout: string }) {
  const { W, H } = sizeOf(layout)
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(800)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const scale = Math.min(1, width / W)
  return (
    <div ref={box} className="relative w-full overflow-hidden rounded-radius-lg bg-surface" style={{ height: H * scale }}>
      {variants.map((v, k) => (
        <iframe key={v.url} src={v.url} title={v.label || 'Specimen'} tabIndex={-1} aria-hidden={k !== current}
          className="absolute top-0 block border-0 pointer-events-none"
          style={{ left: (width - W * scale) / 2, width: W, height: H, transform: `scale(${scale})`, transformOrigin: '0 0', visibility: k === current ? 'visible' : 'hidden' }} />
      ))}
    </div>
  )
}

/** Full size, over the page. Flips keep the scroll position. */
function Viewer({ variants, start, heading, layout, onPick, onClose }: { variants: Variant[]; start: number; heading: string; layout: string; onPick: (k: number) => void; onClose: () => void }) {
  const { W } = sizeOf(layout)
  const [i, setI] = useState(start)
  const [size, setSize] = useState({ w: 1200, h: 800 })
  const frames = useRef<Array<HTMLIFrameElement | null>>([])
  const close = useRef<HTMLButtonElement>(null)
  const n = variants.length

  const go = (next: number) => {
    const to = (next + n) % n
    if (to === i) return
    try {
      const y = frames.current[i]?.contentWindow?.scrollY ?? 0
      frames.current[to]?.contentWindow?.scrollTo(0, y)
    } catch {}
    setI(to)
    onPick(to)
  }

  useEffect(() => {
    const measure = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    measure()
    close.current?.focus()
    window.addEventListener('resize', measure)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('resize', measure); document.body.style.overflow = prev }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(i + 1)
      else if (e.key === 'ArrowLeft') go(i - 1)
      else if (/^[1-9]$/.test(e.key) && Number(e.key) <= n) go(Number(e.key) - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const bar = 64
  const scale = Math.min(1, (size.w - 32) / W)
  const btn = `h-8 rounded-radius-md px-3 text-label hover:bg-on-surface-inverse/10 ${focusRing}`

  return (
    <div role="dialog" aria-modal="true" aria-label={heading} className="fixed inset-0 z-[100] flex flex-col bg-surface-inverse text-on-surface-inverse">
      <div className="flex shrink-0 items-center gap-4 px-4" style={{ height: bar }}>
        <p className="min-w-0 flex-1 truncate text-body-sm m-0">
          <span className="opacity-70">{heading}</span>
          {variants[i].label && <span className="ml-3 font-medium">{variants[i].label}.</span>}
          {variants[i].says && <span className="ml-1.5 opacity-80">{variants[i].says}</span>}
        </p>
        {n > 1 && (
          <div className="hidden md:flex items-center gap-1">
            <button type="button" onClick={() => go(i - 1)} className={btn} aria-label="Previous option">←</button>
            {variants.map((v, k) => (
              <button key={v.url} type="button" onClick={() => go(k)} aria-pressed={k === i}
                className={`${btn} aria-pressed:bg-on-surface-inverse aria-pressed:text-surface-inverse`}>
                <span className="mr-1.5 text-caption opacity-60">{k + 1}</span>{v.label}
              </button>
            ))}
            <button type="button" onClick={() => go(i + 1)} className={btn} aria-label="Next option">→</button>
          </div>
        )}
        <button ref={close} type="button" onClick={onClose} className={btn}>Close <span className="opacity-60">Esc</span></button>
      </div>
      <div className="relative mx-auto overflow-hidden rounded-radius-md" style={{ width: W * scale, height: size.h - bar - 16 }}>
        {variants.map((v, k) => (
          <iframe key={v.url} ref={el => { frames.current[k] = el }} src={v.url} title={v.label || 'Specimen'}
            className="absolute top-0 left-0 border-0"
            style={{ width: W, height: (size.h - bar - 16) / scale, transform: `scale(${scale})`, transformOrigin: '0 0', visibility: k === i ? 'visible' : 'hidden' }} />
        ))}
      </div>
    </div>
  )
}

export function SpecimenTool({ accents }: { accents: Swatch[] }) {
  const [p, setP] = useState<Params>({ ...DEFAULTS, accent: accents[0]?.hex ?? DEFAULTS.accent })
  const [compare, setCompare] = useState<keyof Params | ''>('separation')
  const [open, setOpen] = useState(false)
  const pageId = useId()
  const compareId = useId()
  const set = (k: keyof Params, v: string) => setP(prev => ({ ...prev, [k]: v }))
  const valid = /^#[0-9a-fA-F]{6}$/.test(p.accent)
  const shown = valid ? p : { ...p, accent: DEFAULTS.accent }

  useEffect(() => { trackToolPage('specimen', { ...p, compare }) }, [p, compare])

  const choice = CHOICES.find(c => c.key === compare)
  // The variants change when anything but the compared choice changes, so flipping keeps every frame loaded.
  const rest = JSON.stringify(compare ? { ...shown, [compare]: '' } : shown)
  const variants: Variant[] = useMemo(() => {
    const base = JSON.parse(rest) as Params
    return choice
      ? choice.options.map(o => ({ value: o.value, label: o.label, says: o.says, url: src({ ...base, [choice.key]: o.value }) }))
      : [{ value: '', label: '', says: '', url: src(base) }]
  }, [choice, rest])
  const current = choice ? Math.max(0, choice.options.findIndex(o => o.value === p[choice.key])) : 0

  return (
    <DemoLayout
      controls={
        <>
          <ControlGroup label="Page" hint="Pick the one closest to your product." htmlFor={pageId}>
            <select id={pageId} value={p.layout} onChange={e => set('layout', e.target.value)} className={selectClass}>
              {LAYOUT_OPTIONS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </ControlGroup>
          <ColorField label="Brand color" hint="The accent the whole screen is built from." value={p.accent} onChange={v => set('accent', v)} swatches={accents} />
          {CHOICES.map(c => (
            <ControlGroup key={c.key} label={c.label}>
              {c.options.length > 3
                ? <select aria-label={c.label} value={p[c.key]} onChange={e => set(c.key, e.target.value)} className={selectClass}>
                    {c.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                : <Segmented full label={c.label} value={p[c.key]} onChange={v => set(c.key, v)} options={c.options} />}
            </ControlGroup>
          ))}
        </>
      }
      output={
        <div className="grid gap-4">
          <div className="rounded-radius-xl bg-surface-raised shadow-featured p-4 md:p-5 grid gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <label htmlFor={compareId} className="text-label text-on-surface">Compare</label>
                <select id={compareId} value={compare} onChange={e => setCompare(e.target.value as keyof Params | '')} className={`${selectClass} w-auto`}>
                  <option value="">Nothing</option>
                  {CHOICES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
              </div>
              <button type="button" onClick={() => setOpen(true)}
                className={`inline-flex items-center h-control-height-sm px-3 rounded-radius-md border border-border-strong text-label text-on-surface hover:bg-surface-hover ${focusRing}`}>Open full size</button>
            </div>
            {choice && (
              <div className="grid gap-2">
                <Segmented label={choice.label} value={p[choice.key]} onChange={v => set(choice.key, v)} options={choice.options} />
                <p className="text-caption text-on-surface-muted m-0">{choice.options[current]?.says || 'Flip between the options; nothing else changes.'}</p>
              </div>
            )}
            <Stage variants={variants} current={current} layout={p.layout} />
          </div>
          <p className="text-caption text-on-surface-muted m-0">
            Every option stays loaded, so flipping is instant. Full size, the arrow and number keys flip too. Open <a className="text-link" href={src(shown)} target="_blank" rel="noreferrer">this screen in a new tab</a>, or see <a className="text-link" href={src(shown).replace('&format=html', '')} target="_blank" rel="noreferrer">its roles as JSON</a>.
          </p>
          {open && (
            <Viewer variants={variants} start={current} layout={p.layout} heading={choice?.label ?? LAYOUT_OPTIONS.find(l => l.value === p.layout)!.label}
              onPick={k => choice && set(choice.key, choice.options[k].value)} onClose={() => setOpen(false)} />
          )}
        </div>
      }
    />
  )
}
