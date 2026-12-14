import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { CtaBand } from '@/components/site/CtaBand'
import { PromptBox } from '@/components/site/PromptBox'
import { DEFAULT_ROUTE, promptOptions } from '@/lib/content/prompts'
import { ArrowDown, Check, Flag } from 'lucide-react'
import { homeStory } from '@/lib/journey/story'
import { AgentNote, ArrowRight } from '@/components/site/ui'
import { catalog } from '@/lib/content/site'

export const metadata: Metadata = pageMetadata('/')

/** The Maintain close: what a session can do, grouped as the update workflow's routes are (home-content.md section 4). */
const KEEP = [
  ['Add', 'A component, a page, or a mode such as dark, compact, or reduced motion.'],
  ['Check', 'A component, accessibility, or how the code uses the tokens.'],
  ['Change', 'An approved decision, colors brought in from elsewhere, or the Figma file.'],
  ['Plan', 'A review of the system and the next round of work.'],
]

const section = 'max-w-[1180px] mx-auto px-5 md:px-10'
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'

export default function Home() {
  const { suggestions, routes } = promptOptions()
  const sourceCount = catalog().sources.length
  const story = homeStory(catalog())
  let n = 0
  return (
    <main>
      <div className={`${section} pt-8 md:pt-12`}>
        <AgentNote raw="/raw/agents" />
      </div>

      <section className={`${section} pt-6 md:pt-10 pb-12 md:pb-16`}>
        {/* D62: one sentence per line, in the order of the three goals. */}
        <h1 className="text-heading-xl md:text-display font-heading text-on-surface m-0 text-center">
          <span className="block">Build a design system.</span>
          <span className="block">Make it better.</span>
          <span className="block">Keep it healthy.</span>
        </h1>
        <p className="text-body-lg text-on-surface-muted mt-5 mb-0 mx-auto max-w-[62ch] text-center">
          Sistema guides your coding agent through the work, in your own repository. You approve each stage, and every decision is written down with its reason, so each session picks up where the last one left off.
        </p>
        <p className="text-body-sm text-on-surface-muted mt-4 mb-10 text-center">
          <Link href="/sources" className={`no-underline text-on-surface-muted hover:text-on-surface rounded-radius-sm ${focusRing}`}>
            Grounded in principles from {sourceCount} sources, including Material, Carbon, Polaris, Primer, and WCAG 2.2 <span aria-hidden="true">→</span>
          </Link>
        </p>
        <div className="max-w-[820px] mx-auto">
          <PromptBox suggestions={suggestions} routes={routes} initial="workflow.start" defaultRoute={DEFAULT_ROUTE} center defaultMode="mcp" modeSwitch="below" />
        </div>
        <p className="text-center mt-12 mb-0">
          <a href="#start-run" className={`inline-flex items-center gap-1.5 text-label text-on-surface-muted no-underline hover:text-on-surface rounded-radius-sm ${focusRing}`}>
            See how it works <ArrowDown size={14} aria-hidden="true" />
          </a>
        </p>
      </section>

      <section id="start-run" className="bg-surface-raised scroll-mt-4">
        <div className={`${section} py-16 md:py-24 grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16`}>
          <div>
            <div className="md:sticky md:top-24">
              <h2 className="text-heading-xl font-heading m-0">Building a design system with Sistema</h2>
              <p className="text-body text-on-surface-muted mt-4 mb-0 max-w-[40ch]">What it’s like, from the first look at your project to components. Your agent does the work, and you approve the direction and the foundations before anything is built on them. Each step lists the files it writes.</p>
            </div>
          </div>
          <ol className="list-none m-0 p-0 grid gap-10">
            {story.map(step => {
              const gate = step.label === 'Your approval'
              const done = step.key === 'finished'
              if (!gate && !done) n++
              return (
                <li key={step.key} className="grid grid-cols-[32px_1fr] gap-4">
                  {/* DESIGN.md: numbered steps are inverse circles; approvals and the finish, inverse squares with their icon. */}
                  <span aria-hidden="true" className={`w-8 h-8 grid place-items-center text-label bg-surface-inverse text-on-surface-inverse ${gate || done ? 'rounded-radius-sm' : 'rounded-radius-full'}`}>
                    {gate ? <Check size={16} strokeWidth={2.2} /> : done ? <Flag size={15} strokeWidth={2} /> : n}
                  </span>
                  <div>
                    {step.label && <p className="text-label text-on-surface-faint m-0 mb-1">{step.label}</p>}
                    <h3 className="text-heading-sm m-0">{step.title}</h3>
                    <p className="text-body text-on-surface-muted m-0 mt-1 max-w-[60ch]">{step.text}</p>
                    {step.files.length > 0 && (
                      <p className="font-mono text-code text-on-surface-faint m-0 mt-2 break-words">{step.files.join(', ')}</p>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className={`${section} py-16 md:py-24 grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16`}>
        <div>
          <h2 className="text-heading-xl font-heading m-0">Keep it right</h2>
          <p className="text-body text-on-surface-muted mt-4 mb-0 max-w-[40ch]">A design system needs care for as long as the product grows. After Start, the same agent keeps the system in shape. Each session begins by checking where the system stands, then follows one short route.</p>
          <p className="mt-6 mb-0">
            <Link href="/update" className={`inline-flex items-center gap-1.5 text-label text-link no-underline hover:underline rounded-radius-sm ${focusRing}`}>
              Maintain your design system <ArrowRight size={14} />
            </Link>
          </p>
        </div>
        <dl className="m-0 grid gap-4 sm:grid-cols-2 content-start">
          {KEEP.map(([t, d]) => (
            <div key={t} className="rounded-radius-xl bg-surface-raised p-5">
              <dt className="text-heading-sm m-0">{t}</dt>
              <dd className="m-0 mt-1 text-body text-on-surface-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${section} pb-8`}>
        <CtaBand
          title="Your product, your look"
          text="Sistema has opinions about process, structure, and craft. What your product looks like is your call, and Sistema writes it down."
          cards={[
            { href: '/start', title: 'Start a design system', text: 'Foundations first, with your approval at each stage.', graphic: 'start' },
            { href: '/audit', title: 'Upgrade what you have', text: 'An audit first. Then bring it into Sistema, fix what’s found, or stop there.', graphic: 'audit' },
            { href: '/update', title: 'Maintain your system', text: 'Add, check, change, and plan, one short route at a time.', graphic: 'maintain' },
          ]}
        />
      </section>
    </main>
  )
}
