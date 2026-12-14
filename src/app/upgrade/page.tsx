import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PromptBox } from '@/components/site/PromptBox'
import Link from 'next/link'
import { EntryHeader, EntryLead, Section, listClass } from '@/components/site/EntryPage'
import { DrawsOn, JourneySteps } from '@/components/site/GoalJourney'
import { promptOptions } from '@/lib/content/prompts'

export const metadata: Metadata = pageMetadata('/upgrade')

export default function UpgradePage() {
  const audit = promptOptions().suggestions.find(o => o.id === 'workflow.audit')!
  return (
    <main>
      <EntryHeader eyebrow="Upgrade" title="Upgrade what you have" raw="/raw/workflows/audit"
        lead="For a product that already has a look, a theme file, or a design system. Your agent audits it first and reports back. Nothing in your code changes until you choose what happens next." />
      <EntryLead><PromptBox single={audit} defaultMode="mcp" modeSwitch="below" /></EntryLead>
      <Section title="What happens">
        <JourneySteps goal="upgrade" />
      </Section>
      <Section title="What it looks at">
        <p className="text-body text-on-surface-muted mt-0">Whatever form your system takes: a Tailwind theme, CSS variables, SCSS, token files, and the components and pages that use them. It counts every color, size, and spacing value in use, and where.</p>
      </Section>
      <Section title="What you have at the end">
        <ul className={listClass}>
          <li>What’s consistent and worth keeping.</li>
          <li>What’s inconsistent: near-duplicates, the same job done different ways, values typed straight into components.</li>
          <li>What fails: contrast against your accessibility standard, with every ratio.</li>
          <li>What’s missing: roles, states, a dark theme, a scale.</li>
          <li>A page in your browser that shows it all, and a recommendation.</li>
        </ul>
      </Section>
      <Section title="Then you choose">
        <ul className={listClass}>
          <li><strong className="font-medium text-on-surface">Bring it into Sistema.</strong> Your agent goes on to <Link href="/start" className="text-link">start a design system</Link> from the audit, keeping what’s consistent. Your existing colors stay exactly as they are unless you choose otherwise.</li>
          <li><strong className="font-medium text-on-surface">Fix specific findings.</strong> Each one comes with the <Link href="/maintain" className="text-link">maintenance route</Link> that does it.</li>
          <li><strong className="font-medium text-on-surface">Stop here.</strong> The report is yours either way.</li>
        </ul>
      </Section>
      <Section title="What it draws on">
        <DrawsOn goal="upgrade" />
      </Section>
    </main>
  )
}
