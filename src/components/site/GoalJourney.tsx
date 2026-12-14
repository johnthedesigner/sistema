/**
 * The goal pages' journey (V8.4): the steps from the journey model, in order, each with what it
 * does, the files it writes, and the tools it checks with; approvals where the workflow puts them;
 * optional steps marked; and, for Start, where you can stop. Everything here comes from the play
 * contracts (`buildJourney`), so the page can't claim a step, file, or check the plays don't have.
 */
import Link from 'next/link'
import { BadgeCheck, Flag } from 'lucide-react'
import { buildJourney, journeyItems, type Goal, type JourneyItem, type JourneyTask } from '@/lib/journey'
import { filesOf } from '@/lib/journey/story'
import type { ToolName } from '@/lib/content/schema'
import { catalog, guideHref, playHref } from '@/lib/content/site'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'

export const TOOL_LABEL: Record<ToolName, string> = { palette: 'Palette', contrast: 'Contrast', type_scale: 'Type scale', specimen: 'Specimen', validate: 'Token validator', dark_mode: 'Dark mode', figma: 'Figma export' }
export const toolHref = (t: ToolName) => `/tools/${t.replace('_', '-')}`

function Task({ task, n }: { task: JourneyTask; n: number }) {
  const files = filesOf(task.produces.map(a => a.path))
  return (
    <li>
      <div className="grid grid-cols-[28px_1fr] gap-3 px-3 py-2.5">
        <span className="text-label text-on-surface-faint tabular-nums pt-px">{n}</span>
        <div>
          <Link href={playHref(task.playId)} className={`text-label text-on-surface no-underline hover:underline rounded-radius-sm ${focusRing}`}>{task.title}</Link>
          {task.optional && <span className="text-label text-on-surface-faint font-normal"> · if you want it</span>}
          <p className="text-body-sm text-on-surface-muted m-0">{task.description}</p>
          {files.length > 0 && <p className="font-mono text-code text-on-surface-faint m-0 mt-1.5 break-words">{files.join(', ')}</p>}
          {task.checks.tools.length > 0 && (
            <p className="text-caption text-on-surface-faint m-0 mt-1">
              Uses {task.checks.tools.map((t, i) => (
                <span key={t}>{i ? ', ' : ''}<Link href={toolHref(t)} className={`text-link no-underline hover:underline rounded-radius-sm ${focusRing}`}>{TOOL_LABEL[t]}</Link></span>
              ))}
            </p>
          )}
        </div>
      </div>
    </li>
  )
}

function Gate({ prompt }: { prompt: string }) {
  return (
    <li className="ml-[52px] my-2 rounded-radius-md bg-surface-inverse text-on-surface-inverse px-3 py-2.5 flex items-start gap-2.5">
      <BadgeCheck size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 mt-px" />
      <span>
        <span className="block text-label">You approve</span>
        <span className="block text-body-sm">{prompt}</span>
      </span>
    </li>
  )
}

/** The goal's steps, grouped by phase. Start ends its foundations with a stopping point before Patterns. */
export function JourneySteps({ goal }: { goal: Goal }) {
  const j = buildJourney(catalog(), goal)
  let n = 0
  return (
    <div className="grid gap-8">
      {j.phases.map((phase, pi) => {
        const stopAfter = goal === 'start' && !phase.optional && j.phases[pi + 1]?.optional
        return (
          <section key={phase.key}>
            <p className="text-caption text-on-surface-faint m-0 mb-2">{phase.title}{phase.optional ? ' · if you want it, after the foundations' : ''}</p>
            <ol className="m-0 p-0 list-none grid gap-1">
              {phase.items.map((item: JourneyItem) => (item.type === 'gate' ? <Gate key={item.key} prompt={item.prompt} /> : <Task key={item.key} task={item} n={++n} />))}
            </ol>
            {stopAfter && (
              <p className="ml-[52px] mt-4 mb-0 flex items-start gap-2.5 text-body-sm text-on-surface">
                <Flag size={16} strokeWidth={1.9} aria-hidden="true" className="shrink-0 mt-0.5" />
                <span>You can stop here. The foundations are a complete result: tokens, compiled CSS, DESIGN.md, and the reasons behind every decision.</span>
              </p>
            )}
          </section>
        )
      })}
    </div>
  )
}

/** Maintain: the step every session starts with, then the routes. */
export function MaintainSteps() {
  const j = buildJourney(catalog(), 'maintain')
  const first = j.phases[0]?.items[0]
  return (
    <div className="grid gap-6">
      {first?.type === 'task' && (
        <p className="text-body text-on-surface-muted m-0">
          Every session starts with <Link href={playHref(first.playId)} className={`text-link hover:underline rounded-radius-sm ${focusRing}`}>{first.title.toLowerCase()}</Link>: {first.description.charAt(0).toLowerCase() + first.description.slice(1)}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {j.routes.map(r => (
          <div key={r.key} className="rounded-radius-lg bg-surface-subtle p-5">
            <p className="text-heading-sm m-0 mb-2">{r.title}</p>
            <ol className="m-0 pl-5 list-decimal text-body-sm text-on-surface-muted">
              {r.tasks.map(t => (
                <li key={t.key}>
                  <Link href={playHref(t.playId)} className={`text-link hover:underline rounded-radius-sm ${focusRing}`}>{t.title}</Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  )
}

/** The guides, tools, and rules a goal's plays draw on, from their contracts. */
export function DrawsOn({ goal }: { goal: Goal }) {
  const c = catalog()
  const tasks = journeyItems(buildJourney(c, goal)).filter((i): i is JourneyTask => i.type === 'task')
  const plays = tasks.map(t => c.playById.get(t.playId)!).filter(Boolean)
  const guides = [...new Set(plays.flatMap(p => p.knowledge.map(k => k.split('#')[0])))].map(id => c.guideById.get(id)).filter(g => g !== undefined)
  const tools = [...new Set(tasks.flatMap(t => t.checks.tools))]
  const rules = new Set(plays.flatMap(p => p.rules))
  const chip = `inline-flex items-center h-control-height-sm px-3 rounded-radius-full ring-1 ring-border text-body-sm text-on-surface no-underline hover:bg-surface-hover ${focusRing}`
  return (
    <div className="grid gap-6">
      {guides.length > 0 && (
        <div>
          <p className="text-caption text-on-surface-faint m-0 mb-2">Guides</p>
          <div className="flex flex-wrap gap-2">{guides.map(g => <Link key={g.id} href={guideHref(g.id)} className={chip}>{g.title}</Link>)}</div>
        </div>
      )}
      {tools.length > 0 && (
        <div>
          <p className="text-caption text-on-surface-faint m-0 mb-2">Tools</p>
          <div className="flex flex-wrap gap-2">{tools.map(t => <Link key={t} href={toolHref(t)} className={chip}>{TOOL_LABEL[t]}</Link>)}</div>
        </div>
      )}
      <p className="text-body-sm text-on-surface-muted m-0">
        The plays check {rules.size} <Link href="/reference/rules" className={`text-link hover:underline rounded-radius-sm ${focusRing}`}>rules</Link> along the way.
      </p>
    </div>
  )
}
