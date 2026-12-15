import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { CtaBand } from '@/components/site/CtaBand'
import { ShotStack } from '@/components/site/ShotStack'
import { PromptBox } from '@/components/site/PromptBox'
import { DEFAULT_ROUTE, promptOptions } from '@/lib/content/prompts'
import { HomeJourney } from '@/components/world/HomeJourney'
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
  return (
    <main>
      <div className={`${section} pt-8 md:pt-12`}>
        <AgentNote raw="/raw/agents" />
      </div>

      <HomeJourney
        steps={story}
        hero={<>
          {/* D62: one sentence per line, in the order of the three goals. */}
          <h1 className="text-heading-xl md:text-display font-heading text-on-surface m-0 md:w-[min(900px,calc(100vw-80px))]">
            <span className="block">Build a design system.</span>
            <span className="block">Make it better.</span>
            <span className="block">Keep it healthy.</span>
          </h1>
          <p className="text-body md:text-body-lg text-on-surface-muted mt-5 mb-0">
            Sistema guides your coding agent through the work, in your own repository. You approve each stage, and every decision is written down with its reason, so each session picks up where the last one left off.
          </p>
          <p className="text-body-sm text-on-surface-muted mt-4 mb-8">
            <Link href="/sources" className={`no-underline text-on-surface-muted hover:text-on-surface rounded-radius-sm ${focusRing}`}>
              Grounded in principles from {sourceCount} sources, including Material, Carbon, Polaris, Primer, and WCAG 2.2 <span aria-hidden="true">→</span>
            </Link>
          </p>
          <PromptBox suggestions={suggestions} routes={routes} initial="workflow.start" defaultRoute={DEFAULT_ROUTE} defaultMode="mcp" modeSwitch="below" choiceStyle="tabs" />
        </>}
      />

      {/* A finished system: the end of the walk-through, with the example project (home-content.md section 3). */}
      <section className={`${section} py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-center`}>
        <div>
          <p className="text-label text-link m-0 mb-3">Example project</p>
          <h2 className="text-heading-xl font-heading m-0">See a finished system</h2>
          <p className="text-body-lg text-on-surface-muted mt-4 mb-0">Relay is an example project: a dispatch board for a small heating and plumbing company, taken through Sistema from start to finish. Its choices suit Relay; your product’s will be its own.</p>
          <p className="mt-6 mb-0">
            <Link href="/examples/relay" className={`inline-flex items-center gap-1.5 text-label text-link no-underline hover:underline rounded-radius-sm ${focusRing}`}>Explore the Relay example <ArrowRight size={14} /></Link>
          </p>
        </div>
        <ShotStack label="Relay, the example project" shots={[
          { src: '/images/relay/board-light.png', width: 1440, height: 838, alt: 'Relay’s board page: the job that needs a tech, the day’s counts, and the list of jobs with status chips.', caption: 'A sample page, built only from Relay’s components and tokens.' },
          { src: '/images/relay/composition-light.png', width: 2560, height: 1800, alt: 'Relay’s approved direction on a sample screen.', caption: 'The direction Relay approved, on a sample screen.' },
          { src: '/images/relay/components.png', width: 1440, height: 1000, alt: 'Relay’s component showcase: buttons, fields, and selects in every state.', caption: 'The core components in every state.' },
        ]} />
      </section>

      <section className={`${section} py-16 md:py-24 grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16`}>
        <div>
          <h2 className="text-heading-xl font-heading m-0">Keep it right</h2>
          <p className="text-body text-on-surface-muted mt-4 mb-0 max-w-[40ch]">A design system needs care for as long as the product grows. Once it’s built, the same agent keeps it in shape. Each session begins by checking where the system stands, then does one focused piece of work.</p>
          <p className="mt-6 mb-0">
            <Link href="/maintain" className={`inline-flex items-center gap-1.5 text-label text-link no-underline hover:underline rounded-radius-sm ${focusRing}`}>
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
            { href: '/upgrade', title: 'Upgrade what you have', text: 'An audit first. Then bring it into Sistema, fix what’s found, or stop there.', graphic: 'audit' },
            { href: '/maintain', title: 'Maintain your system', text: 'Add, check, change, and plan, one focused piece of work at a time.', graphic: 'maintain' },
          ]}
        />
      </section>
    </main>
  )
}
