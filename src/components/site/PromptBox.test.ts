import { describe, expect, it } from 'vitest'
import { changedSpan } from './PromptBox'

const changed = (a: string, b: string) => {
  const s = changedSpan(a, b)
  return s ? b.slice(s.start, s.end) : null
}

describe('changedSpan', () => {
  it('finds the words a choice replaced', () => {
    expect(changed('Fetch https://x/raw/workflows/start and follow it.', 'Fetch https://x/raw/workflows/audit and follow it.')).toBe('audit')
  })
  it('widens a partial match to the whole word', () => {
    expect(changed('Use the Sistema MCP server to start a design system.', 'Use the Sistema MCP server to update my design system.')).toBe('update my')
  })
  it('covers an added line', () => {
    expect(changed('Fetch it.', 'Fetch it.\nAdd dark mode.')).toBe('\nAdd dark mode.')
  })
  it('is null when nothing changed', () => {
    expect(changedSpan('same', 'same')).toBeNull()
  })
})
