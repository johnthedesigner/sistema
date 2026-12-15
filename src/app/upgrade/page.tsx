import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { PromptBox } from '@/components/site/PromptBox'
import { EntryHero, OutputList, SplitSection, StickySection, listClass } from '@/components/site/EntryPage'
import { DrawsOn, JourneySteps } from '@/components/site/GoalJourney'
import { Illustration } from '@/components/site/Illustration'
import { promptOptions } from '@/lib/content/prompts'

export const metadata: Metadata = pageMetadata('/upgrade')

const link = 'text-link no-underline hover:underline'

export default function UpgradePage() {
  const audit = promptOptions().suggestions.find(o => o.id === 'workflow.audit')!
  return (
    <main>
      <EntryHero eyebrow="Upgrade" title="Upgrade what you have" raw="/raw/workflows/audit"
        lead="For a product that already has a look, a theme file, or a design system. Your agent audits it first and reports back. Nothing in your code changes until you choose what happens next."
        aside={<Illustration id="armillary" priority className="max-w-[420px] mx-auto" />}>
        <PromptBox single={audit} defaultMode="mcp" modeSwitch="below" />
      </EntryHero>

      <StickySection title="What happens" lead="Two steps and your review. Nothing in the code changes.">
        <JourneySteps goal="upgrade" />
      </StickySection>

      <SplitSection title="What it looks at" aside={<Illustration id="scan" className="max-w-[320px] mx-auto" />}>
        <p className="m-0">Whatever form your system takes: a Tailwind theme, CSS variables, SCSS, token files, and the components and pages that use them. It counts every color, size, and spacing value in use, and where.</p>
      </SplitSection>

      <SplitSection flip title="What you have at the end" aside={
        <OutputList plain items={[
          ['What’s consistent', 'Worth keeping as it is.'],
          ['What’s inconsistent', 'Near-duplicates, the same job done different ways, values typed straight into components.'],
          ['What fails', 'Contrast against your accessibility standard, with every ratio.'],
          ['What’s missing', 'Roles, states, a dark theme, a scale.'],
          ['sistema-review/project.audit.html', 'A page in your browser that shows it all, with a recommendation.'],
        ]} />
      }>
        <p className="m-0">A report on the system as it is, in your browser and in your repository, with a recommendation. The report is yours whatever you decide next.</p>
      </SplitSection>

      <SplitSection title="Then you choose" aside={
        <OutputList plain items={[
          ['Bring it into Sistema', 'Your agent goes on to start a design system from the audit, keeping what’s consistent.', '/start'],
          ['Fix specific findings', 'Each one comes with the maintenance task that fixes it.', '/maintain'],
          ['Stop here', 'The report is yours either way.'],
        ]} />
      }>
        <ul className={listClass}>
          <li>Your existing colors stay exactly as they are unless you choose otherwise; the <Link href="/plays/color.map-existing" className={link}>play that brings them in</Link> shows the options side by side first.</li>
          <li>You decide at the audit’s approval, after seeing the report.</li>
        </ul>
      </SplitSection>

      <SplitSection flip title="What it draws on" aside={<DrawsOn goal="upgrade" />}>
        <p className="m-0">The audit reads Sistema’s guides for the reasoning, calls its tools for the numbers, and checks what it finds against its rules.</p>
      </SplitSection>
    </main>
  )
}
