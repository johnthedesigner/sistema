/**
 * Browser side of usage analytics (docs/v2/analytics.md). One visit ID per page
 * session, kept in memory only: nothing is written to cookies or storage, so a
 * visit is never linked to another. PostHog is started with this ID, and copied
 * prompts carry it as `c`. Open the site once with `?internal` to mark your own visits on that device (`?internal=off` to stop).
 */
import posthog from 'posthog-js'
import { SITE_URL } from '@/lib/site-url'
import { withVisitId } from './ids'

let visitId: string | null = null

/** Saved on the device only by someone who opens the site with `?internal` (D51). A setting with no ID: it links no visits. */
export const INTERNAL_KEY = 'sistema-internal'

/**
 * Whether this visit is the owner's own: `?internal` marks it and remembers that on this device, `?internal=off` forgets it,
 * and otherwise the remembered setting applies. Storage can be missing or blocked; then only the URL counts.
 */
export function internalVisit(search: string, storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | undefined): boolean {
  const q = new URLSearchParams(search).get('internal')
  try {
    if (q === 'off') {
      storage?.removeItem(INTERNAL_KEY)
      return false
    }
    if (q !== null) {
      storage?.setItem(INTERNAL_KEY, '1')
      return true
    }
    return storage?.getItem(INTERNAL_KEY) === '1'
  } catch {
    return q !== null && q !== 'off'
  }
}

export function getVisitId(): string {
  if (!visitId) {
    let internal = false
    if (typeof window !== 'undefined') {
      let storage: Storage | undefined
      try {
        storage = window.localStorage
      } catch {
        storage = undefined
      }
      internal = internalVisit(window.location.search, storage)
    }
    visitId = `${internal ? 'internal-' : ''}${crypto.randomUUID()}`
  }
  return visitId
}

export const DEPLOY_ENV = process.env.NEXT_PUBLIC_DEPLOY_ENV ?? 'development'

/** Whether browser events are sent: a key is set, and not local development unless asked. */
export function analyticsEnabled(): boolean {
  return !!process.env.NEXT_PUBLIC_POSTHOG_KEY && (DEPLOY_ENV !== 'development' || process.env.NEXT_PUBLIC_ANALYTICS_SEND_IN_DEV === '1')
}

function send(event: string, properties: Record<string, unknown>) {
  if (!analyticsEnabled() || !posthog.__loaded) return
  posthog.capture(event, properties)
}

/** Copy text with the visit ID added to its Sistema URLs, and record the copy and its mode (a paste-in prompt or an MCP request). */
export function promptForCopy(body: string, id: string, mode: 'prompt' | 'mcp' = 'prompt'): string {
  const c = getVisitId()
  send('prompt_copied', { kind: id.startsWith('workflow.') ? 'workflow' : 'play', id, mode, c })
  return withVisitId(body, c, SITE_URL)
}

/** A suggestion or route in the prompt box was chosen. */
export function trackPromptSelected(kind: string, id: string) {
  send('prompt_selected', { kind, id, c: getVisitId() })
}

const timers = new Map<string, ReturnType<typeof setTimeout>>()
const seen = new Set<string>()

/**
 * A tool page was used. The first call per tool (the page's initial render) is
 * skipped, so only real interaction counts. Debounced, so typing a color sends one event.
 */
export function trackToolPage(tool: string, properties: Record<string, unknown>) {
  if (!seen.has(tool)) {
    seen.add(tool)
    return
  }
  clearTimeout(timers.get(tool))
  timers.set(tool, setTimeout(() => send('tool_page_used', { tool, ...properties }), 1500))
}
