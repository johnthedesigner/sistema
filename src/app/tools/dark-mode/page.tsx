import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { ToolPage } from '@/components/tools/ToolPage'
import { DarkModeMapper } from '@/components/tools/DarkModeMapper'
import { siteTokenFiles, standardOptions } from '@/lib/tools/example-tokens'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = pageMetadata('/tools/dark-mode', {
  title: 'Dark mode mapping',
  description: 'How Sistema proposes a dark theme from light color roles, with every pair checked in both themes, and a demonstration you can try.'
})

export default function DarkModePage() {
  return (
    <ToolPage
      tool="dark_mode"
      title="Dark mode mapping"
      lead="A dark theme isn’t the light one inverted. Surfaces step up one stop at a time from the dark end, text and fills take the mirrored stop, and brand surfaces keep theirs. The tool proposes that mapping from your light roles and checks every pair in both themes."
      how={<>The color scheme play sends the light theme’s color.json and the palette it points to. It writes the proposed color.dark.json, moves any failing pair to the nearest stop that passes, and shows the person both themes, following <Link href="/guides/color/architecture#stops-in-a-dark-theme" className="text-link">the color guide</Link>.</>}
      limits={
        <>
          <p className="m-0">It maps a light theme built on ramps: roles that point to stops, on Sistema’s 19-stop ramps or 11-stop ones like Tailwind’s, as strings or DTCG color objects. A stop the ramp doesn’t have takes the nearest one it has, and the notes say which. When most roles are fixed colors, it says so and stops: there’s nothing to step.</p>
          <p className="m-0">Surfaces step for Sistema’s surface names. Roles named another way mirror like text unless the request says which surface each one is (<code className="font-mono text-code">{'"surfaces": {"bg-card": "surface-raised"}'}</code>). Values not on a ramp are kept as they are, so choose those by hand.</p>
          <p className="m-0">It’s a starting point. The numbers say what passes; which of the passing stops looks right is still a choice made by eye.</p>
        </>
      }
      request={`POST ${SITE_URL}/api/dark-mode\n{"files": {"color.json": {...}, "palette.json": {...}}, "standard": "wcag-2.2 AA"}`}
    >
      <DarkModeMapper example={siteTokenFiles(['color.json', 'palette.json'])} standards={standardOptions()} />
    </ToolPage>
  )
}
