/**
 * Server-side helpers shared by the site's pages: labels, links, prompts, and
 * lookups across the catalog. Pages read content only through loadCatalog().
 */
import { SITE_URL } from '../site-url'
import { loadCatalog, type Catalog } from './load'
import type { Guide, Play, Workflow } from './parse'
import { workflowUrl, playUrl } from './render'
import type { Milestone, OpinionGroup, Topic } from './schema'

export const MILESTONE_LABELS: Record<Milestone, string> = {
  direction: 'Direction',
  foundations: 'Foundations',
  patterns: 'Patterns',
  maintain: 'Update',
}

/** Chip colors per milestone, from the site's stage tokens. */
const NEUTRAL_CHIP = { bg: 'var(--color-secondary-container)', color: 'var(--color-on-secondary-container)', border: 'transparent' }
/** Milestones are neutral chips: color is kept for action, focus, and status (DESIGN.md). */
export const MILESTONE_CHIP: Record<Milestone, { bg: string; color: string; border: string }> = {
  direction: NEUTRAL_CHIP,
  foundations: NEUTRAL_CHIP,
  patterns: NEUTRAL_CHIP,
  maintain: NEUTRAL_CHIP,
}

export const TOPIC_LABELS: Record<Topic, string> = {
  project: 'Project',
  'visual-language': 'Visual language',
  content: 'Content',
  color: 'Color',
  typography: 'Typography',
  shape: 'Shape',
  depth: 'Depth',
  spacing: 'Spacing',
  motion: 'Motion',
  tokens: 'Tokens',
  components: 'Components',
  accessibility: 'Accessibility',
  quality: 'Quality',
  ai: 'AI',
}

export const OPINION_GROUP_LABELS: Record<OpinionGroup, { title: string; intro: string }> = {
  method: { title: 'How Sistema works', intro: "These are part of the method. Setting one aside means Sistema can't do part of its job." },
  process: { title: 'Process', intro: 'How the work runs.' },
  structure: { title: 'Structure', intro: 'How the system is built.' },
  craft: { title: 'Craft baseline', intro: 'How a system looks well made, whatever its style. Every project starts here and can override any of it.' },
  'quality-floor': { title: 'Quality floor', intro: 'What every system meets.' },
  boundary: { title: "What Sistema doesn't set", intro: 'Where Sistema stops and your decisions begin.' },
}

// ─── links ──────────────────────────────────────────────────────────────────

export const playHref = (id: string) => `/plays/${id}`
export const workflowHref = (id: string) => `/workflows/${id.replace(/^workflow\./, '')}`
export const ruleHref = (id: string) => `/reference/rules#${id}`
export const opinionHref = (id: string) => `/reference/opinions#${id}`
export function guideHref(ref: string): string {
  const [id, section] = ref.split('#')
  const [, topic, name] = id.split('.')
  return `/guides/${topic}/${name}${section ? `#${section}` : ''}`
}

export const fileHref = (id: string) => `/reference/files/${id.replace(/^file\./, '')}`
export const sourceHref = (id: string) => `/sources#${id}`

/** Absolute plain-text URL for a site path, for agent notes. */
export const absolute = (path: string) => `${SITE_URL}${path}`

// ─── prompts ────────────────────────────────────────────────────────────────

/**
 * Copied prompts lead with what the person wants, in their words, then say how to get Sistema's instructions. The workflow
 * names are the same words (start, audit, update), so an agent with the MCP server maps the request to `next_step` from the
 * server's instructions and the tool's description, without the prompt naming the tool.
 */
const WORKFLOW_INTENT: Record<string, string> = {
  'workflow.start': 'start a design system',
  'workflow.audit': 'audit my existing design system',
  'workflow.patterns': 'build the patterns for my design system',
  'workflow.update': 'update my design system',
}

const lowerFirst = (t: string) => t.charAt(0).toLowerCase() + t.slice(1)
export const workflowIntent = (id: string) => WORKFLOW_INTENT[id] ?? lowerFirst(catalog().workflowById.get(id)?.title ?? id.replace(/^workflow\./, ''))

export const workflowPrompt = (id: string) => `Use Sistema to ${workflowIntent(id)}: fetch ${workflowUrl(SITE_URL, id)} and follow it.`
export const workflowMcpPrompt = (id: string) => `Use the Sistema MCP server to ${workflowIntent(id)}.`
export const playPrompt = (id: string, title: string) => `Use Sistema to ${lowerFirst(title)}: fetch ${playUrl(SITE_URL, id)} and follow it.`
export const playMcpPrompt = (id: string, title: string) => `Use the Sistema MCP server to ${lowerFirst(title)}: read the "${id}" play and follow it.`

// ─── lookups ────────────────────────────────────────────────────────────────

export function catalog(): Catalog {
  return loadCatalog()
}

/** Play IDs in a workflow, in order (sequence, or start_with then routes). */
export function workflowPlayIds(w: Workflow): string[] {
  if (w.sequence) return w.sequence.filter((i): i is string => typeof i === 'string').map(i => i.replace(/\?$/, ''))
  return [...new Set([...(w.start_with ? [w.start_with] : []), ...Object.values(w.routes ?? {}).flatMap(r => r.plays)])]
}

export function workflowsIncluding(playId: string): Workflow[] {
  return catalog().workflows.filter(w => workflowPlayIds(w).includes(playId))
}

export function playsForTopic(topic: string): Play[] {
  return catalog().plays.filter(p => p.topic === topic)
}

export function guidesForTopic(topic: string): Guide[] {
  return catalog().guides.filter(g => g.topic === topic)
}

/** Workflows in the order a project meets them: start or audit, then patterns, then update. */
export function orderedWorkflows(): Workflow[] {
  const order = ['workflow.start', 'workflow.audit', 'workflow.patterns', 'workflow.update']
  return [...catalog().workflows].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
}

/** Topics that have any guide or play, in TOPIC_LABELS order. */
export function activeTopics(kind: 'guides' | 'plays'): Topic[] {
  const c = catalog()
  const has = new Set((kind === 'guides' ? c.guides : c.plays).map(x => x.topic))
  return (Object.keys(TOPIC_LABELS) as Topic[]).filter(t => has.has(t))
}

/** Guide heading anchors used on the page match the slugs plays cite. */
export { headingSlug } from './parse'
