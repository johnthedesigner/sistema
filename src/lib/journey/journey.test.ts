import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import { loadCatalog, type Catalog } from '@/lib/content/load'
import { SistemaState } from '@/lib/content/schema'
import { buildJourney, journeyItems, type JourneyGate, type JourneyTask } from '.'

const catalog = loadCatalog()
const siteState = SistemaState.parse(JSON.parse(fs.readFileSync(path.join(process.cwd(), 'sistema.json'), 'utf-8')))

const task = (items: ReturnType<typeof journeyItems>, playId: string) => items.find((i): i is JourneyTask => i.type === 'task' && i.playId === playId)!
const gate = (items: ReturnType<typeof journeyItems>, id: string) => items.find((i): i is JourneyGate => i.type === 'gate' && i.id === id)!

/** A copy of the catalog with one workflow's sequence changed. */
function withSequence(id: string, edit: (s: NonNullable<Catalog['workflows'][number]['sequence']>) => typeof s): Catalog {
  const w = catalog.workflowById.get(id)!
  const changed = { ...w, sequence: edit([...(w.sequence ?? [])]) }
  return { ...catalog, workflows: catalog.workflows.map(x => (x.id === id ? changed : x)), workflowById: new Map([...catalog.workflowById, [id, changed]]) }
}

describe('start', () => {
  const j = buildJourney(catalog, 'start')
  const items = journeyItems(j)

  it('follows the start workflow, then patterns as an optional continuation', () => {
    const ids = items.map(i => (i.type === 'task' ? i.playId : i.key))
    const start = catalog.workflowById.get('workflow.start')!.sequence!.map(i => (typeof i === 'string' ? i.replace(/\?$/, '') : `gate:${i.gate}`))
    expect(ids.slice(0, start.length)).toEqual(start)
    expect(j.phases.filter(p => p.optional).every(p => p.workflowId === 'workflow.patterns')).toBe(true)
    expect(j.phases.some(p => p.optional)).toBe(true)
    expect(j.handoffs.map(h => h.goal)).toEqual(['maintain'])
  })

  it('groups by milestone, with gates where the workflow puts them', () => {
    expect(j.phases.map(p => p.milestone)).toEqual(['direction', 'foundations', 'patterns'])
    const direction = j.phases[0].items.map(i => i.key)
    expect(direction.indexOf('gate:direction-approved')).toBeLessThan(direction.indexOf('start:visual-language.design-md'))
    expect(j.phases[1].items.at(-1)?.key).toBe('gate:foundations-approved')
    expect(new Set(items.map(i => i.key)).size).toBe(items.length)
  })

  it('marks optional steps', () => {
    expect(task(items, 'content.voice-and-tone').optional).toBe(true)
    expect(task(items, 'tokens.figma-setup').optional).toBe(true)
    expect(task(items, 'color.scheme').optional).toBe(false)
  })

  it('carries each play’s files, tools, rules by severity, and evidence', () => {
    const color = task(items, 'color.scheme')
    const play = catalog.playById.get('color.scheme')!
    expect(color.produces.map(a => a.token)).toEqual(play.produces.map(t => t.replace(/\?$/, '')))
    expect(color.produces.find(a => a.token === 'tokens/src/color.dark.json')?.optional).toBe(true)
    expect(color.checks.tools).toEqual(play.tools)
    expect([...color.checks.blocking, ...color.checks.advisory].sort()).toEqual([...play.rules].sort())
    for (const id of color.checks.blocking) expect(catalog.ruleById.get(id)!.severity).toBe('blocking')
    expect(color.checks.evidence).toBe(play.evidence)
  })

  it('links what a task needs to the step that provides it', () => {
    const color = task(items, 'color.scheme')
    expect(color.requires.find(r => r.token === 'project:a11y-standard')?.from).toBe('start:project.assess')
    expect(color.requires.find(r => r.token === 'gate:direction-approved')?.from).toBe('gate:direction-approved')
    expect(color.requires.find(r => r.token === 'design-md#overview')?.from).toBeDefined()
    expect(color.dependsOn).toContain('gate:direction-approved')
    expect(gate(items, 'direction-approved').unlocks).toContain(color.key)
    const pipeline = task(items, 'tokens.pipeline')
    expect(pipeline.dependsOn).toContain(color.key)
    expect(gate(items, 'foundations-approved').covers).toContain(color.key)
    expect(task(items, 'components.scaffold-core').dependsOn).toContain('gate:foundations-approved')
  })

  it('without state, the first step is next and every gate is locked', () => {
    expect(items[0].type === 'task' && items[0].status).toBe('next')
    expect(items.slice(1).filter(i => i.type === 'task').every(i => i.status === 'upcoming')).toBe(true)
    expect(items.filter(i => i.type === 'gate').every(i => i.status === 'locked')).toBe(true)
    expect(j.hasState).toBe(false)
  })
})

describe('content drives the journey', () => {
  it('a play added to a workflow appears in its journey', () => {
    const c = withSequence('workflow.start', s => [...s.slice(0, -1), 'tokens.coverage-audit?', s[s.length - 1]])
    const added = task(journeyItems(buildJourney(c, 'start')), 'tokens.coverage-audit')
    expect(added).toBeDefined()
    expect(added.optional).toBe(true)
    expect(gate(journeyItems(buildJourney(c, 'start')), 'foundations-approved').covers).toContain(added.key)
  })
})

describe('state', () => {
  it('Sistema’s own sistema.json gives its real run', () => {
    const items = journeyItems(buildJourney(catalog, 'start', siteState))
    expect(task(items, 'project.assess').ranAs).toBe('project.migrate-brief')
    const color = task(items, 'color.scheme')
    expect(color.status).toBe('complete')
    expect(color.recorded?.evidence).toBe(siteState.steps['color.scheme'].evidence)
    expect(gate(items, 'direction-approved').status).toBe('approved')
    expect(gate(items, 'foundations-approved').approved?.by).toBe(siteState.gates['foundations-approved'].by)
    // The site never ran Patterns: its first play is next.
    expect(task(items, 'components.scaffold-core').status).toBe('next')
  })

  it('follows the run loop: next step, a waiting gate, routing, and steps outside the journey', () => {
    const state = SistemaState.parse({
      sistema: '2',
      steps: {
        'project.assess': { status: 'complete' },
        'visual-language.direction': { status: 'complete' },
        'color.map-existing': { status: 'complete', evidence: 'kept 12 colors' },
        'accessibility.audit': { status: 'complete' },
      },
      routing: { 'color.scheme': 'color.map-existing' },
    })
    const j = buildJourney(catalog, 'start', state)
    const items = journeyItems(j)
    expect(gate(items, 'direction-approved').status).toBe('waiting')
    expect(task(items, 'visual-language.design-md').status).toBe('upcoming')
    const color = task(items, 'color.scheme')
    expect(color.ranAs).toBe('color.map-existing')
    expect(color.status).toBe('complete')
    expect(color.recorded?.evidence).toBe('kept 12 colors')
    expect(j.otherSteps).toEqual(['accessibility.audit'])

    const approved = SistemaState.parse({ ...state, gates: { 'direction-approved': { date: '2026-12-01', by: 'owner' } } })
    expect(task(journeyItems(buildJourney(catalog, 'start', approved)), 'visual-language.design-md').status).toBe('next')
  })
})

describe('upgrade', () => {
  const j = buildJourney(catalog, 'upgrade')
  it('is the audit, its gate, and three hand-offs', () => {
    const items = journeyItems(j)
    expect(items.map(i => (i.type === 'task' ? i.playId : i.key))).toEqual(['project.assess', 'project.audit', 'gate:audit-reviewed'])
    expect(j.handoffs.map(h => h.id)).toEqual(['bring-in', 'fix-findings', 'stop'])
    expect(j.handoffs[0].goal).toBe('start')
    const routes = Object.keys(catalog.workflowById.get('workflow.update')!.routes!)
    for (const r of j.handoffs[1].routes ?? []) expect(routes).toContain(r)
    expect(j.handoffs[1].routes).not.toContain('not-sure')
  })
})

describe('maintain', () => {
  const j = buildJourney(catalog, 'maintain')
  const update = catalog.workflowById.get('workflow.update')!
  it('orients, then offers every route with its plays', () => {
    expect(j.phases).toHaveLength(1)
    expect(j.phases[0].items.map(i => (i.type === 'task' ? i.playId : i.key))).toEqual([update.start_with])
    expect(j.routes.map(r => r.id)).toEqual(Object.keys(update.routes!))
    for (const r of j.routes) expect(r.tasks.map(t => t.playId)).toEqual(update.routes![r.id].plays)
  })
  it('keys are unique even when a play appears in several routes', () => {
    const keys = journeyItems(j).map(i => i.key)
    expect(new Set(keys).size).toBe(keys.length)
  })
  it('a route’s inputs come from an earlier run, not from orienting', () => {
    const addMode = j.routes.find(r => r.id === 'add-mode')!.tasks[0]
    expect(addMode.requires.length).toBeGreaterThan(0)
    expect(addMode.requires.every(r => r.from === undefined)).toBe(true)
  })
})
