import { describe, expect, it } from 'vitest'
import { NextRequest } from 'next/server'
import { GET, POST } from './route'

const files = {
  'palette.json': { palette: { blue: { '600': { $type: 'color', $value: '#1F5FD1' } } }, space: { '4': { $type: 'dimension', $value: '1rem' } } },
  'color.json': { color: { primary: { $type: 'color', $value: '{palette.blue.600}' } } },
}

describe('/api/figma', () => {
  it('answers GET and POST with the same result', async () => {
    const get = await GET(new NextRequest(`http://x/api/figma?files=${encodeURIComponent(JSON.stringify(files))}&rem=10`)).json()
    const post = await (await POST(new NextRequest('http://x/api/figma', { method: 'POST', body: JSON.stringify({ files, rem: 10 }) }))).json()
    expect(get).toEqual(post)
    expect(get.files['Primitives/Value.tokens.json'].space['4'].$value).toEqual({ value: 10, unit: 'px' })
    expect(get.collections.map((c: { name: string }) => c.name)).toEqual(['Primitives', 'Roles'])
  })

  it('names the base mode when asked', async () => {
    const r = await (await POST(new NextRequest('http://x/api/figma', { method: 'POST', body: JSON.stringify({ files, base_mode: 'Day' }) }))).json()
    expect(r.collections[1].modes[0]).toEqual({ name: 'Day', file: 'Roles/Day.tokens.json' })
  })

  it('rejects bad input with an example', async () => {
    for (const body of [{}, { files: [] }, { files, rem: 0 }, { files, base_mode: '<x>' }]) {
      const res = await POST(new NextRequest('http://x/api/figma', { method: 'POST', body: JSON.stringify(body) }))
      expect(res.status).toBe(400)
      expect((await res.json()).example).toContain('/api/figma?files=')
    }
  })
})

describe('/api/figma output=setup', () => {
  it('answers GET and POST with the same setup steps', async () => {
    const q = `files=${encodeURIComponent(JSON.stringify(files))}&output=setup&primitives=hidden&adopt=true`
    const get = await GET(new NextRequest(`http://x/api/figma?${q}`)).json()
    const post = await (await POST(new NextRequest('http://x/api/figma', { method: 'POST', body: JSON.stringify({ files, output: 'setup', primitives: 'hidden', adopt: true }) }))).json()
    expect(get).toEqual(post)
    expect(get.steps.length).toBe(1)
    expect(get.plan.code).toContain('"adopt":true')
    expect(get.files).toBeUndefined()
  })

  it('rejects unknown options with an example', async () => {
    for (const extra of [{ output: 'zip' }, { primitives: 'some' }, { adopt: 'maybe' }]) {
      const res = await POST(new NextRequest('http://x/api/figma', { method: 'POST', body: JSON.stringify({ files, ...extra }) }))
      expect(res.status).toBe(400)
    }
  })
})
