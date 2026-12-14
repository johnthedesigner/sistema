import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PromptBox } from '@/components/site/PromptBox'
import { EntryHeader, EntryLead, Section, listClass } from '@/components/site/EntryPage'
import { DrawsOn, JourneySteps } from '@/components/site/GoalJourney'
import { promptOptions } from '@/lib/content/prompts'

export const metadata: Metadata = pageMetadata('/start')

const code = 'font-mono text-code text-on-surface'

export default function StartPage() {
  const start = promptOptions().suggestions.find(o => o.id === 'workflow.start')!
  return (
    <main>
      <EntryHeader eyebrow="Start" title="Start a design system" raw="/raw/workflows/start"
        lead="Your agent reads your project, asks what it needs, shows you options for the look, and builds the foundations. It stops twice for your approval." />
      <EntryLead><PromptBox single={start} defaultMode="mcp" modeSwitch="below" /></EntryLead>
      <Section title="What happens">
        <JourneySteps goal="start" />
      </Section>
      <Section title="What you’ll be asked">
        <ul className={listClass}>
          <li>What the product is, and who uses it to do what.</li>
          <li>Whether the interface is dense, balanced, or sparse.</li>
          <li>Light theme, dark theme, or both.</li>
          <li>Web, mobile, or both, and roughly how large the system will be.</li>
          <li>Which accessibility standard it must meet. The agent helps you choose; WCAG 2.2 AA fits most web products.</li>
          <li>Then, with options shown on a sample screen: how much color, which grays, how round, how panels separate, and which typeface.</li>
        </ul>
      </Section>
      <Section title="What you have at the end">
        <ul className={listClass}>
          <li>Tokens for color, type, shape, and spacing in the open DTCG format, in <code className={code}>tokens/src/</code>.</li>
          <li>CSS compiled from them that your app reads, and the build that compiles it (<code className={code}>style-dictionary.config.mjs</code>).</li>
          <li><code className={code}>DESIGN.md</code>: how the system looks and how to use it, for people and agents.</li>
          <li><code className={code}>DECISIONS.md</code>: what was decided and why.</li>
          <li><code className={code}>sistema.json</code> and a note in your agent instructions, so the next session picks up where this one left off.</li>
          <li>A token check page that shows every token in light and dark (<code className={code}>sistema-review/token-check.html</code>).</li>
        </ul>
      </Section>
      <Section title="What it draws on">
        <DrawsOn goal="start" />
      </Section>
      <Section title="If something goes wrong">
        <ul className={listClass}>
          <li>If the session ends, start a new one in the same folder. The agent picks up from <code className={code}>sistema.json</code>.</li>
          <li>If the agent loses track of Sistema, ask again, or paste the prompt again.</li>
          <li>If you don’t know an answer yet, say so. The agent marks it as open and continues.</li>
        </ul>
      </Section>
    </main>
  )
}
