/**
 * The closing call to action on the home and How Sistema works pages: a brand-blue
 * band with a heading and two or three graphic cards. With two, the cards sit beside the
 * heading; with three (the home page's goals), under it. Each card's
 * picture is drawn from the site's roles, so it follows the theme.
 */
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface-brand'

export type CtaGraphic = 'start' | 'audit' | 'how' | 'maintain'

export interface CtaCard {
  href: string
  title: string
  text: string
  graphic: CtaGraphic
}

/** A ramp and a type sample: what a new system starts with. */
function StartGraphic() {
  return (
    <div className="flex items-end gap-4">
      <div className="flex gap-1">
        {['bg-surface-selected', 'bg-link', 'bg-primary', 'bg-primary-hover', 'bg-surface-inverse'].map((c, i) => (
          <span key={c} className={`block w-6 rounded-radius-sm ${c}`} style={{ height: 34 + i * 10 }} />
        ))}
      </div>
      <span className="font-heading text-heading-xl text-on-surface leading-none">Aa</span>
    </div>
  )
}

/** Rows with status: what an audit reports. */
function AuditGraphic() {
  return (
    <div className="grid gap-3 w-full max-w-[220px]">
      {[['bg-success', 'w-[78%]'], ['bg-warning', 'w-[62%]'], ['bg-error', 'w-[70%]'], ['bg-success', 'w-[50%]']].map(([dot, w], i) => (
        <span key={i} className="flex items-center gap-2.5">
          <span className={`block w-3 h-3 rounded-radius-full ${dot}`} />
          <span className={`block h-2.5 rounded-radius-full bg-surface-selected ${w}`} />
        </span>
      ))}
    </div>
  )
}

/** The stages, each approved: how the work moves. */
function HowGraphic() {
  return (
    <div className="relative flex items-center justify-between w-full max-w-[230px]">
      <span className="absolute left-3 right-3 top-1/2 h-0.5 -translate-y-1/2 bg-surface-selected" />
      {[0, 1, 2, 3].map(i => (
        <span key={i} className={`relative grid place-items-center w-9 h-9 rounded-radius-full text-label ${i < 3 ? 'bg-surface-inverse text-on-surface-inverse' : 'bg-primary text-on-primary'}`}>{i + 1}</span>
      ))}
    </div>
  )
}

/** A session's routes, one chosen, as the prompt box shows them: what maintenance looks like. */
function MaintainGraphic() {
  return (
    <div className="flex flex-wrap justify-center gap-2 max-w-[230px]">
      {['Add', 'Check', 'Change', 'Plan'].map((t, i) => (
        <span key={t} className={`h-control-height-sm px-3 grid place-items-center rounded-radius-full text-body-sm ${i === 1 ? 'bg-surface-raised text-on-surface ring-2 ring-primary' : 'ring-1 ring-border text-on-surface-muted'}`}>{t}</span>
      ))}
    </div>
  )
}

const GRAPHICS: Record<CtaGraphic, () => React.ReactElement> = { start: StartGraphic, audit: AuditGraphic, how: HowGraphic, maintain: MaintainGraphic }

export function CtaBand({ title, text, cards }: { title: string; text: string; cards: [CtaCard, CtaCard] | [CtaCard, CtaCard, CtaCard] }) {
  const three = cards.length === 3
  return (
    <div className={`rounded-radius-xl bg-surface-brand text-on-surface-brand px-6 md:px-12 py-10 md:py-14 grid gap-8 lg:gap-12 items-center ${three ? '' : 'lg:grid-cols-[1fr_1.25fr]'}`}>
      <div>
        <h2 className="text-heading-xl font-heading m-0">{title}</h2>
        <p className="text-body-lg m-0 mt-4 max-w-[44ch]">{text}</p>
      </div>
      <div className={`grid gap-4 ${three ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {cards.map(card => {
          const Graphic = GRAPHICS[card.graphic]
          return (
            <Link key={card.href} href={card.href}
              className={`group flex flex-col rounded-radius-lg bg-surface-raised text-on-surface no-underline overflow-hidden shadow-featured transition-transform motion-reduce:transition-none hover:-translate-y-0.5 ${focusRing}`}>
              <span className="flex items-center justify-center h-40 bg-surface px-5" aria-hidden="true">
                <Graphic />
              </span>
              <span className="flex flex-col flex-1 p-5">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-heading text-heading-sm">{card.title}</span>
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5" />
                </span>
                <span className="block text-body-sm text-on-surface-muted mt-1.5">{card.text}</span>
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
