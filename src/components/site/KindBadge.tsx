/**
 * A result's kind as a colored badge (owner, 2026-11-29). The color is the site
 * section the kind belongs to, following the main navigation, so five colors
 * cover eight kinds; the text names the kind. Roles section-* and on-section-*
 * (DECISIONS.md).
 */
import type { ItemKind } from './icons'

type Section = 'start' | 'plays' | 'guides' | 'tools' | 'reference'

export const KIND_SECTION: Record<ItemKind, Section> = {
  workflow: 'start',
  play: 'plays',
  guide: 'guides',
  tool: 'tools',
  rule: 'reference',
  opinion: 'reference',
  file: 'reference',
  source: 'reference',
}

// Full class names, so Tailwind sees each one.
const SECTION_CLASSES: Record<Section, string> = {
  start: 'bg-section-start text-on-section-start',
  plays: 'bg-section-plays text-on-section-plays',
  guides: 'bg-section-guides text-on-section-guides',
  tools: 'bg-section-tools text-on-section-tools',
  reference: 'bg-section-reference text-on-section-reference',
}

export function KindBadge({ kind, label }: { kind: ItemKind; label: string }) {
  return (
    <span className={`inline-flex items-center shrink-0 h-5 px-2 rounded-radius-full text-caption font-medium whitespace-nowrap ${SECTION_CLASSES[KIND_SECTION[kind]]}`}>
      {label}
    </span>
  )
}
