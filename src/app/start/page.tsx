import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PromptBox } from '@/components/site/PromptBox'
import { EntryHero, OutputList, SplitSection, StickySection, listClass } from '@/components/site/EntryPage'
import { DrawsOn, JourneySteps } from '@/components/site/GoalJourney'
import { Illustration } from '@/components/site/Illustration'
import { ShotStack } from '@/components/site/ShotStack'
import { promptOptions } from '@/lib/content/prompts'
import { buildJourney, journeyItems } from '@/lib/journey'
import { catalog } from '@/lib/content/site'

export const metadata: Metadata = pageMetadata('/start')

const code = 'font-mono text-code text-on-surface'

export default function StartPage() {
  const start = promptOptions().suggestions.find(o => o.id === 'workflow.start')!
  const items = journeyItems(buildJourney(catalog(), 'start'))
  const tasks = items.filter(i => i.type === 'task' && i.milestone !== 'patterns').length
  const gates = items.filter(i => i.type === 'gate' && i.id !== 'components-approved').length
  return (
    <main>
      <EntryHero eyebrow="Start" title="Start a design system" raw="/raw/workflows/start"
        lead="Your agent reads your project, asks what it needs, shows you options for the look, and builds the foundations. It stops twice for your approval."
        aside={<Illustration id="stair" priority className="max-w-[460px] mx-auto" />}>
        <PromptBox single={start} defaultMode="mcp" modeSwitch="below" />
      </EntryHero>

      <StickySection title="What happens" lead={`${tasks} steps to the foundations, with ${gates} approvals. Components come after, if you want them.`}>
        <JourneySteps goal="start" />
      </StickySection>

      <SplitSection title="What you’ll be asked" aside={
        <ShotStack label="The visual direction page" shots={[
          { src: '/images/how-it-works/vd-question.png', width: 2880, height: 1800, alt: 'A question on the visual direction page: how much color, with three options and the chosen one drawn on a sample screen.', caption: 'Questions about the look are answered on a sample screen.' },
          { src: '/images/how-it-works/vd-answers.png', width: 1440, height: 1040, alt: 'The end of the visual direction page: the answers, ready to copy back to the agent.', caption: 'Your answers go back to your agent.' },
        ]} />
      }>
        <ul className={listClass}>
          <li>What the product is, and who uses it to do what.</li>
          <li>Whether the interface is dense, balanced, or sparse.</li>
          <li>Light theme, dark theme, or both.</li>
          <li>Web, mobile, or both, and roughly how large the system will be.</li>
          <li>Which accessibility standard it must meet. The agent helps you choose; WCAG 2.2 AA fits most web products.</li>
          <li>Then, with options shown on a sample screen: how much color, which grays, how round, how panels separate, and which typeface.</li>
        </ul>
      </SplitSection>

      <SplitSection flip title="What you have at the end" aside={
        <OutputList items={[
          ['tokens/src/', 'Color, type, shape, and spacing tokens, in the open DTCG format.'],
          ['style-dictionary.config.mjs', 'The build that compiles them into the CSS your app reads.'],
          ['DESIGN.md', 'How the system looks and how to use it, for people and agents.'],
          ['DECISIONS.md', 'What was decided and why.'],
          ['sistema.json', 'Where the project stands, with a note in your agent instructions, so the next session picks up.'],
          ['sistema-review/token-check.html', 'Every token in light and dark, on one page.'],
        ]} />
      }>
        <p className="m-0">A design system your app already uses, and the reasons behind it. The foundations are a complete result: you can stop here, or go on to components.</p>
      </SplitSection>

      <SplitSection title="What it draws on" aside={<DrawsOn goal="start" />}>
        <p className="m-0">Each step reads Sistema’s guides for the reasoning, calls its tools for the numbers, and checks the work against its rules.</p>
      </SplitSection>

      <SplitSection flip title="If something goes wrong" aside={<Illustration id="orb-plate" className="max-w-[360px] mx-auto" />}>
        <ul className={listClass}>
          <li>If the session ends, start a new one in the same folder. The agent picks up from <code className={code}>sistema.json</code>.</li>
          <li>If the agent loses track of Sistema, ask again, or paste the prompt again.</li>
          <li>If you don’t know an answer yet, say so. The agent marks it as open and continues.</li>
        </ul>
      </SplitSection>
    </main>
  )
}
