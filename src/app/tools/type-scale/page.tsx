import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { TypeScaleCalculator } from '@/components/type-scale/TypeScaleCalculator'
import { ToolPage } from '@/components/tools/ToolPage'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = pageMetadata('/tools/type-scale', {
  title: 'Type scale calculator',
  description: 'How Sistema builds a type scale from a base size and a ratio, with roles placed on steps and checked against your standard, with a demonstration you can try.'
})

export default function TypeScalePage() {
  return (
    <ToolPage
      tool="type_scale"
      title="Type scale calculator"
      lead="A type scale gives every size a reason: each step is the last one times a fixed ratio, so headings, body, and captions relate to each other instead of being picked one by one. Sistema calculates the steps, suggests a line height for each, and checks them against your standard."
      how="The type scale play sends the base size, the ratio, the naming the project uses, and where each role sits (body on the base, captions two steps down). The tool returns every step with its line height and checks, and the play writes the roles from them."
      limits={
        <>
          <p className="m-0">It builds a modular scale: every step is a power of one ratio. A hand-tuned scale, such as Tailwind’s defaults, isn’t checked as it stands; the play places its sizes on the nearest steps or keeps them as decided.</p>
          <p className="m-0">One scale for every screen. Separate phone and desktop sizes, and fluid sizes with <code className="font-mono text-code">clamp()</code>, aren’t generated; the <Link href="/guides/typography/architecture" className="text-link">typography guide</Link> covers when you’d want them.</p>
          <p className="m-0">Line heights are starting points by size. The play sets each role’s final value for its typeface and measure.</p>
        </>
      }
      request={`POST ${SITE_URL}/api/type-scale\n{"base": 16, "ratio": "major-third", "names": "tailwind", "roles": {"body": 0, "caption": -2, "heading-lg": 4}, "standard": "wcag-2.2 AA"}`}
    >
      <TypeScaleCalculator />
    </ToolPage>
  )
}
