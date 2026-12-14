import { describe, expect, it } from 'vitest'
import { loadCatalog } from '@/lib/content/load'
import { buildJourney, journeyItems } from '.'
import { FINISHED, STORY, filesOf, homeStory } from './story'
import { WORLD_ITEMS } from '@/components/world/world.js'

const catalog = loadCatalog()
const items = journeyItems(buildJourney(catalog, 'start'))

describe('the home page story', () => {
  it('has words for every step of Start and for each approval', () => {
    const start = items.filter(i => (i.type === 'task' ? i.milestone !== 'patterns' : i.id !== 'components-approved'))
    for (const i of start) expect(STORY[i.type === 'task' ? i.playId : i.id], i.key).toBeDefined()
  })
  it('has no words for a step the workflows don’t have', () => {
    const ids = new Set(items.map(i => (i.type === 'task' ? i.playId : i.id)))
    for (const id of Object.keys(STORY)) expect(ids.has(id), id).toBe(true)
  })
  it('follows the journey’s order, ends Start before Patterns, and labels approvals and optional steps', () => {
    const s = homeStory(catalog)
    const keys = s.map(x => x.key)
    expect(keys.indexOf(FINISHED.key)).toBe(keys.indexOf('gate:foundations-approved') + 1)
    expect(s.at(-1)!.title).toBe(STORY['components.scaffold-core'].title)
    expect(s.filter(x => x.label === 'Your approval').map(x => x.key)).toEqual(['gate:direction-approved', 'gate:foundations-approved'])
    expect(s.find(x => x.key.endsWith('content.voice-and-tone'))!.label).toBe('Optional')
    expect(s.find(x => x.key.endsWith('color.scheme'))!.label).toBeUndefined()
  })
  it('lists the files each step writes, from its contract', () => {
    const color = homeStory(catalog).find(x => x.key.endsWith('color.scheme'))!
    expect(color.files).toEqual(['tokens/src/palette.json', 'tokens/src/color.json', 'tokens/src/color.dark.json'])
    expect(filesOf(['DESIGN.md', 'DESIGN.md', 'project:theme'])).toEqual(['DESIGN.md'])
  })
  it('shows every step in the scene, in the scene’s order, and every scene item has a step', () => {
    const scenes = homeStory(catalog).map(x => x.scene)
    expect(scenes).toEqual(WORLD_ITEMS)
  })
})
