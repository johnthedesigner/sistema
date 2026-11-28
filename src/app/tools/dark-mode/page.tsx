import type { Metadata } from 'next'
import Link from 'next/link'
import { ToolPage } from '@/components/tools/ToolPage'
import { DarkModeMapper } from '@/components/tools/DarkModeMapper'
import { siteTokenFiles, standardOptions } from '@/lib/tools/example-tokens'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = {
  title: 'Dark mode mapping',
  description: 'How Sistema proposes a dark theme from light color roles, with every pair checked in both themes, and a demonstration you can try.',
  robots: { index: false, follow: false },
}

export default function DarkModePage() {
  return (
    <ToolPage
      tool="dark_mode"
      title="Dark mode mapping"
      lead="A dark theme isn’t the light one inverted. Surfaces step up one stop at a time from the dark end, text and fills take the mirrored stop, and brand surfaces keep theirs. The tool proposes that mapping from your light roles and checks every pair in both themes."
      how={<>The color scheme play sends the light theme’s color.json and the palette it points to. It writes the proposed color.dark.json, moves any failing pair to the nearest stop that passes, and shows the person both themes, following <Link href="/guides/color/architecture#stops-in-a-dark-theme" className="text-link">the color guide</Link>.</>}
      limits={
        <>
          <p className="m-0">It reads a light theme built on ramps: roles that point to stops from 50 to 950 in steps of 50, named with Sistema’s roles. Values not on a ramp are kept as they are, so choose those by hand.</p>
          <p className="m-0">Surfaces step only for Sistema’s surface names (surface, surface-raised, and so on); every other role mirrors. A stop the ramp doesn’t have gets no value or check.</p>
          <p className="m-0">It’s a starting point. The numbers say what passes; which of the passing stops looks right is still a choice made by eye.</p>
        </>
      }
      request={`POST ${SITE_URL}/api/dark-mode\n{"files": {"color.json": {...}, "palette.json": {...}}, "standard": "wcag-2.2 AA"}`}
    >
      <DarkModeMapper example={siteTokenFiles(['color.json', 'palette.json'])} standards={standardOptions()} />
    </ToolPage>
  )
}
