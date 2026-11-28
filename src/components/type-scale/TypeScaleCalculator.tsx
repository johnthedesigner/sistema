'use client'

/**
 * The type scale tool's demonstration (D46). The same calculation and defaults as
 * /api/type-scale (src/lib/type-scale.ts), so the page and the API agree.
 */
import { useEffect, useId, useMemo, useState } from 'react'
import { trackToolPage } from '@/lib/analytics/browser'
import { computeTypeScale, DEFAULTS, LIMITS, NAMING, RATIOS, type Naming } from '@/lib/type-scale'
import { ControlGroup, DemoLayout } from '@/components/tools/ToolControls'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'

const RATIO_INFO: Record<string, { label: string; when: string }> = {
  'minor-second': { label: 'Minor second', when: 'Very small steps, for dense data screens where sizes barely change.' },
  'major-second': { label: 'Major second', when: 'Small steps, for dense apps and dashboards.' },
  'minor-third': { label: 'Minor third', when: 'Moderate steps, a common choice for product interfaces.' },
  'major-third': { label: 'Major third', when: 'Clear steps between levels. Sistema’s default for most products.' },
  'perfect-fourth': { label: 'Perfect fourth', when: 'Strong steps, for content and marketing pages.' },
  'augmented-fourth': { label: 'Augmented fourth', when: 'Dramatic steps, for editorial pages with few levels.' },
  'perfect-fifth': { label: 'Perfect fifth', when: 'Very large steps: headings grow quickly.' },
  'golden-ratio': { label: 'Golden ratio', when: 'The largest steps. Few levels fit before headings get very large.' },
}

const BASES: Array<[number, string]> = [[14, 'dense apps'], [16, 'the usual body size'], [18, 'reading-first sites']]

const NAMING_INFO: Record<Naming, { label: string; when: string }> = {
  numeric: { label: '1, 2, 3', when: 'Numbered steps. Neutral, and new steps fit at either end.' },
  tailwind: { label: 'xs, sm, base', when: 'Tailwind’s names, which many component libraries follow.' },
  steps: { label: '−2 to 6', when: 'Offsets from the base. Shows the math; harder to read in code.' },
}

/** A row of options with the chosen one's reason underneath, like the standard picker. */
function Options<T extends string | number>({ label, value, onChange, options, columns = 2 }: { label: string; value: T; onChange: (v: T) => void; options: Array<{ value: T; label: string; when: string }>; columns?: number }) {
  const id = useId()
  return (
    <div>
      <p id={`${id}-l`} className="text-label text-on-surface m-0 mb-2">{label}</p>
      <div role="radiogroup" aria-labelledby={`${id}-l`} aria-describedby={`${id}-d`} className={`grid gap-1.5 ${columns === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {options.map(o => {
          const on = o.value === value
          return (
            <button key={String(o.value)} type="button" role="radio" aria-checked={on} onClick={() => onChange(o.value)}
              className={`text-left rounded-radius-md px-3 py-2 text-label transition-colors motion-reduce:transition-none ${focusRing} ${on ? 'bg-primary-container text-on-primary-container ring-1 ring-primary' : 'text-on-surface ring-1 ring-border hover:bg-surface-hover'}`}>
              {o.label}
            </button>
          )
        })}
      </div>
      <p id={`${id}-d`} className="text-caption text-on-surface-muted m-0 mt-2">{options.find(o => o.value === value)?.when}</p>
    </div>
  )
}

export function TypeScaleCalculator() {
  const [base, setBase] = useState(DEFAULTS.base)
  const [ratioName, setRatioName] = useState<string>(DEFAULTS.ratio)
  const [names, setNames] = useState<Naming>(DEFAULTS.names)
  const [tab, setTab] = useState<'css' | 'dtcg'>('css')
  const [copied, setCopied] = useState(false)
  const baseId = useId()

  const scale = useMemo(() => {
    const r = computeTypeScale({ base, ratio: ratioName, names })
    return r.ok ? r.scale : null
  }, [base, ratioName, names])
  const steps = scale?.steps ?? []

  useEffect(() => {
    trackToolPage('type_scale', { base, ratio: ratioName, names })
  }, [base, ratioName, names])

  const css = `:root {\n${steps.map(s => `  --text-${s.name}: ${s.rem}rem; /* ${s.px}px */\n  --text-${s.name}--line-height: ${s.line_height};`).join('\n')}\n}`
  const dtcg = JSON.stringify({ type: Object.fromEntries(steps.map(s => [s.name, { size: { $type: 'dimension', $value: `${s.px}px` }, 'line-height': { $type: 'number', $value: s.line_height } }])) }, null, 2)

  async function copy() {
    try {
      await navigator.clipboard.writeText(tab === 'css' ? css : dtcg)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <DemoLayout
      controls={
        <>
          <ControlGroup label="Base size" hint="The size of body text, in pixels." htmlFor={baseId}>
            <div className="flex flex-wrap items-center gap-1.5">
              {BASES.map(([px, why]) => (
                <button key={px} type="button" aria-pressed={base === px} title={why} onClick={() => setBase(px)}
                  className={`h-control-height-sm px-3 rounded-radius-md text-label ${focusRing} ${base === px ? 'bg-primary-container text-on-primary-container ring-1 ring-primary' : 'text-on-surface ring-1 ring-border hover:bg-surface-hover'}`}>{px}</button>
              ))}
              <input id={baseId} type="number" min={LIMITS.base[0]} max={LIMITS.base[1]} value={base} aria-label="Base size in pixels"
                onChange={e => setBase(Math.max(LIMITS.base[0], Math.min(LIMITS.base[1], parseInt(e.target.value) || DEFAULTS.base)))}
                className={`w-20 h-control-height-sm px-3 rounded-radius-md border border-border-strong bg-surface-raised font-mono text-code text-on-surface ${focusRing}`} />
            </div>
            <p className="text-caption text-on-surface-muted m-0 mt-2">{BASES.find(([px]) => px === base)?.[1] ? `${base}px: ${BASES.find(([px]) => px === base)![1]}.` : `${base}px, set by hand.`}</p>
          </ControlGroup>
          <Options label="Ratio between steps" value={ratioName} onChange={setRatioName}
            options={Object.entries(RATIOS).map(([k, v]) => ({ value: k, label: `${RATIO_INFO[k]?.label ?? k} · ${v}`, when: RATIO_INFO[k]?.when ?? '' }))} />
          <Options label="Step names" value={names} onChange={setNames} columns={3}
            options={NAMING.map(n => ({ value: n, label: NAMING_INFO[n].label, when: `${NAMING_INFO[n].when} Follow your component library if it has a convention.` }))} />
        </>
      }
      output={
        <div className="grid gap-4">
          <div className="rounded-radius-xl bg-surface-raised shadow-featured divide-y divide-border overflow-hidden">
            {[...steps].reverse().map(s => (
              <div key={s.step} className="grid gap-x-6 gap-y-1 px-5 md:px-6 py-4 md:grid-cols-[132px_minmax(0,1fr)] items-baseline">
                <span className="text-caption text-on-surface-muted tabular-nums">
                  <span className="font-mono text-on-surface">{s.name}</span> · {s.px}px · {s.line_height}
                </span>
                <span className="min-w-0">
                  <span className="block text-on-surface truncate" style={{ fontSize: `${s.px}px`, lineHeight: s.line_height }}>Firm foundations</span>
                  {s.notes && <span className="block text-caption text-on-surface-muted mt-1">{s.notes.join(' ')}</span>}
                </span>
              </div>
            ))}
          </div>
          <p className="text-caption text-on-surface-muted m-0">Line heights are starting points from the typography guide, with body text in the body range. The type scale play sets each role’s final value, with weights, letter spacing, and the product’s roles.</p>

          <div className="rounded-radius-xl bg-surface-raised p-4 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div role="group" aria-label="Output format" className="inline-flex p-1 rounded-radius-lg bg-surface-hover">
                {(['css', 'dtcg'] as const).map(t => (
                  <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}
                    className={`h-control-height-sm px-3 rounded-radius-md text-label text-on-surface-muted hover:text-on-surface aria-pressed:bg-surface-raised aria-pressed:text-on-surface aria-pressed:shadow-control ${focusRing}`}>
                    {t === 'css' ? 'CSS variables' : 'DTCG JSON'}
                  </button>
                ))}
              </div>
              <button type="button" onClick={copy}
                className={`inline-flex items-center gap-2 h-control-height-sm px-3 rounded-radius-md text-label ${focusRing} ${copied ? 'bg-success text-on-success' : 'border border-border-strong text-on-surface hover:bg-surface-hover'}`}>
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="font-mono text-code text-on-surface bg-surface rounded-radius-lg p-4 m-0 overflow-x-auto max-h-[320px]">{tab === 'css' ? css : dtcg}</pre>
          </div>
        </div>
      }
    />
  )
}
