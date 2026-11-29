'use client'

/** The token validator's demonstration (D46): send token files to /api/validate and show each check. Starts on Sistema's own tokens. */
import { useEffect, useState } from 'react'
import { trackToolPage } from '@/lib/analytics/browser'
import { standardName } from '@/lib/tools/levels'
import { TokenFilesInput, type TokenFiles } from './TokenFilesInput'
import { DemoLayout, StandardPicker } from './ToolControls'

interface Check {
  rule: string
  severity: 'blocking' | 'advisory'
  pass: boolean
  message: string
  items?: string[]
  skipped?: boolean
  looked_at?: string[]
}
interface Result {
  error?: string
  details?: string[]
  standard: string
  level: string
  themes: string[]
  tokens: number
  shape: { colors: string; notes: string[] }
  summary: { blocking_failures: number; advisory_failures: number; passed: number; not_checked: number }
  checks: Check[]
}

export function TokenValidator({ example, standards }: { example: TokenFiles; standards: string[] }) {
  const [files, setFiles] = useState<TokenFiles>(example)
  const [standard, setStandard] = useState('wcag-2.2 AA')
  const [result, setResult] = useState<Result | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (Object.keys(files).length === 0) {
      setResult(null)
      return
    }
    const ctrl = new AbortController()
    setBusy(true)
    fetch('/api/validate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ files, standard }), signal: ctrl.signal })
      .then(r => r.json())
      .then((r: Result) => {
        setResult(r)
        setBusy(false)
        if (!r.error) trackToolPage('validate', { files: Object.keys(files).length, standard, ...r.summary })
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [files, standard])

  const failing = result?.checks?.filter(c => !c.pass) ?? []
  const passing = result?.checks?.filter(c => c.pass && !c.skipped) ?? []
  const skipped = result?.checks?.filter(c => c.skipped) ?? []
  return (
    <DemoLayout
      controls={
        <>
          <TokenFilesInput files={files} onChange={setFiles} example={example} exampleLabel="Use Sistema's tokens"
            hint="Every file in tokens/src/. A file named for a mode, such as color.dark.json, holds that mode's overrides. Only the check itself leaves your browser." />
          <StandardPicker value={standard} onChange={setStandard} options={standards} />
        </>
      }
      output={
        <div className="grid gap-4 grid-cols-[minmax(0,1fr)]">
          <div className="rounded-radius-xl bg-surface-raised shadow-featured p-5 md:p-6">
            <p role="status" aria-live="polite" className="m-0">
              {busy ? <span className="text-body text-on-surface-muted">Checking…</span>
                : result && !result.error ? <Headline r={result} />
                : !result ? <span className="text-body text-on-surface-muted">Add token files to check them.</span> : null}
            </p>
            {result?.error && (
              <div role="alert" className="text-body text-on-surface">
                <span className="font-medium">Couldn&apos;t check these files.</span> {result.error}
                {result.details && <ul className="m-0 mt-2 pl-5 text-body-sm">{result.details.map(d => <li key={d}>{d}</li>)}</ul>}
              </div>
            )}
            {result && !result.error && result.shape.notes.length > 0 && (
              <ul className="m-0 mt-4 pl-5 space-y-1 text-body-sm text-on-surface">
                {result.shape.notes.map(n => <li key={n}>{n}</li>)}
              </ul>
            )}
            {result && !result.error && failing.length > 0 && (
              <ul className="list-none m-0 mt-5 p-0 divide-y divide-border">
                {failing.map((c, i) => <li key={i} className="py-4"><CheckRow c={c} /></li>)}
              </ul>
            )}
          </div>
          {skipped.length > 0 && (
            <div className="rounded-radius-xl bg-surface-raised p-5 md:p-6">
              <p className="text-label text-on-surface m-0 mb-2">{skipped.length} not checked</p>
              <ul className="list-none m-0 p-0 grid gap-1">
                {skipped.map((c, i) => <li key={i}><CheckRow c={c} quiet /></li>)}
              </ul>
            </div>
          )}
          {passing.length > 0 && (
            <div className="rounded-radius-xl bg-surface-raised p-5 md:p-6">
              <p className="text-label text-on-surface m-0 mb-2">{passing.length} checks pass</p>
              <ul className="list-none m-0 p-0 grid gap-1">
                {passing.map((c, i) => <li key={i}><CheckRow c={c} quiet /></li>)}
              </ul>
            </div>
          )}
        </div>
      }
    />
  )
}

function Headline({ r }: { r: Result }) {
  const s = r.summary
  const themes = r.themes.length === 1 ? 'one theme' : `${r.themes.length} themes`
  const bad = [s.blocking_failures && `${s.blocking_failures} blocking`, s.advisory_failures && `${s.advisory_failures} advisory`].filter(Boolean).join(', ')
  return (
    <>
      <span className="block text-heading-lg font-heading text-on-surface">{bad ? `${bad} to look at` : 'Everything passes'}</span>
      <span className="block text-body text-on-surface-muted mt-1">{r.tokens} tokens in {themes}, checked against {standardName(`${r.standard} ${r.level}`)}.</span>
    </>
  )
}

function CheckRow({ c, quiet }: { c: Check; quiet?: boolean }) {
  const dot = c.skipped ? 'bg-on-surface-faint' : c.pass ? 'bg-success' : c.severity === 'blocking' ? 'bg-error' : 'bg-warning'
  const label = c.skipped ? 'Skipped' : c.pass ? 'Pass' : c.severity === 'blocking' ? 'Blocking' : 'Advisory'
  return (
    <div className={quiet ? 'py-0.5' : ''}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-1.5 text-label text-on-surface"><span aria-hidden="true" className={`inline-block w-2 h-2 rounded-radius-full ${dot}`} />{label}</span>
        <span className={quiet ? 'text-body-sm text-on-surface-muted' : 'text-body text-on-surface'}>{c.message}</span>
        <code className="font-mono text-caption text-on-surface-faint">{c.rule}</code>
      </div>
      {c.looked_at && c.looked_at.length > 0 && (
        <p className="text-caption text-on-surface-faint m-0 mt-0.5 pl-5 break-words">Looked at {c.looked_at.length > 6 ? `${c.looked_at.slice(0, 6).join(', ')}, and ${c.looked_at.length - 6} more` : c.looked_at.join(', ')}.</p>
      )}
      {c.items && c.items.length > 0 && (
        <ul className="m-0 mt-2 pl-5 text-body-sm text-on-surface-muted space-y-1 break-words">
          {c.items.slice(0, 40).map(item => <li key={item}>{item}</li>)}
          {c.items.length > 40 && <li>and {c.items.length - 40} more</li>}
        </ul>
      )}
    </div>
  )
}
