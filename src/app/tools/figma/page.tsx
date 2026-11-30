import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { ToolPage } from '@/components/tools/ToolPage'
import { FigmaExporter } from '@/components/tools/FigmaExporter'
import { siteTokenFiles } from '@/lib/tools/example-tokens'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = pageMetadata('/tools/figma', {
  title: 'Figma export',
  description: 'How Sistema sends a project’s tokens to Figma as variables, with roles linked to primitives and each theme as a mode, and a demonstration you can try.'
})

export default function FigmaPage() {
  return (
    <ToolPage
      tool="figma"
      title="Figma export"
      lead="Designers can use the same tokens as the code. The export turns a project’s token files into the files Figma’s own variable import reads: primitives in one collection, roles in another, linked to the primitives they name, with each theme as a mode."
      how={<>When a team designs in Figma, the token pipeline play writes these files under tokens/figma/ after compiling, so they regenerate with the tokens. Then the Figma setup play puts the tokens into the team’s file. With Figma’s MCP server connected, it asks the export for the same conversion as setup code, which the agent runs in the file: it adds scopes, code syntax, descriptions, and effect styles for shadows, updates instead of adding copies on a rerun, and checks the result. Without the server, the person imports these files. The repo stays the source; changes go to Figma, never back. <Link href="/guides/tokens/architecture#tokens-in-figma" className="text-link">The tokens guide</Link> covers both ways in.</>}
      limits={
        <>
          <p className="m-0">Figma imports these files on its Professional plan and up, with no plugin or account token. Roles find their primitives by the collection’s name, so that collection must be named Primitives. Setting up directly needs the same plans and a Full seat, and links roles to primitives by the variables themselves.</p>
          <p className="m-0">Figma numbers are pixels and seconds, so rem and milliseconds are converted (16px per rem unless the request says otherwise), and a font stack becomes its first family. Typography roles become separate family, size, weight, line height, and letter spacing variables.</p>
          <p className="m-0">Shadows, gradients, borders, transitions, and easing curves have no Figma variable type. They’re listed as not carried. The direct setup can make shadows into effect styles; the rest become Figma styles by hand. It’s one way: changes made in Figma don’t come back to the repo.</p>
        </>
      }
      request={`POST ${SITE_URL}/api/figma\n{"files": {"palette.json": {...}, "color.json": {...}, "color.dark.json": {...}, "typography.json": {...}}}`}
    >
      <FigmaExporter example={siteTokenFiles()} />
    </ToolPage>
  )
}
