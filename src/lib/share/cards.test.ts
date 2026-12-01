import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { KIND_ICONS, TOOL_ICONS, TOPIC_ICONS } from '@/components/site/icons'
import { PAGES, shareImagePath } from '@/lib/metadata'
import { SHARE_KIND_ICONS, SHARE_TOOL_ICONS, SHARE_TOPIC_ICONS, shareCards } from './cards'
import { clip, titleSize } from './render'

/** lucide's file name for a component: PascalCase to kebab-case. */
const file = (c: { displayName?: string }) => c.displayName!.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

describe('share cards', () => {
  it('use the same icons as the site', () => {
    for (const [t, Icon] of Object.entries(TOPIC_ICONS)) expect(SHARE_TOPIC_ICONS[t as keyof typeof SHARE_TOPIC_ICONS], t).toBe(file(Icon))
    for (const [t, Icon] of Object.entries(TOOL_ICONS)) expect(SHARE_TOOL_ICONS[t as keyof typeof SHARE_TOOL_ICONS], t).toBe(file(Icon))
    for (const [k, name] of Object.entries(SHARE_KIND_ICONS)) expect(name, k).toBe(file(KIND_ICONS[k as keyof typeof KIND_ICONS]))
  })

  it('name icons that lucide-static draws', () => {
    for (const c of shareCards()) if (c.badge) expect(fs.existsSync(`node_modules/lucide-static/icons/${c.badge.icon}.svg`), c.badge.icon).toBe(true)
  })

  it('cover every static page once, and only the home page has no badge', () => {
    const cards = shareCards()
    expect(new Set(cards.map(c => c.path)).size).toBe(cards.length)
    for (const path of Object.keys(PAGES)) expect(cards.some(c => c.path === path), path).toBe(true)
    expect(cards.filter(c => !c.badge).map(c => c.path)).toEqual(['/'])
  })

  it('serve the home card at /og/card.png and the rest under their path', () => {
    expect(shareImagePath('/')).toBe('/og/card.png')
    expect(shareImagePath('/plays/color.scheme')).toBe('/og/plays/color.scheme/card.png')
  })
})

describe('card text', () => {
  it('clips at a word, with an ellipsis, and strips code marks', () => {
    expect(clip('Short `code` text.', 66)).toBe('Short code text.')
    const long = clip('Build primitive ramps with the palette tool, assign every semantic color role, and verify every pair.', 66)
    expect(long.length).toBeLessThanOrEqual(66)
    expect(long.endsWith('…')).toBe(true)
    expect(long).not.toMatch(/\s…$/)
  })

  it('steps the title down until it fits two lines', () => {
    expect(titleSize('Color')).toBe(80)
    expect(titleSize('Generate the color scheme')).toBe(80)
    expect(titleSize('Change an approved decision')).toBeLessThan(80)
    expect(titleSize('A very long title that cannot possibly fit on two lines at any of the sizes')).toBe(56)
  })
})
