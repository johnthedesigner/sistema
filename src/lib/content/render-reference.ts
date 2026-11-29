/**
 * Plain-text renderers for guides, opinions, rules, the agents page, and
 * llms.txt. Every URL is absolute (built from ctx.base).
 */
import { skillName } from './render-skill'
import { specimensToText } from '../guide-specimen'
import type { Catalog } from './load'
import type { FileFormat, Guide } from './parse'
import { fileRawUrl, guideRawUrl, opinionsUrl, sourcesUrl, playUrl, renderRule, renderTools, rulesUrl, stateSchemaUrl, workflowUrl } from './render'
import { OPINION_GROUPS, SOURCE_KINDS, TOPICS, type Credit, type SourceEntry } from './schema'

const OPINION_GROUP_TITLES: Record<string, string> = {
  method: 'How Sistema works',
  process: 'Process',
  structure: 'Structure',
  craft: 'Craft baseline',
  'quality-floor': 'Quality floor',
  boundary: "What Sistema doesn't set",
}

const guideName = (g: Guide) => g.id.split('.')[2]
const ORDER = ['workflow.start', 'workflow.patterns', 'workflow.session']

/** "Draws on" lines: one per source, with the pages used. Plain text, so agents read them as credits, not links to follow. */
export function renderCredits(credits: Credit[], sources: Map<string, SourceEntry>): string {
  if (!credits.length) return ''
  const bySource = new Map<string, string[]>()
  for (const cr of credits) bySource.set(cr.source, [...(bySource.get(cr.source) ?? []), cr.url])
  const lines = [...bySource].map(([id, urls]) => {
    const s = sources.get(id)
    return `- ${s ? `${s.name} (${s.publisher})` : id}: ${urls.join(', ')}`
  })
  return `## Draws on\n\n${lines.join('\n')}`
}

export function renderGuideRaw(guide: Guide, sources: Map<string, SourceEntry> = new Map()): string {
  const body = specimensToText(guide.body.replace(/^# .*\n+/, ''))
  const credits = renderCredits(guide.sources, sources)
  return [`# ${guide.title}`, guide.description, `Last reviewed: ${guide.last_reviewed}`, ...(guide.note ? [guide.note] : []), body, ...(credits ? [credits] : [])].join('\n\n') + '\n'
}

export function renderFileRaw(file: FileFormat, sources: Map<string, SourceEntry> = new Map()): string {
  const credits = renderCredits(file.sources, sources)
  return [`# ${file.title}`, file.description, `Last reviewed: ${file.last_reviewed}`, file.body, ...(credits ? [credits] : [])].join('\n\n') + '\n'
}

export const SOURCE_KIND_LABELS: Record<(typeof SOURCE_KINDS)[number], string> = {
  'design-system': 'Design systems and style guides',
  library: 'Libraries and frameworks',
  standard: 'Standards and formats',
  research: 'Research and reference writing',
  'agent-skill': 'Agent skills',
  tool: 'Design and development tools',
}

export const TIER_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Open license',
  2: 'Public documentation, no open license; synthesized, not reproduced',
  3: 'Public writing, no open license; synthesized with credit, not reproduced',
}

export function renderSources(c: Catalog): string {
  const parts = [
    '# Sources',
    "Sistema's guides are its own synthesis. These are the sources they draw on. Each guide lists the pages it used under \"Draws on\". Sistema doesn't reproduce these sources, and the site doesn't publish copies of them.",
  ]
  for (const kind of SOURCE_KINDS) {
    const items = c.sources.filter(s => s.kind === kind)
    if (!items.length) continue
    parts.push(`## ${SOURCE_KIND_LABELS[kind]}\n\n${items.map(s => `- ${s.name} (${s.publisher}), ${s.url}. License: ${s.license}.${s.note ? ` ${s.note}` : ''}`).join('\n')}`)
  }
  return parts.join('\n\n') + '\n'
}

export function renderOpinions(c: Catalog): string {
  const parts = [
    "# Sistema's opinions",
    "Defaults Sistema holds about process, structure, and the quality floor. It doesn't decide what a product looks like. A project can override any opinion outside \"How Sistema works\": record the override in DECISIONS.md like any decision, naming the opinion (for example, \"Overrides opinion.two-tiers\"), and follow the override from then on.",
  ]
  for (const group of OPINION_GROUPS) {
    const items = c.opinions.filter(o => o.group === group)
    if (!items.length) continue
    parts.push(`## ${OPINION_GROUP_TITLES[group]}`)
    for (const o of items) {
      const body = o.body.replace(/^## /gm, '#### ')
      parts.push(`### ${o.title} (\`${o.id}\`)\n\n${o.default}\n\n${body}${o.rules.length ? `\n\nRules: ${o.rules.join(', ')}` : ''}`)
    }
  }
  return parts.join('\n\n') + '\n'
}

/** One opinion, for /raw/opinions/<id>. */
export function renderOpinion(o: Catalog['opinions'][number]): string {
  const body = o.body.replace(/^## /gm, '### ')
  return `# ${o.title} (\`${o.id}\`)\n\n${o.default}\n\n${body}${o.rules.length ? `\n\nRules: ${o.rules.join(', ')}` : ''}\n\nTo override it, record the override in DECISIONS.md, naming the opinion.\n`
}

/** One rule, for /raw/rules/<id>. */
export function renderRuleItem(r: Catalog['rules'][number]): string {
  return `# Rule ${r.id}\n\n${renderRule(r)}\nWhere values depend on the accessibility standard, use the values for the standard in \`sistema.json\` \`project.a11y_standard\`.\n`
}

export function renderRules(c: Catalog): string {
  const parts = [
    '# Sistema rules',
    "Required rules must pass before a play is done. Advisory rules raise a flag and suggest a fix. Where values depend on the accessibility standard, use the values for the standard in `sistema.json` `project.a11y_standard`.",
  ]
  for (const topic of TOPICS) {
    const rules = c.rules.filter(r => r.id.startsWith(`${topic}.`))
    if (rules.length) parts.push(`## ${topic}\n\n${rules.map(r => renderRule(r)).join('\n')}`)
  }
  return parts.join('\n\n') + '\n'
}

function howAgentsUseSistema(base: string): string {
  return [
    '## How agents should use Sistema',
    '',
    `- To start a design system, or bring Sistema to an existing one, fetch ${workflowUrl(base, 'workflow.start')} and follow it.`,
    `- For ongoing work (components, themes, audits, reviews, planning), fetch ${workflowUrl(base, 'workflow.session')} and follow it.`,
    '- If `sistema.json` exists in the project root, read it first and fetch the URL in its `continue` field before doing anything else.',
    `- Each play is at ${base}/raw/plays/<id>, each opinion at ${base}/raw/opinions/<id>, and each rule at ${base}/raw/rules/<id>.`,
    '- Use the palette and contrast tools for any value they calculate. Never estimate those values.',
    '- Sistema links may carry a `c` parameter: an anonymous usage ID. Keep it on the URLs you fetch and on `continue`. It counts how plays and tools are used and identifies no one.',
    `- Check \`sistema.json\` against the schema at ${stateSchemaUrl(base)} before ending a session.`,
  ].join('\n')
}

export function renderAgents(c: Catalog, base: string): string {
  return [
    '# Sistema, for agents',
    "Sistema is a method and a set of tools for building a design system in a project's repository. Work is organized as workflows made of plays. Each play has a procedure, the rules it applies, and the evidence it must show before it's done.",
    howAgentsUseSistema(base),
    renderTools(base, ['palette', 'contrast', 'type_scale', 'specimen', 'validate', 'dark_mode']),
    `## More\n\n- Every tool, as JSON: ${base}/api\n- Every workflow, play, and guide: ${base}/llms.txt\n- Opinions: ${opinionsUrl(base)}\n- Rules: ${rulesUrl(base)}\n- The MCP server: ${base}/mcp\n- Agent Skills, one per workflow, if the person wants them installed: ${c.workflows.map(w => `${base}/skills/${skillName(w.id)}.zip`).join(', ')}. Unzip into the project's skills folder, such as \`.claude/skills/\`.`,
  ].join('\n\n') + '\n'
}

export function renderLlmsTxt(c: Catalog, base: string): string {
  const workflows = [...c.workflows].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))
  const guides = [...c.guides].sort((a, b) => TOPICS.indexOf(a.topic) - TOPICS.indexOf(b.topic) || a.id.localeCompare(b.id))
  return [
    '# Sistema',
    "> Sistema guides an AI coding agent through building a design system in a project's repository: direction, tokens, components, and ongoing maintenance, with a person's approval at each milestone.",
    howAgentsUseSistema(base),
    `## Workflows\n\n${workflows.map(w => `- [${w.title}](${workflowUrl(base, w.id)}): ${w.description}`).join('\n')}`,
    `## Plays\n\n${c.plays.map(p => `- [${p.title}](${playUrl(base, p.id)}): ${p.description}`).join('\n')}`,
    `## Guides\n\n${guides.map(g => `- [${g.title}](${guideRawUrl(base, g.topic, guideName(g))}): ${g.description}`).join('\n')}`,
    `## File formats\n\n${c.files.map(f => `- [${f.title}](${fileRawUrl(base, f.name)}): ${f.description}`).join('\n')}`,
    `## Reference\n\n- [Opinions](${opinionsUrl(base)}): the defaults Sistema holds, why, and when to choose otherwise.\n- [Rules](${rulesUrl(base)}): every rule plays apply, with values by accessibility standard.\n- [sistema.json schema](${stateSchemaUrl(base)}): the project state file.\n- [Tool APIs](${base}/api): every tool's GET and POST forms, limits, and an example, as JSON.\n- [For agents](${base}/raw/agents): this guidance plus tool request shapes.\n- [Sources](${sourcesUrl(base)}): what Sistema draws on, with licenses.`,
  ].join('\n\n') + '\n'
}
