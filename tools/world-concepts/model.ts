/**
 * The Start slice from Sistema's own run, read straight from content and sistema.json.
 * (V8.5 concept comparison. Deliberately independent of src/lib/journey.)
 */
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

export const ROOT = process.cwd()
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8')

export type ArtType = 'record' | 'doc' | 'review' | 'ramps' | 'roles' | 'theme' | 'scale' | 'shape' | 'spacing' | 'build' | 'figma'
export const TOKEN_TYPES: ArtType[] = ['ramps', 'roles', 'theme', 'scale', 'shape', 'spacing']

export interface Art { id: string; label: string; type: ArtType; play: string; sections?: number }
export interface Play {
  kind: 'play'; id: string; title: string; short: string; optional: boolean; playKind: string; milestone: string
  arts: Art[]; requires: string[]; tools: string[]; evidence: string
  status: 'complete' | 'later' | 'pending'; check?: 'pass' | 'warn'; gate?: string
}
export interface Gate { kind: 'gate'; id: string; title: string; prompt: string; approved: boolean }
export type Item = Play | Gate
export interface Edge { from: string; to: string }
export interface Model { items: Item[]; plays: Play[]; gates: Gate[]; arts: Art[]; edges: Edge[]; next?: string; changeNote?: string }

const SHORT: Record<string, string> = {
  'project.assess': 'Project assessed', 'visual-language.direction': 'Visual direction', 'visual-language.design-md': 'DESIGN.md',
  'content.voice-and-tone': 'Voice and tone', 'color.scheme': 'Color', 'typography.scale': 'Type scale', 'shape.tokens': 'Shape',
  'spacing.tokens': 'Spacing', 'tokens.pipeline': 'Token build', 'tokens.figma-setup': 'Figma',
}

function typeOf(p: string): ArtType {
  const base = path.basename(p)
  if (['sistema.json', 'DECISIONS.md', 'AGENTS.md'].includes(base)) return 'record'
  if (base.endsWith('.html')) return 'review'
  if (base === 'palette.json') return 'ramps'
  if (base === 'color.dark.json') return 'theme'
  if (base === 'color.json') return 'roles'
  if (base === 'typography.json') return 'scale'
  if (base === 'shape.json') return 'shape'
  if (base === 'spacing.json') return 'spacing'
  if (base.endsWith('.mjs')) return 'build'
  return 'doc'
}

function artsFor(play: string, produces: string[]): Art[] {
  const out: Art[] = []
  let sections = 0
  for (const raw of produces) {
    const p = raw.replace(/\?$/, '')
    if (p === 'project:figma-file') { out.push({ id: 'figma-file', label: 'Figma variables', type: 'figma', play }); continue }
    if (p.startsWith('project:')) continue
    if (p.startsWith('design-md#')) { sections++; continue }
    const type = typeOf(p)
    out.push({ id: p, label: type === 'build' ? 'compiled CSS' : path.basename(p), type, play })
  }
  if (sections) out.unshift({ id: `DESIGN.md@${play}`, label: sections > 1 ? 'DESIGN.md' : 'DESIGN.md overview', type: 'doc', play, sections })
  return out
}

const human = (id: string) => id.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase())

export function loadModel(): Model {
  const wf = matter(read('content/workflows/start.md')).data as { sequence: Array<string | { gate: string; prompt: string }>; continue_with?: string }
  const state = JSON.parse(read('sistema.json'))
  const steps = state.steps ?? {}
  const routing: Record<string, string> = state.routing ?? {}
  const gatesState = state.gates ?? {}
  const lastGateDate = Object.values(gatesState).map((g: any) => g.date as string).sort().pop() ?? '9999'

  const items: Item[] = []
  for (const s of wf.sequence) {
    if (typeof s !== 'string') {
      items.push({ kind: 'gate', id: s.gate, title: human(s.gate), prompt: s.prompt, approved: !!gatesState[s.gate] })
      continue
    }
    const optional = s.endsWith('?')
    const id = s.replace(/\?$/, '')
    const [topic, name] = id.split('.')
    const fm = matter(read(`content/plays/${topic}/${name}.md`)).data as any
    const step = steps[id] ?? (routing[id] ? steps[routing[id]] : undefined)
    // An optional play first done after the last approval was added later (through Maintain), not in the Start run.
    // Required plays rerun later keep their place in the run.
    const status: Play['status'] = step?.status !== 'complete' ? 'pending' : optional && step.date > lastGateDate ? 'later' : 'complete'
    const evidence: string = step?.evidence ?? ''
    const check = /\b[1-9]\d* advisory/.test(evidence) ? 'warn' : /all passing|0 blocking/i.test(evidence) ? 'pass' : undefined
    items.push({
      kind: 'play', id, title: fm.title, short: SHORT[id] ?? fm.title, optional, playKind: fm.kind, milestone: fm.milestone,
      arts: artsFor(id, fm.produces ?? []), requires: fm.requires ?? [], tools: fm.tools ?? [], evidence, status, check,
    })
  }
  // Each play belongs to the next gate after it.
  let pendingGate: string | undefined
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i]
    if (it.kind === 'gate') pendingGate = it.id
    else it.gate = pendingGate
  }
  const plays = items.filter((i): i is Play => i.kind === 'play')
  const gates = items.filter((i): i is Gate => i.kind === 'gate')
  const arts = plays.flatMap(p => p.arts)
  const color = plays.find(p => p.id === 'color.scheme')
  const changeNote = color?.evidence.match(/border-strong moved [^;.]+/)?.[0]
  return { items, plays, gates, arts, edges: edgesFor(plays, arts), next: wf.continue_with, changeNote }
}

/** Dependencies from play contracts, plus two rules: a build reads every token source; a play's token files build on its earlier ones. */
function edgesFor(plays: Play[], arts: Art[]): Edge[] {
  const byId = new Map(arts.map(a => [a.id, a]))
  const overview = arts.find(a => a.type === 'doc' && a.sections === 1)
  const seen = new Set<string>()
  const out: Edge[] = []
  const add = (from: string | undefined, to: string | undefined) => {
    if (!from || !to || from === to || seen.has(from + '>' + to)) return
    seen.add(from + '>' + to); out.push({ from, to })
  }
  for (const p of plays) {
    const lead = p.arts[0]?.id
    for (const r of p.requires) {
      if (r.startsWith('gate:')) continue
      const src = r.startsWith('project:') ? 'sistema.json' : r.startsWith('design-md#') ? overview?.id : r
      if (src && byId.has(src) && byId.get(src)!.play !== p.id) add(src, lead)
    }
    if (p.arts.some(a => a.type === 'build')) for (const a of arts) if (TOKEN_TYPES.includes(a.type)) add(a.id, lead)
    const tok = p.arts.filter(a => TOKEN_TYPES.includes(a.type))
    for (let i = 1; i < tok.length; i++) add(tok[i - 1].id, tok[i].id)
  }
  return out
}
