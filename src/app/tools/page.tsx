import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { catalog, playHref } from '@/lib/content/site'
import { TOOL_PAGES as TOOLS } from '@/lib/tools/pages'
import { AgentNote, Container, PageHeader } from '@/components/site/ui'
import { CountLabel } from '@/components/site/icons'
import { Illustration, TOOL_ILLUSTRATION } from '@/components/site/Illustration'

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
        <div className="grid gap-4 md:grid-cols-2 pb-8">
          {TOOLS.map(tool => {
            const users = plays.filter(p => p.tools.includes(tool.name)).sort((a, b) => a.title.localeCompare(b.title))
            return (
              <div key={tool.slug} className="relative rounded-radius-xl bg-surface-raised p-5 md:p-6 hover:bg-surface-hover transition-colors motion-reduce:transition-none grid grid-cols-[minmax(0,1fr)_132px] sm:grid-cols-[minmax(0,1fr)_168px] gap-x-5 items-start">
                <div>
                <h2 className="text-heading-sm font-heading m-0">
                  <Link href={tool.href} className="no-underline text-on-surface after:absolute after:inset-0 after:rounded-radius-xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-border-focus">{tool.title}</Link>
                </h2>
                <p className="text-body-sm text-on-surface-muted mt-2 mb-0">{tool.description}</p>
                </div>
                <Illustration id={TOOL_ILLUSTRATION[tool.name]} sizes="168px" className="-mt-2 -mr-2" />
                {users.length > 0 && (
                  <div className="relative col-span-2 mt-4 flex flex-wrap items-center gap-1.5">
                    <span className="text-caption text-on-surface-faint mr-1">Used by</span>
                    {users.map(p => (
                      <Link key={p.id} href={playHref(p.id)} className="relative z-10 inline-flex items-center h-6 px-2.5 rounded-radius-full bg-surface text-caption text-on-surface no-underline hover:bg-surface-selected focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-focus">{p.title}</Link>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Container>
    </main>
  )
}
