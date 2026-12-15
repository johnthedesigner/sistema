/**
 * The journey model (V8.1, review.md section 5): what each goal runs, writes, checks, and asks
 * the person to approve, built from the play contracts and workflows. Nothing here restates
 * content; a play added to a workflow appears in its journey with no change to this file.
 *
 * Renderer-neutral: the timeline (HTML) and the system model (SVG, D57) both read it, and
 * share its stable `key`s, so selecting a task in one can focus it in the other.
 *
 * State is optional. With a project's `sistema.json`, each task and gate carries its real
 * status, following the run loop (`renderWorkflowStarter`): the first step that isn't complete
 * or skipped is next, and a gate whose steps are done is waiting for approval.
 */
import type { Catalog } from '@/lib/content/load'
import type { Play, Workflow } from '@/lib/content/parse'
import type { Milestone, SistemaState, ToolName } from '@/lib/content/schema'

export type Goal = 'start' | 'upgrade' | 'maintain'

/** The workflow that begins each goal (D56: goal names on the site, workflow IDs unchanged). */
export const GOAL_WORKFLOW: Record<Goal, string> = {
  start: 'workflow.start',
  upgrade: 'workflow.audit',
  maintain: 'workflow.update',
}

/** Phase labels, by the milestone plays declare. */
export const MILESTONE_LABEL: Record<Milestone, string> = {
  direction: 'Direction',
  foundations: 'Foundations',
  patterns: 'Components',
  maintain: 'Ongoing',
}

export type TaskStatus = 'complete' | 'skipped' | 'in-progress' | 'next' | 'upcoming'
export type GateStatus = 'approved' | 'waiting' | 'locked' | 'withdrawn'

/** Something a play writes: a file, or a section of DESIGN.md. */
export interface Artifact {
  token: string
  path: string
  /** For DESIGN.md sections, the section slug. */
  section?: string
  optional: boolean
}

/** Something a play needs, and the step in this journey that provides it, if any. */
export interface Requirement {
  token: string
  kind: 'gate' | 'project' | 'design-md' | 'file'
  /** Key of the task or gate that provides it. Absent when it comes from outside this journey. */
  from?: string
}

/** How a play's work is checked: the tools it calls, its rules by severity, and what it must show. */
export interface Checks {
  tools: ToolName[]
  blocking: string[]
  advisory: string[]
  evidence: string
}

export interface JourneyTask {
  type: 'task'
  /** Stable within the journey: `<workflow>:<play>` or `<workflow>/<route>:<play>`. */
  key: string
  playId: string
  /** The play the project ran instead, through `sistema.json` `routing`. */
  ranAs?: string
  title: string
  description: string
  topic: Play['topic']
  kind: Play['kind']
  milestone: Milestone
  optional: boolean
  produces: Artifact[]
  requires: Requirement[]
  checks: Checks
  /** Keys of the steps this one needs. */
  dependsOn: string[]
  /** Keys of the steps that need this one. */
  unlocks: string[]
  status: TaskStatus
  /** The one-line evidence recorded in `sistema.json`, when there is state. */
  recorded?: { date?: string; evidence?: string }
}

export interface JourneyGate {
  type: 'gate'
  /** `gate:<id>`, matching the requirement token plays use. */
  key: string
  id: string
  prompt: string
  /** Keys of the tasks this approval covers: those since the previous gate. */
  covers: string[]
  dependsOn: string[]
  unlocks: string[]
  status: GateStatus
  approved?: { date: string; by: string; note?: string }
}

export type JourneyItem = JourneyTask | JourneyGate

export interface JourneyPhase {
  /** `<workflow>:<milestone>`, unique in the journey. */
  key: string
  milestone: Milestone
  title: string
  workflowId: string
  /** True for a continuation the person chooses (Patterns after Start). */
  optional: boolean
  items: JourneyItem[]
}

/** A maintain route: one short run after orienting. */
export interface JourneyRoute {
  key: string
  id: string
  title: string
  tasks: JourneyTask[]
}

/** Where the journey can go when its sequence ends. */
export interface Handoff {
  id: string
  title: string
  /** The goal it leads to, if any. */
  goal?: Goal
  /** Maintain routes that do it, when it leads to specific changes. */
  routes?: string[]
}

export interface Journey {
  goal: Goal
  workflowId: string
  title: string
  description: string
  phases: JourneyPhase[]
  /** Maintain only: the routes after `start_with`. */
  routes: JourneyRoute[]
  handoffs: Handoff[]
  /** True when built with a project's state. */
  hasState: boolean
  /** Steps recorded in `sistema.json` that this journey doesn't include. */
  otherSteps: string[]
}

// ─── building ────────────────────────────────────────────────────────────────

const short = (workflowId: string) => workflowId.replace(/^workflow\./, '')

function artifact(token: string): Artifact {
  const optional = token.endsWith('?')
  const t = token.replace(/\?$/, '')
  if (t.startsWith('design-md#')) return { token: t, path: 'DESIGN.md', section: t.slice('design-md#'.length), optional }
  return { token: t, path: t, optional }
}

function requirementKind(t: string): Requirement['kind'] {
  if (t.startsWith('gate:')) return 'gate'
  if (t.startsWith('project:')) return 'project'
  if (t.startsWith('design-md#')) return 'design-md'
  return 'file'
}

function makeTask(c: Catalog, key: string, ref: string, state: SistemaState | undefined): JourneyTask {
  const optional = ref.endsWith('?')
  const playId = ref.replace(/\?$/, '')
  const play = c.playById.get(playId)
  if (!play) throw new Error(`journey: unknown play ${playId}`)
  const ranAs = state?.routing[playId]
  const step = state?.steps[ranAs ?? playId]
  const rules = play.rules.map(id => c.ruleById.get(id)).filter(r => r !== undefined)
  return {
    type: 'task',
    key,
    playId,
    ...(ranAs ? { ranAs } : {}),
    title: play.title,
    description: play.description,
    topic: play.topic,
    kind: play.kind,
    milestone: play.milestone,
    optional,
    produces: play.produces.map(artifact),
    requires: play.requires.map(t => ({ token: t.replace(/\?$/, ''), kind: requirementKind(t) })),
    checks: {
      tools: play.tools,
      blocking: rules.filter(r => r.severity === 'blocking').map(r => r.id),
      advisory: rules.filter(r => r.severity === 'advisory').map(r => r.id),
      evidence: play.evidence,
    },
    dependsOn: [],
    unlocks: [],
    status: step?.status === 'complete' || step?.status === 'skipped' || step?.status === 'in-progress' ? step.status : 'upcoming',
    ...(step && (step.date || step.evidence) ? { recorded: { date: step.date, evidence: step.evidence } } : {}),
  }
}

function makeGate(id: string, prompt: string, covers: string[], state: SistemaState | undefined): JourneyGate {
  const g = state?.gates[id]
  return {
    type: 'gate',
    key: `gate:${id}`,
    id,
    prompt,
    covers,
    dependsOn: [...covers],
    unlocks: [],
    status: g ? (g.withdrawn ? 'withdrawn' : 'approved') : 'locked',
    ...(g ? { approved: { date: g.date, by: g.by, ...(g.note ? { note: g.note } : {}) } } : {}),
  }
}

/**
 * A workflow's sequence as phases: consecutive plays grouped by the milestone they declare. A gate
 * sits where the workflow puts it, which can be inside a phase (DESIGN.md is Direction work done
 * after the direction approval).
 */
function sequencePhases(c: Catalog, w: Workflow, optional: boolean, state: SistemaState | undefined): JourneyPhase[] {
  const phases: JourneyPhase[] = []
  let since: string[] = []
  for (const item of w.sequence ?? []) {
    if (typeof item === 'string') {
      const task = makeTask(c, `${short(w.id)}:${item.replace(/\?$/, '')}`, item, state)
      let phase = phases[phases.length - 1]
      if (!phase || phase.milestone !== task.milestone) {
        const n = phases.filter(p => p.milestone === task.milestone).length
        phase = { key: `${short(w.id)}:${task.milestone}${n ? `-${n + 1}` : ''}`, milestone: task.milestone, title: MILESTONE_LABEL[task.milestone], workflowId: w.id, optional, items: [] }
        phases.push(phase)
      }
      phase.items.push(task)
      since.push(task.key)
    } else {
      const phase = phases[phases.length - 1]
      if (!phase) throw new Error(`journey: ${w.id} starts with a gate`)
      phase.items.push(makeGate(item.gate, item.prompt, since, state))
      since = []
    }
  }
  return phases
}

/**
 * Link each requirement to the step that provides it: the gate of that name, or the latest
 * earlier task that produces the file, DESIGN.md section, or `project:` fact (or, for a fact no
 * play declares, the task that writes `sistema.json`). Requirements met outside the journey,
 * such as a Maintain route's tokens from an earlier Start, keep no `from`.
 */
function link(items: JourneyItem[]) {
  const byKey = new Map(items.map(i => [i.key, i]))
  const providers = new Map<string, string>()
  for (const item of items) {
    if (item.type === 'gate') {
      providers.set(item.key, item.key)
      continue
    }
    for (const r of item.requires) {
      const from = providers.get(r.token) ?? (r.kind === 'project' ? providers.get('sistema.json') : undefined)
      if (from && from !== item.key) {
        r.from = from
        if (!item.dependsOn.includes(from)) item.dependsOn.push(from)
      }
    }
    for (const a of item.produces) providers.set(a.token, item.key)
  }
  for (const item of items) for (const d of item.dependsOn) {
    const target = byKey.get(d)
    if (target && !target.unlocks.includes(item.key)) target.unlocks.push(item.key)
  }
}

/** Statuses along one ordered path, following the run loop. */
function walk(items: JourneyItem[], hasState: boolean) {
  let found = false
  for (const item of items) {
    if (item.type === 'task') {
      const done = item.status === 'complete' || item.status === 'skipped'
      if (done) continue
      if (!found && (hasState || item === items[0])) {
        if (item.status !== 'in-progress') item.status = 'next'
        found = true
      }
    } else {
      if (item.status === 'approved' || item.status === 'withdrawn') continue
      const ready = item.covers.every(k => {
        const t = items.find(i => i.key === k)
        return t?.type === 'task' && (t.status === 'complete' || t.status === 'skipped' || t.optional)
      })
      if (!found && hasState && ready) {
        item.status = 'waiting'
        found = true
      }
    }
  }
}

/** Upgrade's three choices at the end of the audit (`project.audit` step 7). */
function auditHandoffs(update: Workflow | undefined): Handoff[] {
  const change = Object.keys(update?.routes ?? {}).filter(id => !['not-sure', 'review-the-system', 'plan-next-iteration'].includes(id))
  return [
    { id: 'bring-in', title: 'Bring the system into Sistema, keeping what’s consistent', goal: 'start' },
    { id: 'fix-findings', title: 'Fix specific findings in place', goal: 'maintain', routes: change },
    { id: 'stop', title: 'Stop with the report' },
  ]
}

/** Build one goal's journey from the catalog, with a project's state when given. */
export function buildJourney(c: Catalog, goal: Goal, state?: SistemaState): Journey {
  const w = c.workflowById.get(GOAL_WORKFLOW[goal])
  if (!w) throw new Error(`journey: no ${GOAL_WORKFLOW[goal]}`)
  const hasState = Boolean(state)
  const phases: JourneyPhase[] = []
  const routes: JourneyRoute[] = []
  let handoffs: Handoff[] = []

  if (w.sequence) {
    phases.push(...sequencePhases(c, w, false, state))
    const next = w.continue_with ? c.workflowById.get(w.continue_with) : undefined
    if (goal === 'start' && next?.sequence) phases.push(...sequencePhases(c, next, true, state))
    if (goal === 'start' && next) handoffs = [{ id: 'maintain', title: 'Keep the system up to date', goal: 'maintain' }]
    if (goal === 'upgrade') handoffs = auditHandoffs(c.workflowById.get(GOAL_WORKFLOW.maintain))
  } else {
    if (w.start_with) {
      const task = makeTask(c, `${short(w.id)}:${w.start_with}`, w.start_with, state)
      phases.push({ key: `${short(w.id)}:${task.milestone}`, milestone: task.milestone, title: MILESTONE_LABEL[task.milestone], workflowId: w.id, optional: false, items: [task] })
    }
    for (const [id, r] of Object.entries(w.routes ?? {})) {
      routes.push({ key: `${short(w.id)}/${id}`, id, title: r.title, tasks: r.plays.map(p => makeTask(c, `${short(w.id)}/${id}:${p}`, p, state)) })
    }
  }

  const path = phases.flatMap(p => p.items)
  link(path)
  walk(path, hasState)
  for (const r of routes) link([...path, ...r.tasks])

  const included = new Set([...path, ...routes.flatMap(r => r.tasks)].flatMap(i => (i.type === 'task' ? [i.playId, i.ranAs ?? i.playId] : [])))
  const otherSteps = Object.keys(state?.steps ?? {}).filter(id => !included.has(id))

  return { goal, workflowId: w.id, title: w.title, description: w.description, phases, routes, handoffs, hasState, otherSteps }
}

/** Every task and gate in a journey, in order, routes last. */
export function journeyItems(j: Journey): JourneyItem[] {
  return [...j.phases.flatMap(p => p.items), ...j.routes.flatMap(r => r.tasks)]
}
