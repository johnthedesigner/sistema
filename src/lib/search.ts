// Shared types and client-safe scoring function.
// Server-only index builder lives in search-builder.ts.

export type SearchEntryType = 'workflow' | 'play' | 'guide' | 'opinion' | 'rule' | 'file' | 'source' | 'tool'

export interface SearchEntry {
  type: SearchEntryType
  title: string
  slug: string
  href: string
  tags: string[]
  description: string
  meta: string
}

export function scoreEntry(entry: SearchEntry, query: string): number {
  const q = query.toLowerCase().trim()
  if (!q) return 0

  const title = entry.title.toLowerCase()
  const slug = entry.slug.toLowerCase()
  const desc = entry.description.toLowerCase()
  const meta = entry.meta.toLowerCase()
  const tags = entry.tags.map(t => t.toLowerCase())
  const slugQuery = q.replace(/\s+/g, '-')

  if (title === q) return 100
  if (title.startsWith(q)) return 90
  if (title.includes(q)) return 70
  if (slug === slugQuery) return 65
  if (slug.startsWith(slugQuery)) return 60
  if (slug.includes(slugQuery)) return 55
  if (tags.some(t => t === q)) return 50
  if (tags.some(t => t.includes(q))) return 45
  if (meta.includes(q)) return 40
  if (desc.includes(q)) return 30
  return wordScore([title, slug, tags.join(' '), meta, desc], q)
}

/**
 * When the whole query isn't in any field, match it word by word: every word
 * must start a word somewhere ("palette generator" finds the Palette generator,
 * "dark tool" finds Dark mode mapping). Scores sit below whole-phrase matches,
 * higher when the words are in the title.
 */
const FIELD_SCORES = [28, 24, 22, 20, 18] // title, slug, tags, meta, description

function wordScore(fields: string[], q: string): number {
  const words = q.split(/[\s-]+/).filter(Boolean)
  if (words.length < 2) return 0
  let total = 0
  for (const w of words) {
    const re = new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)
    const best = fields.findIndex(f => re.test(f))
    if (best === -1) return 0
    total += FIELD_SCORES[best]
  }
  return Math.round(total / words.length)
}
