/**
 * A card led by an illustration (the plays page's workflows, the tools index): the illustration in a
 * fixed-height box, an optional label, the title (the card's link, when it has one), a description, and a
 * footer in the flow after it. On hover
 * or focus it rises slightly onto a shadow, easing out like something lifted, and its illustration plays
 * its flourish (`data-illustration-hover`).
 */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Illustration } from './Illustration'

export function IllustratedCard({ illustration, label, title, href, description, footer, size = 'md' }: {
  illustration: string; label?: string; title: string
  /** The card's link (its title). Without one, the card is a group of the links in its footer. */
  href?: string
  description: string; footer?: ReactNode
  /** `lg`: a larger title, for cards that hold a list (Maintain's route groups). */
  size?: 'md' | 'lg'
}) {
  return (
    <div data-illustration-hover className="group relative flex flex-col rounded-radius-xl bg-surface-raised p-5 md:p-6 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:-translate-y-1 hover:shadow-featured focus-within:-translate-y-1 focus-within:shadow-featured">
      <Illustration id={illustration} fit="height" motion="hover" sizes="220px" className="h-40 mb-3" />
      {label && <p className="text-label text-on-surface-faint m-0">{label}</p>}
      <h3 className={`${size === 'lg' ? 'text-heading-md' : 'text-heading-sm'} font-heading m-0 ${label ? 'mt-1' : ''}`}>
        {href ? <Link href={href} className="no-underline text-on-surface after:absolute after:inset-0 after:rounded-radius-xl focus-visible:outline-none">{title}</Link> : title}
      </h3>
      <p className="text-body-sm text-on-surface-muted mt-2 mb-0">{description}</p>
      {footer && <div className="relative z-10 mt-4">{footer}</div>}
    </div>
  )
}
