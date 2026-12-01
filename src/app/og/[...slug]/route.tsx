/**
 * Share cards (D52): /og/card.png for the home page, /og/<page path>/card.png for every other page. All are drawn at
 * build time; pageMetadata (src/lib/metadata.ts) points each page's share tags here.
 */
import { shareCards } from '@/lib/share/cards'
import { renderCard } from '@/lib/share/render'

export const dynamic = 'force-static'
export const dynamicParams = false

const slugOf = (path: string) => [...path.split('/').filter(Boolean), 'card.png']

export function generateStaticParams() {
  return shareCards().map(c => ({ slug: slugOf(c.path) }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const slug = (await params).slug
  const card = shareCards().find(c => slugOf(c.path).join('/') === slug.join('/'))
  if (!card) return new Response('Not found', { status: 404 })
  return renderCard(card)
}
