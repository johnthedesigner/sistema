import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { ShotStack, type StackShot } from '@/components/site/ShotStack'
import { AgentNote, ArrowRight, GITHUB_BLOB } from '@/components/site/ui'

export const metadata: Metadata = pageMetadata('/examples/relay')

/**
 * The example project, introduced once, plainly (backlog "Worked example reads as jargon"): what
 * Relay is, why it exists, how to read it, and what each stage produced. The guides' worked
 * examples link here. Facts come from examples/relay (DESIGN.md, sistema.json, sistema-review/).
 */
const section = 'max-w-[1180px] mx-auto px-5 md:px-10'
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'
const img = (name: string, width: number, height: number, alt: string, caption: string): StackShot => ({ src: `/images/relay/${name}.png`, width, height, alt, caption })
const repo = `${GITHUB_BLOB.replace('/blob/', '/tree/')}/examples/relay`

const NEEDS = [
  'The job that needs action now, unassigned or about to run late, is the first thing a dispatcher sees.',
  'Status is the main signal, so status colors are the strongest color in any list of jobs.',
  'Dispatchers follow long rows all day, so rows are easy to track without heavy lines, and quiet enough for an eight-hour shift.',
  'Job numbers, times, and names read correctly at small sizes, at a glance.',
]

const ANSWERS: Array<[string, string]> = [
  ['How much color', 'Quiet. The accent only where you act or have selected something; status colors are the strongest color on screen.'],
  ['Accent', 'Violet 550 from the palette library.'],
  ['Grays', 'Tinted faintly toward the violet, compared side by side with plain gray before choosing.'],
  ['Corners', '8px on controls, 12px on panels; status chips with a small radius, not pills.'],
  ['Panels', 'Lifted on a soft shadow, no outlines. Lines only where you click, type, or follow a row.'],
  ['Type', 'Atkinson Hyperlegible Next for everything.'],
  ['Density and theme', 'Dense; light and dark, light first.'],
]

const FILES: Array<[string, string]> = [
  ['DESIGN.md', 'How Relay looks and how to use the system.'],
  ['DECISIONS.md', 'Every decision and why.'],
  ['tokens/src/', 'The tokens, in the DTCG format.'],
  ['src/components/ui/', 'The core components, on shadcn/ui.'],
  ['sistema-review/', 'The pages each approval was made on.'],
  ['sistema.json', 'Where the project stands.'],
]

function Row({ eyebrow, title, children, shots, label, flip }: { eyebrow: string; title: string; children: React.ReactNode; shots: StackShot[]; label: string; flip?: boolean }) {
  return (
    <section className={`${section} py-16 md:py-24`}>
      <div className="grid md:grid-cols-2 gap-10 md:gap-20 lg:gap-24 items-center">
        <div className={`md:px-4 lg:px-10 ${flip ? 'md:order-2' : ''}`}>
          <p className="text-label text-link m-0 mb-3">{eyebrow}</p>
          <h2 className="text-heading-xl font-heading m-0">{title}</h2>
          <div className="text-body-lg text-on-surface-muted mt-5">{children}</div>
        </div>
        <div className={flip ? 'md:order-1' : ''}><ShotStack label={label} shots={shots} /></div>
      </div>
    </section>
  )
}

export default function RelayPage() {
  return (
    <main>
      <section className={`${section} pt-14 md:pt-24 pb-8 md:pb-12`}>
        <AgentNote raw="/raw/agents" />
        <div className="max-w-[760px]">
          <p className="text-label text-link m-0 mb-3">Example project</p>
          <h1 className="text-heading-xl md:text-display font-heading text-on-surface m-0">Relay, from start to finish</h1>
          <p className="text-body-lg text-on-surface-muted mt-6 mb-0">
            Relay is a made-up product: a dispatch board for a small heating and plumbing company, used all day on desktop. Sistema was run on it from the first look at the project to components and sample pages, with every approval along the way, so you can see what each stage produces.
          </p>
          <p className="text-body text-on-surface-muted mt-4 mb-0">
            Read it as one illustration, not a recommendation. Relay’s choices suit a dense tool used for hours at a time; your product’s will be its own. The guides use pieces of Relay to make their points concrete.
          </p>
        </div>
      </section>

      <section className={`${section} py-16 md:py-24`}>
        <div className="max-w-[760px]">
          <p className="text-label text-link m-0 mb-3">The project</p>
          <h2 className="text-heading-xl font-heading m-0">What Relay’s screens must do</h2>
          <ul className="m-0 mt-5 pl-5 list-disc grid gap-2 text-body-lg text-on-surface-muted marker:text-on-surface-faint">
            {NEEDS.map(n => <li key={n}>{n}</li>)}
          </ul>
          <p className="text-body text-on-surface-muted mt-5 mb-0">The agent read the project, recorded these needs, and asked for the accessibility standard: WCAG 2.2 AA.</p>
        </div>
      </section>

      <Row eyebrow="The direction" title="Quiet, so status does the shouting" label="Relay’s approved direction on a sample screen" shots={[
        img('composition-light', 2560, 1800, 'Relay’s approved direction drawn on a sample screen in light: a job board with a featured job, status chips, and a violet brand block.', 'The approved direction on a sample screen, light. The layout is generic; the words are Relay’s.'),
        img('composition-dark', 2560, 1800, 'The same sample screen in dark.', 'The same direction in dark.'),
      ]}>
        <dl className="m-0 grid gap-3">
          {ANSWERS.map(([q, a]) => (
            <div key={q}>
              <dt className="text-label text-on-surface">{q}</dt>
              <dd className="m-0 text-body text-on-surface-muted">{a}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row flip eyebrow="The foundations" title="Ramps, roles, and type, as tokens" label="Relay’s token check" shots={[
        img('token-ramps', 2280, 1380, 'Relay’s ramps from the palette tool: accent violet, a violet-tinted neutral, and red, amber, green, and blue for status.', 'The ramps: accent and neutral from the palette tool, status ramps from the library.'),
        img('token-type', 2280, 1130, 'Relay’s type roles, each at its real size in Atkinson Hyperlegible Next.', 'The type roles at their real sizes.'),
      ]}>
        <p className="m-0">The accent and a violet-tinted neutral came from the palette tool, the status colors from the library, and every role that carries text was checked for contrast in both themes. The type scale, corners, shadows, and spacing became tokens too, compiled into the CSS the app reads. The token check page showed all of it before the foundations were approved.</p>
      </Row>

      <Row eyebrow="The components" title="Built on the tokens, in every state" label="Relay’s core components" shots={[
        img('components', 1440, 1000, 'Relay’s component showcase in light: buttons, text fields, and selects in every state.', 'The component showcase, light: every variant and state, from the compiled tokens.'),
        img('components-dark', 1440, 1000, 'The same showcase in dark.', 'The showcase in dark.'),
        img('storybook-button', 1280, 800, 'The Button page in Relay’s Storybook, with when to use it and its controls.', 'Relay chose Storybook as its system reference.'),
      ]}>
        <p className="m-0">Relay builds on shadcn/ui. Its core components, from buttons to the data table, were shown in every state and theme for approval, then documented in Storybook.</p>
      </Row>

      <Row flip eyebrow="Pages" title="Real screens from the system" label="Relay’s sample pages" shots={[
        img('board-light', 1440, 838, 'Relay’s board page in light: the job that needs a tech, the day’s counts, and the list of jobs with status chips.', 'The board, built only from Relay’s components and tokens.'),
        img('board-dark', 1440, 838, 'The board in dark.', 'The board in dark.'),
        img('job-light', 1440, 838, 'A job page: its status and next step, the visit, the customer, and the activity.', 'A job page.'),
      ]}>
        <p className="m-0">Two sample pages, a board and a job, show the system at the scale of a screen, in both themes.</p>
      </Row>

      <section className={`${section} py-16 md:py-24`}>
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 lg:gap-24 items-start">
          <div className="md:px-4 lg:px-10">
            <p className="text-label text-link m-0 mb-3">The files</p>
            <h2 className="text-heading-xl font-heading m-0">All of it is in the repository</h2>
            <p className="text-body-lg text-on-surface-muted mt-5 mb-0">Relay lives in Sistema’s own repository. Read its files to see exactly what a run leaves behind.</p>
            <p className="mt-6 mb-0">
              <a href={repo} className={`inline-flex items-center gap-1.5 text-label text-link no-underline hover:underline rounded-radius-sm ${focusRing}`}>Browse Relay on GitHub <ArrowRight size={14} /></a>
            </p>
          </div>
          <ul className="list-none m-0 p-0 rounded-radius-xl bg-surface-raised shadow-featured divide-y divide-border">
            {FILES.map(([f, d]) => (
              <li key={f} className="px-5 py-4">
                <code className="block font-mono text-code text-on-surface">{f}</code>
                <span className="block text-body-sm text-on-surface-muted mt-0.5">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${section} pb-20 md:pb-28`}>
        <div className="max-w-[760px]">
          <h2 className="text-heading-lg font-heading m-0">Start your own</h2>
          <p className="text-body-lg text-on-surface-muted mt-3 mb-6">Your agent reads your project first and asks before it builds anything.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="/start" className={`inline-flex items-center h-control-height px-5 rounded-radius-md bg-primary text-on-primary text-label no-underline hover:bg-primary-hover ${focusRing}`}>Start a design system</Link>
            <Link href="/how-it-works" className={`inline-flex items-center gap-1.5 text-label text-link no-underline hover:underline rounded-radius-sm ${focusRing}`}>How Sistema works <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>
    </main>
  )
}
