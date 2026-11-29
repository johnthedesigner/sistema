'use client'

/** The Figma export's demonstration (D46): send token files to /api/figma, show the collections, and download each file. Starts on Sistema's own tokens. */
import { useEffect, useState } from 'react'
import { trackToolPage } from '@/lib/analytics/browser'
import { downloadJson } from '@/lib/palette-format'
import { TokenFilesInput, type TokenFiles } from './TokenFilesInput'
import { DemoLayout } from './ToolControls'

interface Note {
  token: string
  type?: string
  note: string
}
interface Result {
  error?: string
  collections: Array<{ name: string; modes: Array<{ name: string; file: string }>; variables: number }>
  files: Record<string, Record<string, unknown>>
  not_carried: Note[]
  converted: Note[]
  errors: Array<{ file: string; message: string }>
  summary: { variables: number; aliases: number; not_carried: number; converted: number }
}

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'

export function FigmaExporter({ example }: { example: TokenFiles }) {
  const [files, setFiles] = useState<TokenFiles>(example)
  const [result, setResult] = useState<Result | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (Object.keys(files).length === 0) {
      setResult(null)
      return
    }
    const ctrl = new AbortController()
    setBusy(true)
    fetch('/api/figma', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ files }), signal: ctrl.signal })
      .then(r => r.json())
      .then((r: Result) => {
        setResult(r)
        setBusy(false)
        if (!r.error) trackToolPage('figma', { files: Object.keys(files).length, ...r.summary })
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [files])

  const ok = result && !result.error
  const sample = ok ? linkedSample(result.files) : null
  return (
    <DemoLayout
      controls={
        <TokenFilesInput files={files} onChange={setFiles} example={example} exampleLabel="Use Sistema's tokens"
          hint="Every file in tokens/src/. A file named for a mode, such as color.dark.json, holds that mode's overrides. Only the export itself leaves your browser." />
      }
      output={
        <div className="grid gap-4 grid-cols-[minmax(0,1fr)]">
          <div className="rounded-radius-xl bg-surface-raised shadow-featured p-5 md:p-6">
            <p role="status" aria-live="polite" className="m-0">
              {busy ? <span className="text-body text-on-surface-muted">Exporting…</span>
                : ok ? (
                  <>
                    <span className="block text-heading-lg font-heading text-on-surface">{result.summary.variables} variables in {result.collections.length} {result.collections.length === 1 ? 'collection' : 'collections'}</span>
                    <span className="block text-body text-on-surface-muted mt-1">
                      {result.summary.aliases} link to another variable. {result.summary.not_carried ? `${result.summary.not_carried} ${result.summary.not_carried === 1 ? 'token isn’t' : 'tokens aren’t'} carried, listed below.` : 'Everything is carried.'}
                    </span>
                  </>
                )
                : !result ? <span className="text-body text-on-surface-muted">Add token files to export them.</span> : null}
            </p>
            {result?.error && <p role="alert" className="text-body text-on-surface m-0"><span className="font-medium">Couldn&apos;t export these files.</span> {result.error}</p>}
            {ok && result.errors.length > 0 && (
              <ul className="m-0 mt-3 pl-5 text-body-sm text-on-surface">{result.errors.map(e => <li key={e.file + e.message}>{e.file} {e.message}</li>)}</ul>
            )}
            {ok && (
              <ol className="list-none m-0 mt-5 p-0 divide-y divide-border">
                {result.collections.map((c, i) => (
                  <li key={c.name} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-heading-sm font-heading text-on-surface">{i + 1}. {c.name}</span>
                      <span className="text-body-sm text-on-surface-muted tabular-nums">{c.variables} variables · {c.modes.length === 1 ? '1 mode' : `${c.modes.length} modes`}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {c.modes.map(m => (
                        <button key={m.file} type="button" onClick={() => downloadJson(m.file.split('/').pop()!, result.files[m.file])}
                          className={`inline-flex items-center h-control-height-sm px-3 rounded-radius-md text-label border border-border-strong text-on-surface hover:bg-surface-hover ${focusRing}`}>
                          Download {m.file.split('/').pop()}
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {ok && (
            <div className="rounded-radius-xl bg-surface-raised p-5 md:p-6">
              <p className="text-label text-on-surface m-0 mb-3">Importing in Figma</p>
              <ol className="list-decimal m-0 pl-5 text-body-sm text-on-surface space-y-2">
                {result.collections.map((c, i) => {
                  const files = c.modes.map(m => m.file.split('/').pop()!)
                  return (
                    <li key={c.name}>
                      {i === 0 ? 'In Figma’s Variables view, create' : 'Create'} a collection named <span className="font-medium">{c.name}</span>.{' '}
                      {files.length === 1
                        ? <>Import <FileName name={files[0]} /> into it.</>
                        : <>Import <Joined names={files} /> at once, selecting <FileName name={files[0]} /> first. Each file becomes a mode, and the first is the default.</>}
                      {c.name === 'Primitives' && ' Roles find their primitives by this name, so spell it exactly.'}
                    </li>
                  )
                })}
                <li>Check: select a role. Its value should be a link to a primitive, not a plain color.</li>
              </ol>
            </div>
          )}

          {sample && (
            <div className="rounded-radius-xl bg-surface-raised p-5 md:p-6">
              <p className="text-label text-on-surface m-0 mb-1">How a role arrives</p>
              <p className="text-body-sm text-on-surface-muted m-0 mb-3"><code className="font-mono text-code">{sample.name}</code> carries its value, and the primitive it links to in Figma.</p>
              <pre className="font-mono text-code bg-surface rounded-radius-lg p-4 m-0 overflow-x-auto text-on-surface">{JSON.stringify(sample.token, null, 2)}</pre>
            </div>
          )}

          {ok && result.not_carried.length > 0 && (
            <div className="rounded-radius-xl bg-surface-raised p-5 md:p-6">
              <p className="text-label text-on-surface m-0 mb-2">Not carried</p>
              <NoteList notes={result.not_carried} />
            </div>
          )}
          {ok && result.converted.length > 0 && (
            <div className="rounded-radius-xl bg-surface-raised p-5 md:p-6">
              <p className="text-label text-on-surface m-0 mb-2">Converted to fit Figma</p>
              <NoteList notes={result.converted} />
            </div>
          )}
        </div>
      }
    />
  )
}

function FileName({ name }: { name: string }) {
  return <code className="font-mono text-code">{name}</code>
}

/** "a and b", or "a, b, and c". */
function Joined({ names }: { names: string[] }) {
  return (
    <>
      {names.map((n, i) => (
        <span key={n}>
          {i > 0 && (names.length === 2 ? ' and ' : i === names.length - 1 ? ', and ' : ', ')}
          <FileName name={n} />
        </span>
      ))}
    </>
  )
}

/** One line per token: a typography role gets several notes, joined. */
function NoteList({ notes }: { notes: Note[] }) {
  const byToken = new Map<string, string[]>()
  for (const n of notes) {
    const name = n.token.replace(/\.font-family$/, '')
    byToken.set(name, [...(byToken.get(name) ?? []), n.note])
  }
  const grouped = [...byToken].map(([token, list]) => ({ token, note: list.join('; ') }))
  const shown = grouped.slice(0, 24)
  return (
    <ul className="list-none m-0 p-0 grid gap-1.5">
      {shown.map((n, i) => (
        <li key={i} className="text-body-sm text-on-surface-muted break-words">
          <code className="font-mono text-code text-on-surface">{n.token}</code> {n.note}
        </li>
      ))}
      {grouped.length > shown.length && <li className="text-body-sm text-on-surface-muted">and {grouped.length - shown.length} more</li>}
    </ul>
  )
}

/** The first token in a Roles file that links across collections, with its dotted name. */
function linkedSample(files: Record<string, Record<string, unknown>>): { name: string; token: unknown } | null {
  const file = Object.entries(files).find(([name]) => name.startsWith('Roles/'))?.[1]
  if (!file) return null
  const walk = (node: unknown, path: string[]): { name: string; token: unknown } | null => {
    if (!node || typeof node !== 'object') return null
    const n = node as Record<string, unknown>
    if ('$value' in n) return n.$extensions ? { name: path.join('/'), token: n } : null
    for (const [k, v] of Object.entries(n)) {
      const found = walk(v, [...path, k])
      if (found) return found
    }
    return null
  }
  return walk(file, [])
}
