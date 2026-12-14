import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PromptBox } from '@/components/site/PromptBox'
import { EntryHero, SplitSection, WideSection } from '@/components/site/EntryPage'
import { DrawsOn, MaintainSteps } from '@/components/site/GoalJourney'
import { Illustration } from '@/components/site/Illustration'
import { DEFAULT_ROUTE, promptOptions } from '@/lib/content/prompts'

export const metadata: Metadata = pageMetadata('/maintain')

export default function MaintainPage() {
  const { suggestions, routes } = promptOptions()
  const work = suggestions.find(o => o.id === 'workflow.update')!
  return (
    <main>
      <EntryHero eyebrow="Maintain" title="Maintain your system" raw="/raw/workflows/update"
        lead="Each session starts by reading where the system stands and confirming what you want to do. Pick what you want, fill in the line, and copy the prompt. If you're not sure, choose that, and your agent will suggest something."
        aside={<Illustration id="orb-plate" priority className="max-w-[420px] mx-auto" />}>
        <PromptBox suggestions={[work]} routes={routes} initial="workflow.update" defaultRoute={DEFAULT_ROUTE} defaultMode="mcp" modeSwitch="below" />
      </EntryHero>
      <WideSection title="What you can do" lead={<p className="m-0">After you’ve started a design system, the note in your agent instructions file already points your agent here.</p>}>
        <MaintainSteps />
      </WideSection>
      <SplitSection title="What it draws on" aside={<DrawsOn goal="maintain" />}>
        <p className="m-0">Each route reads Sistema’s guides for the reasoning, calls its tools for the numbers, and checks the work against its rules.</p>
      </SplitSection>
    </main>
  )
}
