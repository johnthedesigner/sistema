/**
 * Views: one state of the slice, independent of how it is drawn. The four views every
 * grammar renders: the finished Start run, mid-run, and how Upgrade and Maintain begin.
 */
import type { Model } from './model'

export type ArtState = 'produced' | 'ghost'
export type GateState = 'approved' | 'waiting' | 'pending'
export type MarkType = 'pass' | 'warn' | 'fail' | 'wait'

export interface View {
  art: Record<string, ArtState>
  gate: Record<string, GateState>
  marks: Record<string, MarkType>
  focus?: string
  changed: Set<string>
  drift: Record<string, [number, number]>
  /** Show optional plays not taken, and the next workflow, as outlines. */
  showOptional: boolean
}

/** The file a play's check result sits on: its last required file. */
export function checkArt(m: Model, playId: string): string | undefined {
  const p = m.plays.find(x => x.id === playId)
  return p?.arts.filter(a => a.type !== 'theme').pop()?.id
}

export function finished(m: Model): View {
  const v: View = { art: {}, gate: {}, marks: {}, changed: new Set(), drift: {}, showOptional: true }
  for (const p of m.plays) for (const a of p.arts) v.art[a.id] = p.status === 'complete' ? 'produced' : 'ghost'
  for (const g of m.gates) v.gate[g.id] = g.approved ? 'approved' : 'pending'
  for (const p of m.plays) if (p.check && p.status === 'complete') v.marks[checkArt(m, p.id)!] = p.check
  return v
}

/** Every foundation produced, the foundations approval waiting, color selected after its last fix. */
export function midRun(m: Model): View {
  const v = finished(m)
  const last = m.gates[m.gates.length - 1]
  v.gate[last.id] = 'waiting'
  v.focus = 'color.scheme'
  v.changed.add('tokens/src/color.json')
  return v
}

/** Illustrative: an existing system before Sistema. Files exist but drift; no records, no approvals. */
export function upgrade(m: Model): View {
  const v = finished(m)
  v.marks = {}
  for (const a of m.arts) {
    if (['record', 'doc', 'review', 'build', 'figma'].includes(a.type)) v.art[a.id] = 'ghost'
    else v.art[a.id] = 'produced'
  }
  for (const g of m.gates) v.gate[g.id] = 'pending'
  v.drift = { 'tokens/src/color.json': [0.5, -0.35], 'tokens/src/spacing.json': [-0.45, 0.4], 'tokens/src/typography.json': [0.35, 0.45] }
  v.marks = { 'tokens/src/color.json': 'fail', 'tokens/src/spacing.json': 'warn', 'tokens/src/typography.json': 'warn' }
  v.focus = 'project.assess'
  v.showOptional = false
  return v
}

/** Illustrative: the finished system later on, Figma added through Maintain, an audit flagging spacing. */
export function maintain(m: Model): View {
  const v = finished(m)
  for (const p of m.plays) if (p.status === 'later') for (const a of p.arts) v.art[a.id] = 'produced'
  v.marks['tokens/src/spacing.json'] = 'warn'
  v.focus = 'spacing.tokens'
  v.showOptional = false
  return v
}
