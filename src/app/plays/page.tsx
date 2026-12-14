import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { activeTopics, catalog, playHref, TOPIC_LABELS, orderedWorkflows, workflowHref } from '@/lib/content/site'
import { AgentNote, Container, LinkList, LinkListItem, MilestoneChip, PageHeader } from '@/components/site/ui'
import { CountLabel, IconBadge, KIND_ICONS, TOPIC_ICONS } from '@/components/site/icons'
import { Illustration } from '@/components/site/Illustration'
import { GOAL_WORKFLOW } from '@/lib/journey'

export const metadata: Metadata = pageMetadata('/plays')

/** The three goals, each with its page and illustration (D56). */
const GOALS = [
  { goal: 'start', label: 'Start', href: '/start', illustration: 'stair' },
  { goal: 'upgrade', label: 'Upgrade', href: '/upgrade', illustration: 'armillary' },
  { goal: 'maintain', label: 'Maintain', href: '/maintain', illustration: 'orb-plate' },
] as const

export default function PlaysPage() {
  const { plays } = catalog()
  const workflows = orderedWorkflows()
  const main = new Set(Object.values(GOAL_WORKFLOW))
  const others = workflows.filter(w => !main.has(w.id))
  return (
    <main>
      <Container>
        <AgentNote />
        <PageHeader
          eyebrow={<CountLabel kind="play" count={plays.length} label="plays" />}
          title="Every step Sistema can run"
          lead="A play is one step, such as building the color scheme or auditing a component. Each one says what it needs, what it produces, and what it shows before it's done. Run one on its own when you need just that step."
        />

        {/* The three goals' workflows first, each with its illustration; any other workflow after them (V8.13). */}
        <section aria-labelledby="workflows" className="mb-16">
          <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 md:gap-14 items-end mb-6">
            <div>
              <IconBadge icon={KIND_ICONS.workflow} />
              <h2 id="workflows" className="text-heading-lg font-heading m-0 mt-4">Most of the time, run a workflow</h2>
            </div>
            <p className="text-body text-on-surface-muted m-0">A workflow puts plays in order, stops for your approval between them, and keeps track of what&apos;s done, so a new session picks up where the last one stopped. <Link href="/workflows" className="text-link no-underline hover:underline">About workflows</Link></p>
          </div>
          <ul className="list-none m-0 p-0 grid gap-4 md:grid-cols-3">
            {GOALS.map(g => {
              const w = workflows.find(x => x.id === GOAL_WORKFLOW[g.goal])
              if (!w) return null
              return (
                <li key={g.goal} className="relative flex flex-col rounded-radius-xl bg-surface-raised p-5 md:p-6 hover:bg-surface-hover transition-colors motion-reduce:transition-none">
                  <Illustration id={g.illustration} sizes="220px" className="h-40 mb-3 flex justify-center" imgClassName="h-full w-auto" />
                  <p className="text-label text-on-surface-faint m-0">{g.label}</p>
                  <h3 className="text-heading-sm font-heading m-0 mt-1">
                    <Link href={g.href} className="no-underline text-on-surface after:absolute after:inset-0 after:rounded-radius-xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-border-focus">{w.title}</Link>
                  </h3>
                  <p className="text-body-sm text-on-surface-muted mt-2 mb-4">{w.description}</p>
                  <Link href={workflowHref(w.id)} className="relative z-10 mt-auto self-start text-caption text-link no-underline hover:underline rounded-radius-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus">The workflow and its plays</Link>
                </li>
              )
            })}
          </ul>
          {others.length > 0 && (
            <div className="mt-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-3 md:gap-14 items-start">
              <p className="text-label text-on-surface-faint m-0 md:pt-3">Other workflows</p>
              <ul className="list-none m-0 p-0 grid gap-2">
                {others.map(w => (
                  <li key={w.id}>
                    <Link href={workflowHref(w.id)} className="block rounded-radius-lg bg-surface-raised px-4 py-3 no-underline hover:bg-surface-hover transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus">
                      <span className="block text-label text-on-surface">{w.title}</span>
                      <span className="block text-body-sm text-on-surface-muted mt-0.5">{w.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <div className="flex flex-col gap-12 max-w-[880px]">
          {activeTopics('plays').map(topic => {
            const inTopic = plays.filter(p => p.topic === topic).sort((a, b) => a.title.localeCompare(b.title))
            return (
              <section key={topic} id={topic} aria-labelledby={`t-${topic}`}>
                <div className="flex items-center gap-3 mb-4">
                  <IconBadge icon={TOPIC_ICONS[topic]} />
                  <h2 id={`t-${topic}`} className="text-heading-sm font-heading m-0">{TOPIC_LABELS[topic]}</h2>
                  <span className="text-caption text-on-surface-faint">{inTopic.length}</span>
                </div>
                <LinkList>
                  {inTopic.map(play => (
                    <LinkListItem key={play.id} href={playHref(play.id)} title={play.title} description={play.description} meta={<MilestoneChip milestone={play.milestone} />} />
                  ))}
                </LinkList>
              </section>
            )
          })}
        </div>
      </Container>
    </main>
  )
}
