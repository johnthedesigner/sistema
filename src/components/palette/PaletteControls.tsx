'use client'

/**
 * The prepared palette library: every family from one algorithm, with export per
 * family or all at once. Swatches copy their hex.
 */
import { useState } from 'react'
import { STOPS, toCss, toTailwind, toFigmaPalette, FIGMA_PALETTE_FILE, downloadJson, type Format, type PaletteResult } from '@/lib/palette-format'

export type { Format }

const GRAY_NAMES = ['slate', 'gray', 'zinc', 'neutral', 'stone']
const CHROMATIC_NAMES = ['red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose']
const FORMATS: Array<{ value: Format; label: string }> = [
  { value: 'tailwind', label: 'Tailwind' },
  { value: 'css', label: 'CSS variables' },
  { value: 'figma', label: 'Figma variables' },
]
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'
const ROW = 'grid grid-cols-[88px_repeat(19,minmax(2.25rem,1fr))] gap-1 items-center'

export function PaletteControls({ library }: { library: Record<string, PaletteResult> }) {
  const [format, setFormat] = useState<Format>('tailwind')
  const [copied, setCopied] = useState<string | null>(null)

  function copy(key: string, text: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(null), 1500)
    }, () => {})
  }
  function exportOne(name: string) {
    if (format === 'css') copy(name, toCss(name, library[name]))
    else if (format === 'tailwind') copy(name, toTailwind(name, library[name]))
    else downloadJson(FIGMA_PALETTE_FILE, toFigmaPalette([name], { [name]: library[name] }))
  }
  const groups = [GRAY_NAMES, CHROMATIC_NAMES].map(g => g.filter(n => library[n]))
  const all = groups.flat()
  function exportAll() {
    if (format === 'css') copy('__all__', all.map(n => toCss(n, library[n])).join('\n\n'))
    else if (format === 'tailwind') copy('__all__', `// tailwind.config.js — extend.colors\ncolors: {\n${all.map(n => toTailwind(n, library[n])).join('\n')}\n}`)
    else downloadJson(FIGMA_PALETTE_FILE, toFigmaPalette(all, library))
  }

  return (
    <div className="rounded-radius-xl bg-surface-raised p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div role="group" aria-label="Export format" className="inline-flex flex-wrap p-1 rounded-radius-lg bg-surface-hover">
          {FORMATS.map(f => (
            <button key={f.value} type="button" aria-pressed={format === f.value} onClick={() => setFormat(f.value)}
              className={`h-control-height-sm px-3 rounded-radius-md text-label text-on-surface-muted hover:text-on-surface aria-pressed:bg-surface-raised aria-pressed:text-on-surface aria-pressed:shadow-control ${focusRing}`}>{f.label}</button>
          ))}
        </div>
        <button type="button" onClick={exportAll}
          className={`inline-flex items-center h-control-height-sm px-3 rounded-radius-md text-label ${focusRing} ${copied === '__all__' ? 'bg-success text-on-success' : 'border border-border-strong text-on-surface hover:bg-surface-hover'}`}>
          {copied === '__all__' ? 'Copied' : format === 'figma' ? 'Download all for Figma' : 'Copy all'}
        </button>
      </div>
      {format === 'figma' && (
        <p className="text-caption text-on-surface-muted m-0 mb-4">In Figma’s Variables view (Professional plan and up), create a collection named Primitives and import the file. Each ramp becomes a group of color variables.</p>
      )}

      <div className="overflow-x-auto -mx-1 px-1 pb-1">
        <div className="min-w-[860px] grid gap-1.5">
          <div className={ROW} aria-hidden="true">
            <span />
            {STOPS.map(s => <span key={s} className="text-caption text-on-surface-muted text-center tabular-nums">{s}</span>)}
          </div>
          {groups.map((names, gi) => (
            <div key={gi} className={`grid gap-1.5 ${gi > 0 ? 'pt-3 mt-1.5 border-t border-border' : ''}`}>
              {names.map(name => (
                <div key={name} className={ROW}>
                  <span className="flex flex-col items-start pr-2">
                    <span className="text-label text-on-surface capitalize">{name}</span>
                    <button type="button" onClick={() => exportOne(name)}
                      className={`text-caption text-link hover:underline rounded-radius-sm ${focusRing}`}>
                      {copied === name ? 'Copied' : format === 'figma' ? 'Download' : 'Copy'}
                    </button>
                  </span>
                  {STOPS.map(s => {
                    const stop = library[name].stops[s]
                    const key = `${name}-${s}`
                    return (
                      <button key={s} type="button" onClick={() => copy(key, stop.hex)}
                        aria-label={`${name} ${s}, ${stop.hex}`}
                        title={`${name}-${s}: ${stop.hex}, ${stop.contrast_white} : 1 on white, ${stop.contrast_black} : 1 on black`}
                        className={`h-10 rounded-radius-sm ${focusRing}`} style={{ background: stop.hex }}>
                        {copied === key && <span className="text-caption" style={{ color: stop.contrast_white > stop.contrast_black ? '#FFFFFF' : '#000000' }}>✓</span>}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
