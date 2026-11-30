import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import { PaletteControls } from '@/components/palette/PaletteControls'
import { PaletteDemo } from '@/components/palette/PaletteDemo'
import { ToolPage } from '@/components/tools/ToolPage'
import { swatches } from '@/lib/tools/swatches'
import type { PaletteResult } from '@/lib/palette-format'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = pageMetadata('/tools/palette', {
  title: 'Palette generator',
  description: 'How Sistema turns a seed color into a 19-stop ramp where each stop number means the same contrast in every hue, with a demonstration and a prepared library.'
})

function loadLibrary(): Record<string, PaletteResult> {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', 'palettes', 'library.json'), 'utf-8'))
}

export default function PalettePage() {
  return (
    <ToolPage
      tool="palette"
      title="Palette generator"
      lead="A palette turns one color into a ramp of lighter and darker stops. Sistema places every stop by its contrast with white, so blue 600 and green 600 behave the same with text, and a pair that passes in one hue passes in all of them."
      how="The color plays send the product’s seed colors (brand, accent, neutral, and status colors) in one request. The tool returns a ramp for each, and the play maps roles such as primary and on-surface onto stops, then checks every pair with the contrast tool."
      limits={
        <>
          <p className="m-0">By default the seed sets the hue and how colorful the ramp is, and the stops fall on the contrast curve, so the seed itself usually lands between two stops. To keep a brand color exactly, anchor it: it becomes its nearest stop and the three stops on each side ease toward it. The ramp is a little less even, so anchor only colors that must stay.</p>
          <p className="m-0">Every ramp has the same 19 stops, from 50 to 950. Fewer or more steps, or a different curve, aren’t offered; the <Link href="/guides/color/palette-generation" className="text-link">palette guide</Link> explains the curve.</p>
          <p className="m-0">Colors are kept inside sRGB, so every stop shows the same on any screen. Wide-gamut (P3) colors aren’t generated.</p>
        </>
      }
      request={`POST ${SITE_URL}/api/palette\n{"colors": {"primary": "#1163D8", "neutral": "#6B7280"}, "anchor": ["primary"]}`}
      more={{
        id: 'library',
        title: 'The palette library',
        lead: 'Twenty-two families made with the same rules, ready to use as they are or as a starting point. Click a swatch to copy its hex, or export a family.',
        content: <PaletteControls library={loadLibrary()} />,
      }}
    >
      <PaletteDemo seeds={swatches([['blue', 550], ['violet', 500], ['teal', 500], ['green', 500], ['amber', 400], ['orange', 500], ['red', 500], ['slate', 500]])} />
    </ToolPage>
  )
}
