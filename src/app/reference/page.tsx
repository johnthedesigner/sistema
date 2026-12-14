import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import type { ReactNode } from 'react'
import { catalog } from '@/lib/content/site'
import { AgentNote, Container, LinkList, LinkListItem, PageHeader } from '@/components/site/ui'
import { CountLabel, KindLabel } from '@/components/site/icons'

export const metadata: Metadata = pageMetadata('/reference')

export default function ReferencePage() {
  const c = catalog()
  const items: Array<{ href: string; title: string; meta: ReactNode; desc: string }> = [
    { href: '/reference/opinions', title: 'Opinions', meta: <CountLabel kind="opinion" count={c.opinions.length} label="opinions" />, desc: 'What Sistema holds by default, why, and when you would choose otherwise.' },
    { href: '/reference/rules', title: 'Rules', meta: <CountLabel kind="rule" count={c.rules.length} label="rules" />, desc: 'The checkable requirements plays apply, with values for each accessibility standard.' },
    { href: '/workflows', title: 'Workflows', meta: <CountLabel kind="workflow" count={c.workflows.length} label="workflows" />, desc: 'Each workflow in full: its plays in order and where you approve.' },
    ...c.files.map(f => ({ href: `/reference/files/${f.name}`, title: f.title, meta: <KindLabel kind="file" label="File format" />, desc: f.description })),
    { href: '/reference/tools', title: 'Tool APIs', meta: <CountLabel kind="tool" count={6} label="tools" />, desc: 'How agents call each of Sistema’s tools, exactly as the plays give it.' },
    { href: '/sources', title: 'Sources', meta: <CountLabel kind="source" count={c.sources.length} label="sources" />, desc: 'The design systems, standards, and research Sistema learned from, and how each is licensed.' },
  ]
  items.sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }))
  return (
    <main>
      <Container>
        <AgentNote />
        <PageHeader eyebrow="Reference" title="Look things up" lead="Everything Sistema decides, checks, and writes, in one place. Plays and guides have their own sections in the navigation." />
        {/* What Sistema holds and checks beside the files it writes (V8.12). */}
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-2 items-start pb-8">
          {[
            { title: 'What Sistema holds and checks', list: items.filter(i => !i.href.startsWith('/reference/files/')) },
            { title: 'The files Sistema writes', list: items.filter(i => i.href.startsWith('/reference/files/')) },
          ].map(group => (
            <section key={group.title}>
              <h2 className="text-heading-sm font-heading m-0 mb-4">{group.title}</h2>
              <LinkList>
                {group.list.map(i => (
                  <LinkListItem key={i.href} href={i.href} title={i.title} description={i.desc} meta={<span className="text-caption text-on-surface-faint">{i.meta}</span>} />
                ))}
              </LinkList>
            </section>
          ))}
        </div>
      </Container>
    </main>
  )
}
