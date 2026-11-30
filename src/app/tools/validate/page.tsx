import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { ToolPage } from '@/components/tools/ToolPage'
import { TokenValidator } from '@/components/tools/TokenValidator'
import { siteTokenFiles, standardOptions } from '@/lib/tools/example-tokens'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = pageMetadata('/tools/validate', {
  title: 'Token validator',
  description: 'How Sistema checks token files against its rules before they are compiled, with a demonstration you can try on your own files.'
})

export default function ValidatePage() {
  return (
    <ToolPage
      tool="validate"
      title="Token validator"
      lead="Token files drift: an alias points at nothing, a role goes missing, a dark theme quietly fails contrast. The validator checks every file against Sistema’s rules for the standard you chose, so problems are caught before anything is compiled."
      how="The pipeline and color plays send every file in tokens/src/ before compiling. Blocking failures stop the build until they’re fixed; advisory ones are reported to the person. It checks the DTCG format and aliases, the required color roles, contrast for every pair the roles imply in every theme, mode files, dark surface steps, visible states, line heights, and the spacing scale."
      limits={
        <>
          <p className="m-0">Colors may be strings or DTCG color objects, in any of the format’s color spaces; colors outside sRGB are mapped into it. Modes are files named for the mode (<code className="font-mono text-code">color.dark.json</code>) or folders named for it (<code className="font-mono text-code">dark/color.json</code>). Modes kept in <code className="font-mono text-code">$extensions</code> aren’t read.</p>
          <p className="m-0">The role, contrast, and state checks need color roles named <code className="font-mono text-code">color.&lt;role&gt;</code> from Sistema’s role list. Files named another way get the format, alias, and mode checks, and the rest say they weren’t run instead of failing. The <Link href="/guides/color/architecture#pairs-to-check" className="text-link">color guide</Link> lists the pairs it derives from the roles.</p>
          <p className="m-0">It checks tokens, not the interface: a component that uses the wrong role passes here. The review play looks at the screens.</p>
        </>
      }
      request={`POST ${SITE_URL}/api/validate\n{"files": {"color.json": {...}, "color.dark.json": {...}, "palette.json": {...}}, "standard": "wcag-2.2 AA"}`}
    >
      <TokenValidator example={siteTokenFiles()} standards={standardOptions()} />
    </ToolPage>
  )
}
