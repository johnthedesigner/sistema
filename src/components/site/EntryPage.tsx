/**
 * Shared frame for the entry pages (/start, /audit, /update, /connect).
 * The hero has room above it and, below its prompt, as much again as the gap
 * between sections, so it reads as one block. Sections separate by space alone:
 * no rules, no alternating backgrounds.
 */
import { Download } from 'lucide-react'
import { AgentNote } from '@/components/site/ui'

const container = 'max-w-[1180px] mx-auto px-5 md:px-10'

export function EntryHeader({ eyebrow, title, lead, raw }: { eyebrow: string; title: string; lead: string; raw: string }) {
  return (
    <div className={`${container} pt-14 md:pt-20`}>
      <AgentNote raw={raw} />
      <p className="text-label text-on-surface-muted m-0 mb-3">{eyebrow}</p>
      <h1 className="text-heading-xl md:text-title font-heading m-0 max-w-[20ch]">{title}</h1>
      <p className="text-body-lg text-on-surface-muted mt-4 mb-0 max-w-[62ch]">{lead}</p>
    </div>
  )
}

/** The hero's prompt (or other main control), with the space that closes the hero. */
export function EntryLead({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${container} pt-8 pb-16 md:pb-20`}>
      <div className="max-w-[760px]">{children}</div>
    </div>
  )
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={container}>
      <div className="py-12 md:py-16 grid md:grid-cols-[280px_1fr] gap-6 md:gap-12">
        <h2 className="text-heading-md font-heading m-0">{title}</h2>
        <div className="min-w-0 max-w-[720px]">{children}</div>
      </div>
    </section>
  )
}

export const listClass = 'm-0 pl-5 list-disc grid gap-2 text-body text-on-surface-muted marker:text-on-surface-faint'

/**
 * Balanced layouts (V8.12). A page's hero with something to look at on the right, as on the home page;
 * a long section whose title stays in view on the left while its content scrolls on the right; and a
 * two-column section with text on the left and a visual on the right (an illustration, a screenshot,
 * a list of outputs), as on How Sistema works. Content uses the full column, never a narrow strip.
 */
export function EntryHero({ eyebrow, title, lead, raw, aside, children }: { eyebrow: string; title: string; lead: string; raw: string; aside: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className={`${container} pt-14 md:pt-20 pb-16 md:pb-24`}>
      <AgentNote raw={raw} />
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-14 items-center">
        <div>
          <p className="text-label text-on-surface-muted m-0 mb-3">{eyebrow}</p>
          <h1 className="text-heading-xl md:text-title font-heading m-0">{title}</h1>
          <p className="text-body-lg text-on-surface-muted mt-4 mb-0 max-w-[62ch]">{lead}</p>
          {children && <div className="mt-8">{children}</div>}
        </div>
        <div className="max-md:order-first max-md:max-w-[280px] max-md:mx-auto w-full">{aside}</div>
      </div>
    </div>
  )
}

/** A long section: its title (and a line under it) stays in view on the left while the content scrolls. */
export function StickySection({ title, lead, children }: { title: string; lead?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={container}>
      <div className="py-12 md:py-20 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-6 md:gap-14 items-start">
        <div className="md:sticky md:top-24">
          <h2 className="text-heading-xl font-heading m-0">{title}</h2>
          {lead && <p className="text-body-lg text-on-surface-muted mt-4 mb-0 max-w-[40ch]">{lead}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

/** Text on the left, something to look at on the right (`flip` swaps them). */
export function SplitSection({ title, children, aside, flip }: { title: string; children: React.ReactNode; aside: React.ReactNode; flip?: boolean }) {
  return (
    <section className={container}>
      <div className="py-12 md:py-20 grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-center">
        <div className={flip ? 'md:order-2' : ''}>
          <h2 className="text-heading-xl font-heading m-0">{title}</h2>
          <div className="text-body-lg text-on-surface-muted mt-5">{children}</div>
        </div>
        <div className={`min-w-0 ${flip ? 'md:order-1' : ''}`}>{aside}</div>
      </div>
    </section>
  )
}

/** A raised panel listing outputs: a name in code type (a link when given one) and a line under it, hairlines between rows. */
export function OutputList({ items, plain, download }: { items: Array<[string, string] | [string, string, string]>; plain?: boolean
  /** Each link is a file to download: the row gets a Download button instead of a linked name. */
  download?: boolean }) {
  const name = plain ? 'block text-label text-on-surface' : 'block font-mono text-code text-on-surface break-words'
  return (
    <ul className="list-none m-0 p-0 rounded-radius-xl bg-surface-raised shadow-featured divide-y divide-border">
      {items.map(([n, text, href]) => download && href ? (
        <li key={n} className="px-5 py-4 flex items-center gap-4">
          <span className="min-w-0 flex-1">
            <code className={name}>{n}</code>
            <span className="block text-body-sm text-on-surface-muted mt-0.5">{text}</span>
          </span>
          <a href={href} download className="shrink-0 inline-flex items-center gap-1.5 h-control-height-sm px-3 rounded-radius-md border border-border-strong bg-surface-raised text-on-surface text-body-sm no-underline hover:bg-surface-hover transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus" aria-label={`Download ${n}`}>
            <Download size={14} aria-hidden="true" /> Download
          </a>
        </li>
      ) : (
        <li key={n} className="px-5 py-4">
          {href
            ? <a href={href} className={`${name} text-link no-underline hover:underline rounded-radius-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus`}>{n}</a>
            : plain ? <span className={name}>{n}</span> : <code className={name}>{n}</code>}
          <span className="block text-body-sm text-on-surface-muted mt-0.5">{text}</span>
        </li>
      ))}
    </ul>
  )
}

/** A section whose content needs the full width (a grid of cards): the title and a line beside it, then the content. */
export function WideSection({ title, lead, children }: { title: string; lead?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={container}>
      <div className="py-12 md:py-20">
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 md:gap-14 items-end mb-8">
          <h2 className="text-heading-xl font-heading m-0">{title}</h2>
          {lead && <div className="text-body-lg text-on-surface-muted">{lead}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}
