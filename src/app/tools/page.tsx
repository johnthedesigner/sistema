import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { catalog, playHref } from '@/lib/content/site'
import { TOOL_PAGES as TOOLS } from '@/lib/tools/pages'
import { AgentNote, Container, PageHeader } from '@/components/site/ui'
import { CountLabel } from '@/components/site/icons'
import { TOOL_ILLUSTRATION } from '@/components/site/illustrations'
import { IllustratedCard } from '@/components/site/IllustratedCard'

export const metadata: Metadata = pageMetadata('/tools')

export default function ToolsPage() {
  const { plays } = catalog()
  return (
    <main>
      <Container>
        <AgentNote />
        <PageHeader
          eyebrow={<CountLabel kind="tool" count={TOOLS.length} label="tools" />}
          title="The tools Sistema's plays call"
          lead="Agents guess at numbers like contrast ratios and ramp stops. Sistema's plays send those questions to these tools instead, and every required value comes from the rules for your accessibility standard. Each page shows what a tool does and why, with a demonstration you can try."
        />
        <ul className="list-none m-0 p-0 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 pb-8">
          {TOOLS.map(tool => {
            const users = plays.filter(p => p.tools.includes(tool.name)).sort((a, b) => a.title.localeCompare(b.title))
            return (
              <li key={tool.slug} className="flex">
                <IllustratedCard illustration={TOOL_ILLUSTRATION[tool.name]} title={tool.title} href={tool.href} description={tool.description}
                  footer={users.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-caption text-on-surface-faint mr-1">Used by</span>
                      {users.map(p => (
                        <Link key={p.id} href={playHref(p.id)} className="inline-flex items-center h-6 px-2.5 rounded-radius-full bg-surface text-caption text-on-surface no-underline hover:bg-surface-selected focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-focus">{p.title}</Link>
                      ))}
                    </div>
                  )} />
              </li>
            )
          })}
        </ul>
      </Container>
    </main>
  )
}
