import type { Metadata } from 'next'
import Link from 'next/link'
import { ToolPage } from '@/components/tools/ToolPage'
import { FigmaExporter } from '@/components/tools/FigmaExporter'
import { siteTokenFiles } from '@/lib/tools/example-tokens'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = {
  title: 'Figma export',
  description: 'How Sistema sends a project’s tokens to Figma as variables, with roles linked to primitives and each theme as a mode, and a demonstration you can try.',
  robots: { index: false, follow: false },
}

export default function FigmaPage() {
  return (
    <ToolPage
      tool="figma"
      title="Figma export"
      lead="Designers can use the same tokens as the code. The export turns a project’s token files into the files Figma’s own variable import reads: primitives in one collection, roles in another, linked to the primitives they name, with each theme as a mode."
      how={<>When a team designs in Figma, the token pipeline play sends every token file to the export after compiling, and writes the files under tokens/figma/ so they regenerate with the tokens. The repo stays the source; changes go to Figma, never back. <Link href="/guides/tokens/architecture#tokens-in-figma" className="text-link">The tokens guide</Link> covers importing and Figma’s MCP server.</>}
      limits={
        <>
          <p className="m-0">Figma imports these files on its Professional plan and up, with no plugin or account token. Figma names a new collection “Collection 1”, so the primitives collection has to be renamed Primitives before the roles are imported: roles find it by that name.</p>
          <p className="m-0">Figma numbers are pixels and seconds, so rem and milliseconds are converted (16px per rem unless the request says otherwise), and a font stack becomes its first family. Typography roles become separate family, size, weight, line height, and letter spacing variables.</p>
          <p className="m-0">Shadows, gradients, borders, transitions, and easing curves have no Figma variable type. They’re listed as not carried, so they can become Figma styles by hand. It’s one way: changes made in Figma don’t come back to the repo.</p>
        </>
      }
      request={`POST ${SITE_URL}/api/figma\n{"files": {"palette.json": {...}, "color.json": {...}, "color.dark.json": {...}, "typography.json": {...}}}`}
    >
      <FigmaExporter example={siteTokenFiles()} />
    </ToolPage>
  )
}
