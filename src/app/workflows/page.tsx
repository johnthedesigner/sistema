import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { orderedWorkflows, workflowHref, workflowPlayIds } from '@/lib/content/site'
import { AgentNote, Container, PageHeader } from '@/components/site/ui'
import { IllustratedCard } from '@/components/site/IllustratedCard'
import { CountLabel } from '@/components/site/icons'

export const metadata: Metadata = pageMetadata('/workflows')

/** Each workflow's illustration: the goal pages' for the three goals, columns and finials for Patterns. */
const ILLUSTRATION: Record<string, string> = { 'workflow.start': 'stair', 'workflow.audit': 'armillary', 'workflow.patterns': 'columns', 'workflow.update': 'loop' }

export default function WorkflowsPage() {
  // In the order a project meets them, not alphabetical: each one hands off to the next.
  const workflows = orderedWorkflows()
  return (
    <main>
      <Container>
        <AgentNote />
        <PageHeader
          eyebrow={<CountLabel kind="workflow" count={workflows.length} label="workflows" />}
          title="Workflows run the plays in order"
          lead="Build a new system’s foundations, or take stock of the system you have first. Then build components on the foundations, and keep the system up to date after that. Each workflow hands off to the next."
        />
        <ul className="list-none m-0 p-0 grid gap-4 md:grid-cols-2 pb-8">
          {workflows.map(w => (
            <li key={w.id} className="flex">
              <IllustratedCard illustration={ILLUSTRATION[w.id] ?? 'walkway'} title={w.title} href={workflowHref(w.id)} description={w.description}
                footer={<span className="text-caption text-on-surface-faint"><CountLabel kind="play" count={workflowPlayIds(w).length} label="plays" /></span>} />
            </li>
          ))}
        </ul>
      </Container>
    </main>
  )
}
