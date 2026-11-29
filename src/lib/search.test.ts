import { describe, expect, it } from 'vitest'
import { TOOLS } from './content/schema'
import { scoreEntry, type SearchEntry } from './search'
import { buildSearchIndex } from './search-builder'
import { TOOL_PAGES } from './tools/pages'

const index = buildSearchIndex()
const top = (q: string, n = 10) =>
  index.map(e => ({ e, s: scoreEntry(e, q) })).filter(r => r.s > 0).sort((a, b) => b.s - a.s).slice(0, n).map(r => r.e)

describe('site search', () => {
  it('lists every tool, with the title its page uses', () => {
    expect(TOOL_PAGES.map(t => t.name).sort()).toEqual([...TOOLS].sort())
    const tools = index.filter(e => e.type === 'tool')
    expect(tools.map(e => e.title).sort()).toEqual(TOOL_PAGES.map(t => t.title).sort())
  })

  it('finds a tool by a multi-word name, in any word order', () => {
    expect(top('palette generator')[0].href).toBe('/tools/palette')
    expect(top('generator palette')[0].href).toBe('/tools/palette')
    expect(top('figma export')[0].href).toBe('/tools/figma')
    expect(top('dark mode').map(e => e.href)).toContain('/tools/dark-mode')
  })

  it('matches words at the start of a word, anywhere in the entry', () => {
    const e: SearchEntry = { type: 'guide', title: 'Color roles', slug: 'guide.color.roles', href: '/x', tags: [], description: 'How surfaces and text pair up', meta: 'Color' }
    expect(scoreEntry(e, 'surface pair')).toBeGreaterThan(0)
    expect(scoreEntry(e, 'urface pair')).toBe(0)
    expect(scoreEntry(e, 'color nothing')).toBe(0)
  })

  it('ranks a whole-phrase match above a word-by-word one', () => {
    const phrase: SearchEntry = { type: 'guide', title: 'Something', slug: 's', href: '/a', tags: [], description: 'about type scale steps', meta: '' }
    const words: SearchEntry = { type: 'guide', title: 'Scale of type', slug: 't', href: '/b', tags: [], description: '', meta: '' }
    expect(scoreEntry(phrase, 'type scale')).toBeGreaterThan(scoreEntry(words, 'type scale'))
  })
})
