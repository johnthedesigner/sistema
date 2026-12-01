import type { Metadata } from 'next'
import { NotFoundCollage } from '@/components/site/NotFoundCollage'
import { DEFAULT_LEVEL, DEFAULT_STANDARD, contrastTable } from '@/lib/tools/contrast'
import { STANDARD_LABELS } from '@/lib/tools/levels'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  // The contrast piece measures real ratios; what passes comes from the rules registry, at the default standard.
  const required = contrastTable()[DEFAULT_STANDARD]?.[DEFAULT_LEVEL] ?? {}
  return (
    // Full width, not the container: the collage spreads across the screen so the message below it sits near the fold.
    <main className="px-5 md:px-10 pt-6 pb-section-gap">
      <NotFoundCollage required={required} standard={`${STANDARD_LABELS[DEFAULT_STANDARD] ?? DEFAULT_STANDARD} ${DEFAULT_LEVEL}`} />
    </main>
  )
}
