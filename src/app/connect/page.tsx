import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { ConnectClients } from '@/components/site/ConnectClients'
import { EntryHero, OutputList, SplitSection, StickySection, listClass } from '@/components/site/EntryPage'
import { Illustration } from '@/components/site/Illustration'
import { SITE_URL } from '@/lib/site-url'
import { loadCatalog } from '@/lib/content/load'
import { skillName } from '@/lib/content/render-skill'
import { TOOL_PAGES } from '@/lib/tools/pages'

export const metadata: Metadata = pageMetadata('/connect')

const link = 'text-link no-underline hover:underline'

export default function ConnectPage() {
  const ORDER = ['workflow.start', 'workflow.audit', 'workflow.patterns', 'workflow.update']
  const workflows = [...loadCatalog().workflows].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))
  const mcpTools = TOOL_PAGES.filter(t => t.name !== 'figma')
  return (
    <main>
      <EntryHero eyebrow="Connect" title="Connect the MCP server" raw="/raw/agents"
        lead="The same workflows, guides, and tools as the copied prompts, available inside your agent. Add the server once, then ask your agent to start."
        aside={<Illustration id="walkway" priority className="max-w-[480px] mx-auto" />} />

      <StickySection title="Add the server" lead={<>Copy the line for your agent. The address carries an anonymous usage ID, explained on the <Link href="/privacy" className={link}>privacy page</Link>.</>}>
        <ConnectClients base={SITE_URL} />
      </StickySection>

      <SplitSection title="Then ask your agent" aside={<Illustration id="mark" className="max-w-[300px] mx-auto" />}>
        <ul className={listClass}>
          <li>“Start a design system with Sistema.” The agent calls the server’s <code>next_step</code> tool, which walks it through the workflow one step at a time. The prompt box on the <Link href="/start" className={link}>Start</Link>, <Link href="/upgrade" className={link}>Upgrade</Link>, and <Link href="/maintain" className={link}>Maintain</Link> pages gives you the exact words.</li>
          <li>Clients that list a server’s prompts show the workflows too. In Claude Code they are commands: <code>/mcp__sistema__start</code>, <code>/mcp__sistema__audit</code>, <code>/mcp__sistema__patterns</code>, and <code>/mcp__sistema__update</code>.</li>
          <li>Ask about anything: “What does Sistema say about dark mode surfaces?” uses the server’s search and read tools.</li>
        </ul>
      </SplitSection>

      <SplitSection flip title="What it offers" aside={
        <OutputList plain items={[
          ['Prompts', 'One per workflow: start, audit, patterns, update.', '/workflows'],
          ['Content tools', 'Search, read, and next step, which takes your project’s sistema.json and returns what to do next.', '/plays'],
          ...mcpTools.map(t => [t.title, t.description.split('. ')[0] + '.', t.href] as [string, string, string]),
        ]} />
      }>
        <p className="m-0">The server can’t see your repository. Your agent reads and writes the project files; the server gives it procedures and calculations. The calculation tools are the same as the <Link href="/tools" className={link}>tools</Link> on this site.</p>
      </SplitSection>

      <SplitSection title="Or install Agent Skills" aside={
        <OutputList download items={workflows.map(w => [`${skillName(w.id)}.zip`, w.title, `/skills/${skillName(w.id)}.zip`] as [string, string, string])} />
      }>
        <p className="m-0">Skills put the workflows inside your agent without a server. Each skill carries its workflow and plays, and calls the tools on this site. Unzip one into your project’s skills folder (<code>.claude/skills/</code> in Claude Code), then ask your agent to start. A skill is a snapshot: download it again to get Sistema&apos;s latest plays.</p>
      </SplitSection>
    </main>
  )
}
