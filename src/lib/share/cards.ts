/**
 * Every page's share card (D52): its path, title, description, and the badge that names what it is. The badge's
 * color is the page's site section (as KindBadge), its icon the topic's, tool's, or kind's (as on the site). The home
 * page has no badge: its card leads with the logo. Server-only: it reads the catalog.
 *
 * Icons are named by their lucide file (lucide-static draws them; the site's lucide-react components are client-only
 * on the server). The names mirror src/components/site/icons.tsx, and a test checks they match.
 */
import type { Topic, ToolName } from '@/lib/content/schema'
import { catalog, TOPIC_LABELS } from '@/lib/content/site'
import { PAGES, type StaticPath } from '@/lib/metadata'
import { TOOL_PAGES } from '@/lib/tools/pages'

export type Section = 'start' | 'plays' | 'guides' | 'tools' | 'reference'

export interface ShareCard {
  path: string
  title: string
  description: string
  badge?: { label: string; section: Section; icon: string }
}

export const SHARE_TOPIC_ICONS: Record<Topic, string> = {
  project: 'clipboard-list', 'visual-language': 'eye', content: 'message-square-text', color: 'palette', typography: 'type',
  shape: 'shapes', depth: 'layers', spacing: 'ruler', motion: 'waves-horizontal', tokens: 'braces', components: 'component',
  accessibility: 'accessibility', quality: 'badge-check', ai: 'bot',
}
export const SHARE_KIND_ICONS = { play: 'play', workflow: 'workflow', guide: 'book-open', file: 'file-text', source: 'library', tool: 'wrench' } as const
export const SHARE_TOOL_ICONS: Record<ToolName, string> = {
  palette: 'palette', contrast: 'contrast', type_scale: 'type', specimen: 'layout-template', validate: 'shield-check', dark_mode: 'moon', figma: 'arrow-right-left',
}

/** A static page's badge, from where it sits in the site. */
function staticBadge(path: string): ShareCard['badge'] {
  const tool = TOOL_PAGES.find(t => t.href === path)
  if (tool) return { label: 'Tool', section: 'tools', icon: SHARE_TOOL_ICONS[tool.name] }
  if (path === '/') return undefined
  if (path === '/plays') return { label: 'Plays', section: 'plays', icon: SHARE_KIND_ICONS.play }
  if (path === '/guides') return { label: 'Guides', section: 'guides', icon: SHARE_KIND_ICONS.guide }
  if (path === '/tools') return { label: 'Tools', section: 'tools', icon: SHARE_KIND_ICONS.tool }
  if (path.startsWith('/reference') || path === '/sources') return { label: 'Reference', section: 'reference', icon: SHARE_KIND_ICONS.source }
  if (path === '/workflows') return { label: 'Workflows', section: 'start', icon: SHARE_KIND_ICONS.workflow }
  if (path === '/start' || path === '/upgrade' || path === '/maintain') return { label: 'Workflow', section: 'start', icon: SHARE_KIND_ICONS.workflow }
  if (path === '/examples/relay') return { label: 'Example project', section: 'guides', icon: SHARE_KIND_ICONS.guide }
  if (path === '/about') return { label: 'About', section: 'reference', icon: 'info' }
  if (path === '/privacy') return { label: 'Privacy', section: 'reference', icon: 'shield-check' }
  return { label: 'Get started', section: 'start', icon: 'compass' }
}

export function shareCards(): ShareCard[] {
  const c = catalog()
  return [
    ...(Object.keys(PAGES) as StaticPath[]).map(path => ({ path, title: PAGES[path].title, description: PAGES[path].description, badge: staticBadge(path) })),
    ...c.plays.map(p => ({ path: `/plays/${p.id}`, title: p.title, description: p.description, badge: { label: `${TOPIC_LABELS[p.topic]} play`, section: 'plays' as const, icon: SHARE_TOPIC_ICONS[p.topic] } })),
    ...c.guides.map(g => ({ path: `/guides/${g.topic}/${g.id.split('.')[2]}`, title: g.title, description: g.description, badge: { label: `${TOPIC_LABELS[g.topic]} guide`, section: 'guides' as const, icon: SHARE_TOPIC_ICONS[g.topic] } })),
    ...c.workflows.map(w => ({ path: `/workflows/${w.id.replace(/^workflow\./, '')}`, title: w.title, description: w.description, badge: { label: 'Workflow', section: 'start' as const, icon: SHARE_KIND_ICONS.workflow } })),
    ...c.files.map(f => ({ path: `/reference/files/${f.name}`, title: f.title, description: f.description, badge: { label: 'File format', section: 'reference' as const, icon: SHARE_KIND_ICONS.file } })),
  ]
}
