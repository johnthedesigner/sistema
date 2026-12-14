import { describe, expect, it } from 'vitest'
import { loadCatalog } from '@/lib/content/load'
import { ROUTE_GROUPS } from './routes'

describe('Maintain route groups', () => {
  it('put every route of the update workflow in exactly one group, and name no route it lacks', () => {
    const routes = Object.keys(loadCatalog().workflowById.get('workflow.update')!.routes ?? {}).sort()
    const grouped = ROUTE_GROUPS.flatMap(g => g.routes)
    expect([...grouped].sort()).toEqual(routes)
    expect(new Set(grouped).size).toBe(grouped.length)
  })
})
