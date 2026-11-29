import { describe, expect, it } from 'vitest'
import { NextRequest } from 'next/server'
import { POST } from './route'
import { nearestStop } from '@/lib/tools/dark-mode'

const post = (body: unknown) =>
  POST(new NextRequest('http://x/api/dark-mode', { method: 'POST', body: JSON.stringify(body), headers: { 'content-type': 'application/json' } }))

const srgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return { colorSpace: 'srgb', components: [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] }
}
// An 11-stop ramp, as Tailwind writes it, with colors as DTCG objects.
const TAILWIND_GRAY: Record<string, string> = { 50: '#F9FAFB', 100: '#F3F4F6', 200: '#E5E7EB', 300: '#D1D5DB', 400: '#9CA3AF', 500: '#6B7280', 600: '#4B5563', 700: '#374151', 800: '#1F2937', 900: '#111827', 950: '#030712' }
const palette = { palette: { $type: 'color', gray: Object.fromEntries(Object.entries(TAILWIND_GRAY).map(([k, v]) => [k, { $value: srgb(v) }])), white: { $value: srgb('#FFFFFF') } } }

describe('/api/dark-mode', () => {
  it('picks the nearest stop, the lighter one on a tie', () => {
    expect(nearestStop([50, 100, 200, 800, 900, 950], 850)).toBe(800)
    expect(nearestStop([50, 100, 200], 250)).toBe(200)
    expect(nearestStop([], 850)).toBeUndefined()
  })

  it('maps an 11-stop ramp with object colors, using the nearest stop it has and saying so', async () => {
    const res = await post({
      files: {
        'palette.json': palette,
        'color.json': { color: { $type: 'color', surface: { $value: '{palette.gray.50}' }, 'surface-raised': { $value: '{palette.white}' }, 'surface-featured': { $value: '{palette.white}' }, 'on-surface': { $value: '{palette.gray.900}' } } },
      },
    })
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.roles['surface-featured'].dark).toBe('gray.800')
    expect(body.roles['on-surface'].dark).toBe('gray.100')
    expect(body.roles.surface.hex.dark).toBe('#030712')
    expect(body.notes.join(' ')).toMatch(/nearest stop/)
  })

  it('steps roles named another way as surfaces when told which they are', async () => {
    const roles = { 'bg-page': 'gray.50', 'bg-card': 'white', 'on-surface': 'gray.900' }
    const plain = await (await post({ roles, palette })).json()
    expect(plain.roles['bg-card'].how).toBe('mirrored')
    expect(plain.notes.join(' ')).toMatch(/surfaces/)
    const mapped = await (await post({ roles, palette, surfaces: { 'bg-page': 'surface', 'bg-card': 'surface-raised' } })).json()
    expect(mapped.roles['bg-card']).toMatchObject({ dark: 'gray.900', how: 'surface step' })
    expect(mapped.roles['bg-page'].dark).toBe('gray.950')
    expect((await post({ roles, palette, surfaces: { 'bg-card': 'card' } })).status).toBe(400)
  })

  it('refuses, with the reason, when most roles are fixed colors', async () => {
    const res = await post({ roles: { surface: '#FFFFFF', 'surface-raised': '#FAFAFA', 'on-surface': '#111111', primary: 'gray.600' }, palette })
    expect(res.status).toBe(400)
    expect((await res.json()).error).toMatch(/built on ramps/)
  })
})
