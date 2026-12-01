'use client'

/**
 * The palette tool's demonstration (D46, D53): a list of ramps, each a compact row of inputs (a seed picker whose
 * popover holds the starter swatches, a name, and a switch to keep the seed exactly) over its 19 stops at full width
 * with no gaps, so the steps read as one gradation. One request to /api/palette makes every ramp; they export
 * together, as Tailwind by default.
 */
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, Info, Plus, X } from 'lucide-react'
import { getVisitId, trackToolPage } from '@/lib/analytics/browser'
import { STOPS, toCssGroup, toTailwindGroup, toFigmaPalette, FIGMA_PALETTE_FILE, downloadJson, type Format, type PaletteResult } from '@/lib/palette-format'
import type { Swatch } from '@/lib/tools/swatches'
import { LIMITS } from '@/lib/tools/limits'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'
const HEX = /^#[0-9a-fA-F]{6}$/
const field = `h-control-height-sm rounded-radius-md border border-border-strong bg-surface-raised text-on-surface ${focusRing}`

const FORMATS: Array<{ value: Format; label: string; action: string; hint: string }> = [
  { value: 'tailwind', label: 'Tailwind', action: 'Copy for Tailwind', hint: 'A colors object for theme.extend.colors.' },
  { value: 'css', label: 'CSS variables', action: 'Copy CSS variables', hint: 'Custom properties on :root.' },
  { value: 'figma', label: 'Figma variables', action: 'Download for Figma', hint: 'In Figma’s Variables view, create a collection named Primitives, then import the file.' },
]

interface Ramp { key: number; seed: string; name: string; exact: boolean }

/** Closes a floating panel on Escape or a click outside it. */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close() }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open, close])
  return ref
}

/** A floating panel on the overlay surface, below its trigger. */
const panel = 'absolute z-30 mt-1 rounded-radius-lg bg-surface-overlay shadow-overlay p-3'

/** The seed: one button showing the color; its popover holds the starter swatches, any color, and the hex. */
function SeedPicker({ value, onChange, swatches, label }: { value: string; onChange: (hex: string) => void; swatches: Swatch[]; label: string }) {
  const [open, setOpen] = useState(false)
  const ref = useDismiss(open, () => setOpen(false))
  const id = useId()
  const valid = HEX.test(value)
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-controls={id} aria-label={`${label} seed color, ${value}`} onClick={() => setOpen(o => !o)}
        className={`${field} inline-flex items-center gap-2 pl-1.5 pr-2`}>
        <span aria-hidden className="size-6 rounded-radius-sm shadow-control" style={{ background: valid ? value : 'transparent' }} />
        <span className="font-mono text-code">{value}</span>
        <ChevronDown size={14} aria-hidden className="text-on-surface-muted" />
      </button>
      {open && (
        <div id={id} className={`${panel} left-0 w-64`}>
          <p className="text-caption text-on-surface-muted m-0 mb-2">From Sistema’s palettes</p>
          <div role="group" aria-label="Starter swatches" className="grid grid-cols-8 gap-1.5">
            {swatches.map(s => (
              <button key={s.hex + s.name} type="button" title={`${s.name} ${s.hex}`} aria-label={`${s.name}, ${s.hex}`} aria-pressed={s.hex.toLowerCase() === value.toLowerCase()}
                onClick={() => { onChange(s.hex); setOpen(false) }}
                className={`aspect-square rounded-radius-sm shadow-control aria-pressed:ring-2 aria-pressed:ring-offset-2 aria-pressed:ring-offset-surface-overlay aria-pressed:ring-on-surface ${focusRing}`} style={{ background: s.hex }} />
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3">
            <input type="color" value={valid ? value : '#000000'} onChange={e => onChange(e.target.value.toUpperCase())} aria-label="Pick any color"
              className={`size-control-height-sm shrink-0 rounded-radius-md border border-border bg-surface-raised p-0.5 cursor-pointer ${focusRing}`} />
            <input type="text" value={value} maxLength={7} spellCheck={false} aria-label="Hex" aria-invalid={!valid}
              onChange={e => { const t = e.target.value.trim(); onChange(t.startsWith('#') ? t.toUpperCase() : `#${t.toUpperCase()}`) }}
              className={`${field} flex-1 min-w-0 px-2 font-mono text-code ${valid ? '' : 'border-error'}`} />
          </div>
          {!valid && <p className="text-caption text-on-surface-muted m-0 mt-1.5">A six-digit hex, such as #1163D8.</p>}
        </div>
      )}
    </div>
  )
}

/** An info icon whose tip shows on hover and on focus. */
function Tip({ label, children }: { label: string; children: ReactNode }) {
  const id = useId()
  return (
    <span className="group relative inline-flex">
      <button type="button" aria-label={label} aria-describedby={id} className={`inline-flex rounded-radius-full text-on-surface-muted hover:text-on-surface ${focusRing}`}>
        <Info size={16} aria-hidden />
      </button>
      <span id={id} role="tooltip" className="pointer-events-none absolute z-30 top-full left-1/2 -translate-x-1/2 mt-2 w-72 rounded-radius-md bg-surface-inverse text-on-surface-inverse text-caption p-2.5 shadow-overlay opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible motion-safe:transition-opacity">
        {children}
      </span>
    </span>
  )
}

/** A switch: the label beside a sliding thumb. */
function Switch({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={`inline-flex items-center gap-2 text-label text-on-surface rounded-radius-md ${focusRing}`}>
      <span aria-hidden className={`relative inline-block w-8 h-[18px] rounded-radius-full motion-safe:transition-colors ${checked ? 'bg-primary' : 'bg-border-strong'}`}>
        <span className="absolute top-0.5 left-0.5 size-[14px] rounded-radius-full bg-surface-raised shadow-control motion-safe:transition-transform" style={{ transform: checked ? 'translateX(14px)' : 'none' }} />
      </span>
      {children}
    </button>
  )
}

/** Export: the main button runs the chosen format; the arrow opens the formats. */
function ExportButton({ format, setFormat, onExport, done, disabled }: { format: Format; setFormat: (f: Format) => void; onExport: () => void; done: boolean; disabled: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useDismiss(open, () => setOpen(false))
  const id = useId()
  const f = FORMATS.find(x => x.value === format)!
  return (
    <div ref={ref} className="relative inline-flex">
      <button type="button" onClick={onExport} disabled={disabled}
        className={`inline-flex items-center h-control-height-sm px-3 rounded-l-radius-md text-label ${focusRing} ${done ? 'bg-success text-on-success' : 'bg-primary text-on-primary hover:bg-primary-hover'}`}>
        {done ? 'Copied' : f.action}
      </button>
      <button type="button" aria-label="Export format" aria-haspopup="menu" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}
        className={`inline-flex items-center h-control-height-sm px-2 rounded-r-radius-md border-l border-primary-hover bg-primary text-on-primary hover:bg-primary-hover ${focusRing}`}>
        <ChevronDown size={16} aria-hidden />
      </button>
      {open && (
        <div id={id} role="menu" aria-label="Export format" className={`${panel} right-0 top-full w-72 p-1.5`}>
          {FORMATS.map(o => (
            <button key={o.value} type="button" role="menuitemradio" aria-checked={o.value === format} onClick={() => { setFormat(o.value); setOpen(false) }}
              className={`w-full text-left rounded-radius-md px-2.5 py-2 hover:bg-surface-hover aria-checked:bg-surface-selected ${focusRing}`}>
              <span className="block text-label text-on-surface">{o.label}</span>
              <span className="block text-caption text-on-surface-muted">{o.hint}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/** A token name from what was typed; repeats get a number so every ramp exports. */
function labels(ramps: Ramp[]): string[] {
  const seen = new Map<string, number>()
  return ramps.map(r => {
    const base = r.name.trim().replace(/[^A-Za-z0-9_-]/g, '-') || 'ramp'
    const n = (seen.get(base) ?? 0) + 1
    seen.set(base, n)
    return n === 1 ? base : `${base}-${n}`
  })
}

export function PaletteDemo({ seeds }: { seeds: Swatch[] }) {
  const pick = (prefix: string, fallback: string) => seeds.find(s => s.name.startsWith(prefix))?.hex ?? fallback
  const nextKey = useRef(2)
  const [ramps, setRamps] = useState<Ramp[]>([
    { key: 0, seed: pick('blue', '#1163D8'), name: 'primary', exact: false },
    { key: 1, seed: pick('slate', '#64748B'), name: 'neutral', exact: false },
  ])
  const [results, setResults] = useState<Record<string, PaletteResult>>({})
  const [error, setError] = useState('')
  const [format, setFormat] = useState<Format>('tailwind')
  const [copied, setCopied] = useState('')
  const names = labels(ramps)
  const request = JSON.stringify(ramps.map((r, i) => [names[i], r.seed, r.exact]))

  useEffect(() => {
    const list: Array<[string, string, boolean]> = JSON.parse(request)
    const valid = list.filter(([, seed]) => HEX.test(seed))
    if (!valid.length) return
    const ctrl = new AbortController()
    const t = setTimeout(() => {
      const body = { colors: Object.fromEntries(valid.map(([n, s]) => [n, s])), anchor: valid.filter(([, , e]) => e).map(([n]) => n), c: getVisitId() }
      fetch('/api/palette', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal })
        .then(r => r.json())
        .then(d => {
          if (d.error) setError(d.error)
          else { setError(''); setResults(d.palettes); trackToolPage('palette', { ramps: valid.length, anchored: body.anchor.length }) }
        })
        .catch(() => {})
    }, 150)
    return () => { clearTimeout(t); ctrl.abort() }
  }, [request])

  const update = (key: number, patch: Partial<Ramp>) => setRamps(rs => rs.map(r => (r.key === key ? { ...r, ...patch } : r)))
  function add() {
    const used = new Set(ramps.map(r => r.seed.toLowerCase()))
    const seed = seeds.find(s => !used.has(s.hex.toLowerCase()))?.hex ?? seeds[0]?.hex ?? '#1163D8'
    setRamps(rs => [...rs, { key: nextKey.current++, seed, name: seeds.find(s => s.hex === seed)?.name.split(' ')[0] ?? 'ramp', exact: false }])
  }

  async function copy(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(''), 1500)
    } catch {}
  }
  const ready = names.map((n, i) => [n, results[n], ramps[i]] as const).filter(([, p]) => p) as Array<readonly [string, PaletteResult, Ramp]>
  function exportAll() {
    const group = ready.map(([n, p]) => [n, p] as [string, PaletteResult])
    if (!group.length) return
    if (format === 'tailwind') copy('export', toTailwindGroup(group))
    else if (format === 'css') copy('export', toCssGroup(group))
    else downloadJson(FIGMA_PALETTE_FILE, toFigmaPalette(group.map(([n]) => n), Object.fromEntries(group)))
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-caption text-on-surface-muted m-0 max-w-reading-width">Each stop shows its contrast with white or black, whichever is higher. The outlined stop is the seed’s. Click a stop to copy its hex.</p>
        <ExportButton format={format} setFormat={setFormat} onExport={exportAll} done={copied === 'export'} disabled={!ready.length} />
      </div>
      {error && <p role="alert" className="text-body-sm text-on-surface m-0">{error}</p>}

      <ol className="grid gap-5 m-0 p-0 list-none" aria-label="Ramps">
        {ramps.map((r, i) => {
          const name = names[i]
          const ramp = results[name]
          return (
            <li key={r.key} className="grid gap-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <SeedPicker value={r.seed} onChange={seed => update(r.key, { seed })} swatches={seeds} label={name} />
                <input type="text" value={r.name} onChange={e => update(r.key, { name: e.target.value })} spellCheck={false} maxLength={40} aria-label="Name in your tokens"
                  className={`${field} w-36 px-2 font-mono text-code`} />
                <span className="inline-flex items-center gap-1.5">
                  <Switch checked={r.exact} onChange={exact => update(r.key, { exact })}>Keep seed exactly</Switch>
                  <Tip label="About keeping the seed exactly">
                    Off: the seed sets the hue and how colorful the ramp is, and the stops fall on the even curve. Usually the better ramp. On: the seed becomes its nearest stop exactly and the stops around it ease to fit, for a brand color that must appear as it is.
                  </Tip>
                </span>
                {ramps.length > 1 && (
                  <button type="button" onClick={() => setRamps(rs => rs.filter(x => x.key !== r.key))} aria-label={`Remove ${name}`}
                    className={`ml-auto inline-flex items-center justify-center size-control-height-sm rounded-radius-md text-on-surface-muted hover:bg-surface-hover hover:text-on-surface ${focusRing}`}>
                    <X size={16} aria-hidden />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-[repeat(19,minmax(0,1fr))] rounded-radius-lg overflow-hidden shadow-control" aria-label={`${name} ramp`}>
                {STOPS.map(s => {
                  const stop = ramp?.stops[s]
                  const light = stop ? stop.contrast_white > stop.contrast_black : false
                  const ink = light ? '#FFFFFF' : '#000000'
                  const isSeed = ramp?.seed_stop === s
                  return (
                    <button key={s} type="button" disabled={!stop} onClick={() => stop && copy(`${r.key}-${s}`, stop.hex)}
                      title={stop ? `${name}-${s}: ${stop.hex}, ${stop.contrast_white} : 1 on white, ${stop.contrast_black} : 1 on black${isSeed ? (ramp.anchored ? ' (the seed, exactly)' : ' (nearest the seed)') : ''}` : undefined}
                      className={`relative flex flex-col justify-end h-16 md:h-20 p-1 md:p-1.5 text-left min-w-0 ${focusRing} focus-visible:z-10`}
                      style={{ background: stop?.hex ?? 'var(--color-surface-hover)', color: ink, boxShadow: isSeed ? `inset 0 0 0 2px ${ink}` : undefined }}>
                      <span className="hidden sm:block text-caption font-medium tabular-nums leading-none">{s}</span>
                      <span className="hidden md:block text-caption tabular-nums opacity-80 leading-tight mt-0.5">{copied === `${r.key}-${s}` ? 'Copied' : stop ? (light ? stop.contrast_white : stop.contrast_black).toFixed(1) : ''}</span>
                    </button>
                  )
                })}
              </div>
            </li>
          )
        })}
      </ol>

      <div>
        <button type="button" onClick={add} disabled={ramps.length >= LIMITS.palette.seeds}
          className={`inline-flex items-center gap-1.5 h-control-height-sm px-3 rounded-radius-md text-label text-on-surface border border-border-strong hover:bg-surface-hover disabled:opacity-50 ${focusRing}`}>
          <Plus size={16} aria-hidden /> Add a ramp
        </button>
      </div>
    </div>
  )
}
