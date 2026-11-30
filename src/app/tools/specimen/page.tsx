import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { SpecimenTool } from '@/components/specimen/SpecimenTool'
import { ToolPage } from '@/components/tools/ToolPage'
import { swatches } from '@/lib/tools/swatches'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = pageMetadata('/tools/specimen', {
  title: 'Specimen',
  description: 'How Sistema shows visual choices on a whole product screen, one choice at a time, with a demonstration you can try.'
})

export default function SpecimenPage() {
  return (
    <ToolPage
      tool="specimen"
      title="Specimen"
      lead="A choice like “how round” or “how panels separate” is hard to judge from a description. The specimen renders a whole product screen from a few visual choices, so you can flip between the options of one choice and see what changes."
      how="The visual direction play renders each question’s options on the page type closest to the product, with the product’s own words, and builds a review page where the person picks. The ramps and contrast checks behind each rendering come from the palette and contrast tools, so what the person approves is what gets built."
      limits={
        <>
          <p className="m-0">It’s a stand-in for your screens, not a preview of them: seven page types, drawn with Sistema’s craft baseline (quiet panels, one featured item, borders only on things you can click or type in). A product with its own UI should also see the choices there.</p>
          <p className="m-0">Each choice has a few set options, and the typefaces are six open fonts. A product with its own typeface or an in-between radius gets it from the play, not the specimen.</p>
          <p className="m-0">Desktop pages are drawn at 1280 wide and the phone app at 390, each a single fixed screen: how a desktop page reflows on a phone isn’t shown. The <Link href="/guides/visual-language/overview" className="text-link">visual language guide</Link> covers the choices themselves.</p>
        </>
      }
      request={`POST ${SITE_URL}/api/specimen\n{"layout": "operations", "accent": "#1E6B5C", "presence": "quiet", "radius": "8", "separation": "tone", "theme": "light"}`}
    >
      <SpecimenTool accents={swatches([['teal', 700], ['blue', 600], ['violet', 600], ['green', 700], ['orange', 600], ['rose', 600], ['slate', 700]])} />
    </ToolPage>
  )
}
