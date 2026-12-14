import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PromptBox } from '@/components/site/PromptBox'
import { EntryHeader, EntryLead, Section } from '@/components/site/EntryPage'
import { DrawsOn, MaintainSteps } from '@/components/site/GoalJourney'
import { DEFAULT_ROUTE, promptOptions } from '@/lib/content/prompts'

export const metadata: Metadata = pageMetadata('/maintain')

export default function MaintainPage() {
  const { suggestions, routes } = promptOptions()
  const work = suggestions.find(o => o.id === 'workflow.update')!
  return (
    <main>
      <EntryHeader eyebrow="Maintain" title="Maintain your system" raw="/raw/workflows/update"
        lead="Each session starts by reading where the system stands and confirming what you want to do. Pick what you want, fill in the line, and copy the prompt. If you're not sure, choose that, and your agent will suggest something." />
      <EntryLead><PromptBox suggestions={[work]} routes={routes} initial="workflow.update" defaultRoute={DEFAULT_ROUTE} defaultMode="mcp" modeSwitch="below" /></EntryLead>
      <Section title="What each one does">
        <MaintainSteps />
        <p className="text-body-sm text-on-surface-muted mt-6 mb-0">After you’ve started a design system, the note in your agent instructions file already points your agent here.</p>
      </Section>
      <Section title="What it draws on">
        <DrawsOn goal="maintain" />
      </Section>
    </main>
  )
}
