import { catalog, fileHref, guideHref, MILESTONE_LABELS, opinionHref, playHref, ruleHref, sourceHref, TOPIC_LABELS, workflowHref } from './content/site'
import type { SearchEntry } from './search'
import { TOOL_PAGES } from './tools/pages'

export function buildSearchIndex(): SearchEntry[] {
  const c = catalog()
  const entries: SearchEntry[] = []

  for (const w of c.workflows) {
    entries.push({ type: 'workflow', title: w.title, slug: w.id, href: workflowHref(w.id), tags: [], description: w.description, meta: 'Workflow' })
  }
  for (const p of c.plays) {
    entries.push({
      type: 'play',
      title: p.title,
      slug: p.id,
      href: playHref(p.id),
      tags: [p.topic, p.kind, MILESTONE_LABELS[p.milestone]],
      description: p.description,
      meta: `${TOPIC_LABELS[p.topic]} play`,
    })
  }
  for (const g of c.guides) {
    entries.push({ type: 'guide', title: g.title, slug: g.id, href: guideHref(g.id), tags: [g.topic], description: g.description, meta: `${TOPIC_LABELS[g.topic]} guide` })
  }
  for (const o of c.opinions) {
    entries.push({ type: 'opinion', title: o.title, slug: o.id, href: opinionHref(o.id), tags: [o.group], description: o.default, meta: 'Opinion' })
  }
  for (const r of c.rules) {
    entries.push({ type: 'rule', title: r.id, slug: r.id, href: ruleHref(r.id), tags: [], description: r.statement, meta: r.severity === 'blocking' ? 'Required rule' : 'Advisory rule' })
  }
  for (const f of c.files) {
    entries.push({ type: 'file', title: f.title, slug: f.id, href: fileHref(f.id), tags: [], description: f.description, meta: 'File format' })
  }
  for (const s of c.sources) {
    entries.push({ type: 'source', title: s.name, slug: s.id, href: sourceHref(s.id), tags: [], description: s.publisher, meta: 'Source' })
  }
  for (const t of TOOL_PAGES) {
    entries.push({ type: 'tool', title: t.title, slug: t.slug, href: t.href, tags: ['tool'], description: t.description, meta: 'Tool' })
  }
  return entries
}
