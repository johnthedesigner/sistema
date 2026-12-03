import { describe, expect, it } from 'vitest'
import { NextRequest } from 'next/server'
import { GET, POST } from './route'

const get = async (q: string) => (await GET(new NextRequest(`http://x/api/specimen?${q}`))).json()

describe('specimen API: what the render is', () => {
  it('leads every response with a note that it is a sample, not the person\'s design', async () => {
    for (const body of [await get('accent=%231E6B5C'), await get('accent=%231E6B5C&layout=phone')]) {
      expect(body.notes[0]).toMatch(/sample screen/)
      expect(body.notes[0]).toMatch(/not the person's design/)
    }
  })

  it('still names placeholder fields when content is missing, and drops that note when it is complete', async () => {
    const bare = await get('accent=%231E6B5C')
    expect(bare.placeholder_fields.length).toBeGreaterThan(0)
    expect(bare.notes.some((n: string) => n.includes('placeholder content'))).toBe(true)
    const content = Object.fromEntries(Object.keys(bare.content_fields).map(k => [k, bare.content_fields[k]]))
    const full = await (await POST(new NextRequest('http://x/api/specimen', { method: 'POST', body: JSON.stringify({ accent: '#1E6B5C', content }) }))).json()
    expect(full.placeholder_fields).toEqual([])
    expect(full.notes.some((n: string) => n.includes('placeholder content'))).toBe(false)
    expect(full.notes[0]).toMatch(/sample screen/)
  })
})
