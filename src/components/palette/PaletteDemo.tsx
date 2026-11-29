'use client'

/**
 * The palette tool's demonstration (D46): a seed and a name, the 19-stop ramp from
 * /api/palette as you change them, the stop nearest the seed marked, and export.
 */
import { useEffect, useId, useState } from 'react'
import { getVisitId, trackToolPage } from '@/lib/analytics/browser'
import { STOPS, toCss, toTailwind, toFigmaPalette, FIGMA_PALETTE_FILE, downloadJson, type Format, type PaletteResult } from '@/lib/palette-format'
import type { Swatch } from '@/lib/tools/swatches'
import { ColorField, ControlGroup, DemoLayout, Segmented } from '@/components/tools/ToolControls'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'
const HEX = /^#[0-9a-fA-F]{6}$/

const FORMATS: Array<{ value: Format; label: string }> = [
  { value: 'css', label: 'CSS variables' },
  { value: 'tailwind', label: 'Tailwind' },
  { value: 'figma', label: 'Figma variables' },
]

export function PaletteDemo({ seeds }: { seeds: Swatch[] }) {
  const [seed, setSeed] = useState(seeds.find(s => s.name.startsWith('blue'))?.hex ?? '#1163D8')
  const [name, setName] = useState('accent')
  const [anchor, setAnchor] = useState<'even' | 'exact'>('even')
  const [ramp, setRamp] = useState<PaletteResult | null>(null)
  const [error, setError] = useState('')
  const [format, setFormat] = useState<Format>('css')
  const [copied, setCopied] = useState('')
  const nameId = useId()
  const label = name.trim().replace(/[^A-Za-z0-9_-]/g, '-') || 'accent'

  useEffect(() => {
    if (!HEX.test(seed)) return
    const ctrl = new AbortController()
    const t = setTimeout(() => {
      fetch('/api/palette', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ colors: { [label]: seed }, ...(anchor === 'exact' ? { anchor: true } : {}), c: getVisitId() }), signal: ctrl.signal })
        .then(r => r.json())
        .then(d => {
          if (d.error) setError(d.error)
          else { setError(''); setRamp(d.palettes[label]); trackToolPage('palette', { seed, name: label, anchor: anchor === 'exact' }) }
        })
        .catch(() => {})
    }, 150)
    return () => { clearTimeout(t); ctrl.abort() }
  }, [seed, label, anchor])

  const nearest = ramp?.seed_stop ?? null

  async function copy(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(''), 1500)
    } catch {}
  }
  function exportRamp() {
    if (!ramp) return
    if (format === 'css') copy('ramp', toCss(label, ramp))
    else if (format === 'tailwind') copy('ramp', toTailwind(label, ramp))
    else downloadJson(FIGMA_PALETTE_FILE, toFigmaPalette([label], { [label]: ramp }))
  }

  return (
    <DemoLayout
      controls={
        <>
          <ColorField label="Seed color" hint="A brand or accent color. Any hue works." value={seed} onChange={setSeed} swatches={seeds} />
          <ControlGroup label="Name" hint="What the ramp is called in your tokens." htmlFor={nameId}>
            <input id={nameId} type="text" value={name} onChange={e => setName(e.target.value)} spellCheck={false} maxLength={40}
              className={`w-full h-10 px-3 rounded-radius-md border border-border-strong bg-surface-raised font-mono text-code text-on-surface ${focusRing}`} />
          </ControlGroup>
          <ControlGroup label="The seed" hint={anchor === 'exact' ? 'The seed becomes its nearest stop exactly, and the stops around it ease to fit. For a brand color that must appear as it is.' : 'The seed sets the hue and how colorful the ramp is; the stops fall on the even curve. Usually the better ramp.'}>
            <Segmented full label="The seed" value={anchor} onChange={setAnchor} options={[{ value: 'even', label: 'Even ramp' }, { value: 'exact', label: 'Keep it exactly' }]} />
          </ControlGroup>
          <ControlGroup label="Export as">
            <div role="group" aria-label="Export format" className="inline-flex flex-wrap p-1 rounded-radius-lg bg-surface-hover">
              {FORMATS.map(f => (
                <button key={f.value} type="button" aria-pressed={format === f.value} onClick={() => setFormat(f.value)}
                  className={`h-control-height-sm px-3 rounded-radius-md text-label text-on-surface-muted hover:text-on-surface aria-pressed:bg-surface-raised aria-pressed:text-on-surface aria-pressed:shadow-control ${focusRing}`}>{f.label}</button>
              ))}
            </div>
          </ControlGroup>
        </>
      }
      output={
        <div className="grid gap-4">
          <div className="rounded-radius-xl bg-surface-raised shadow-featured p-4 md:p-5">
            {error && <p role="alert" className="text-body-sm text-on-surface m-0 mb-3">{error}</p>}
            <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-[repeat(19,minmax(0,1fr))] gap-1.5">
              {STOPS.map(s => {
                const stop = ramp?.stops[s]
                const light = stop ? stop.contrast_white > stop.contrast_black : false
                return (
                  <button key={s} type="button" disabled={!stop} onClick={() => stop && copy(s, stop.hex)}
                    title={stop ? `${label}-${s}: ${stop.hex}, ${stop.contrast_white} : 1 on white, ${stop.contrast_black} : 1 on black` : undefined}
                    className={`relative flex flex-col justify-end h-20 lg:h-28 rounded-radius-md p-1.5 lg:p-1 text-left overflow-hidden ${focusRing} ${nearest === s ? 'ring-2 ring-offset-2 ring-offset-surface-raised ring-on-surface' : ''}`}
                    style={{ background: stop?.hex ?? 'var(--color-surface-hover)', color: light ? '#FFFFFF' : '#000000' }}>
                    <span className="text-caption font-medium tabular-nums">{s}</span>
                    <span className="text-caption tabular-nums opacity-80">{copied === s ? 'Copied' : stop ? (light ? stop.contrast_white : stop.contrast_black).toFixed(1) : ''}</span>
                  </button>
                )
              })}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
              <p className="text-caption text-on-surface-muted m-0">
                Each stop shows its contrast with white or black, whichever is higher. {ramp?.anchored ? 'The outlined stop is your seed, exactly.' : 'The outlined stop is the one nearest your seed.'} Click a stop to copy its hex.
              </p>
              <button type="button" onClick={exportRamp} disabled={!ramp}
                className={`inline-flex items-center h-control-height-sm px-3 rounded-radius-md text-label ${focusRing} ${copied === 'ramp' ? 'bg-success text-on-success' : 'bg-primary text-on-primary hover:bg-primary-hover'}`}>
                {copied === 'ramp' ? 'Copied' : format === 'figma' ? 'Download for Figma' : `Copy as ${FORMATS.find(f => f.value === format)!.label}`}
              </button>
            </div>
          </div>
          {format === 'figma' && (
            <p className="text-caption text-on-surface-muted m-0">In Figma’s Variables view (Professional plan and up), create a collection named Primitives and import the file. The ramp becomes a group of color variables, ready for roles to link to.</p>
          )}
          <p className="text-caption text-on-surface-muted m-0">Stops are placed by contrast against white on one eased curve, so the same stop number means the same contrast in every hue: text on 600 reads the same in blue as in green.</p>
        </div>
      }
    />
  )
}
