import { describe, expect, it } from 'vitest'
import { INTERNAL_KEY, internalVisit } from './browser'

function memoryStorage(initial: Record<string, string> = {}) {
  const m = new Map(Object.entries(initial))
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), m }
}

describe('internalVisit', () => {
  it('marks and remembers a visit opened with ?internal', () => {
    const s = memoryStorage()
    expect(internalVisit('?internal', s)).toBe(true)
    expect(s.m.get(INTERNAL_KEY)).toBe('1')
    expect(internalVisit('', s)).toBe(true)
  })
  it('forgets it with ?internal=off', () => {
    const s = memoryStorage({ [INTERNAL_KEY]: '1' })
    expect(internalVisit('?internal=off', s)).toBe(false)
    expect(s.m.has(INTERNAL_KEY)).toBe(false)
    expect(internalVisit('', s)).toBe(false)
  })
  it('stores nothing for an ordinary visit', () => {
    const s = memoryStorage()
    expect(internalVisit('?q=palette', s)).toBe(false)
    expect(s.m.size).toBe(0)
  })
  it('falls back to the URL when storage is missing or blocked', () => {
    const blocked = { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') }, removeItem: () => { throw new Error('blocked') } }
    expect(internalVisit('?internal', blocked)).toBe(true)
    expect(internalVisit('', blocked)).toBe(false)
    expect(internalVisit('?internal', undefined)).toBe(true)
  })
})
