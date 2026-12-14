/**
 * Page metadata with share tags (D52). Next.js replaces a parent's `openGraph` and `twitter` objects wholesale when a page
 * sets its own, and never copies a page's title into them, so every page builds all three here: its title and description,
 * its share card, and its canonical URL. Static pages keep their title and description in PAGES, which the share cards
 * read too; pages for content items pass theirs. Every page's card is drawn by the /og route (src/app/og).
 */
import type { Metadata } from 'next'

export const SITE_NAME = 'Sistema'
export const SITE_TITLE = 'Sistema: solid foundations for design and code'
export const SITE_DESCRIPTION =
  'Sistema guides your coding agent through building a design system in your own repository, with your approval at each stage, grounded in principles from established design systems, standards, and research.'

export interface PageMeta {
  title: string
  description: string
  /** Use the title as it is, without " — Sistema" (the home page). */
  absoluteTitle?: boolean
}

/** The static pages' titles and descriptions, by path. */
export const PAGES = {
  '/about': {
    title: 'About this site',
    description: 'How this site is made: its scenes, an homage to Monument Valley by ustwo games, and the tools and typefaces it is built with.'
  },
  '/agents': {
    title: 'For agents',
    description: 'How AI coding agents should use Sistema: where to start, how to resume, and how to call the tools.'
  },
  '/connect': {
    title: 'Connect the MCP server',
    description: 'Use Sistema as an MCP server: the same workflows, guides, and tools as the prompts, in clients that support MCP.'
  },
  '/examples/relay': {
    title: 'Example project: Relay',
    description: 'A made-up dispatch board taken through Sistema from start to finish: its direction, foundations, components, and sample pages, as one illustration of what each stage produces.'
  },
  '/guides': {
    title: 'Guides',
    description: "Sistema's take on each foundation of a design system, with the reasons behind it."
  },
  '/how-it-works': {
    title: 'How Sistema works',
    description: 'How Sistema builds a design system in your repository: your agent does the work in stages, you see each result in your browser, and nothing moves on until you approve.'
  },
  '/': {
    title: 'Sistema: solid foundations for design and code',
    description: 'Sistema guides your coding agent through building a design system in your own repository, with your approval at each stage, grounded in principles from established design systems, standards, and research.',
    absoluteTitle: true,
  },
  '/maintain': {
    title: 'Maintain your system',
    description: 'Day-to-day work on a design system Sistema set up: document it, add a component, page, or theme, check it, and plan what comes next.'
  },
  '/plays': {
    title: 'Plays',
    description: 'Every step Sistema can run, grouped by topic. Most of the time you run them through a workflow.'
  },
  '/privacy': {
    title: 'Privacy',
    description: 'What Sistema records about how it is used, and what it never stores.'
  },
  '/reference/opinions': {
    title: 'Opinions',
    description: 'The defaults Sistema holds about process, structure, and the quality floor, with reasons and when to choose otherwise.'
  },
  '/reference': {
    title: 'Reference',
    description: "Sistema's opinions, rules, workflows, file formats, tools, and sources, for looking things up."
  },
  '/reference/rules': {
    title: 'Rules',
    description: 'The checkable requirements Sistema plays apply, with values for each accessibility standard.'
  },
  '/reference/tools': {
    title: 'Tool APIs',
    description: 'How agents call Sistema’s tools, and where the sistema.json schema lives.'
  },
  '/sources': {
    title: 'Sources',
    description: 'The design systems, standards, research, and agent skills Sistema draws on, how each is licensed, and which guides use it.'
  },
  '/start': {
    title: 'Start a design system',
    description: 'Your agent reads your project, shows you options, and builds checked foundations, stopping for your approval.'
  },
  '/tools/contrast': {
    title: 'Contrast checker',
    description: 'How Sistema checks every color pair against your accessibility standard, with a demonstration you can try.'
  },
  '/tools/dark-mode': {
    title: 'Dark mode mapping',
    description: 'How Sistema proposes a dark theme from light color roles, with every pair checked in both themes, and a demonstration you can try.'
  },
  '/tools/figma': {
    title: 'Figma export',
    description: 'How Sistema sends a project’s tokens to Figma as variables, with roles linked to primitives and each theme as a mode, and a demonstration you can try.'
  },
  '/tools': {
    title: 'Tools',
    description: 'The tools Sistema\'s plays call so agents calculate instead of guessing: palette, contrast, type scale, specimen, token validator, dark mode mapping, and Figma export.'
  },
  '/tools/palette': {
    title: 'Palette generator',
    description: 'How Sistema turns a seed color into a 19-stop ramp where each stop number means the same contrast in every hue, with a demonstration and a prepared library.'
  },
  '/tools/specimen': {
    title: 'Specimen',
    description: 'How Sistema shows visual choices on a whole product screen, one choice at a time, with a demonstration you can try.'
  },
  '/tools/type-scale': {
    title: 'Type scale calculator',
    description: 'How Sistema builds a type scale from a base size and a ratio, with roles placed on steps and checked against your standard, with a demonstration you can try.'
  },
  '/tools/validate': {
    title: 'Token validator',
    description: 'How Sistema checks token files against its rules before they are compiled, with a demonstration you can try on your own files.'
  },
  '/upgrade': {
    title: 'Upgrade what you have',
    description: 'For a product that already has a look, a theme, or a design system: an audit of what’s consistent, what fails, and what’s missing, then the improvements you choose.'
  },
  '/workflows': {
    title: 'Workflows',
    description: 'Workflows run plays in order, with your approval at each stage.'
  },
} satisfies Record<string, PageMeta>

export type StaticPath = keyof typeof PAGES

/** Where a page's share card is served: /og/card.png for the home page, /og/<path>/card.png for the rest. */
export function shareImagePath(path: string): string {
  return path === '/' ? '/og/card.png' : `/og${path}/card.png`
}

export const SHARE_SIZE = { width: 1200, height: 630 }

export function pageMetadata(path: StaticPath): Metadata
export function pageMetadata(path: string, meta: PageMeta): Metadata
export function pageMetadata(path: string, meta: PageMeta = PAGES[path as StaticPath]): Metadata {
  const { title, description, absoluteTitle } = meta
  const shareTitle = absoluteTitle ? title : `${title} — ${SITE_NAME}`
  const image = { url: shareImagePath(path), ...SHARE_SIZE, alt: shareTitle }
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, url: path, title: shareTitle, description, images: [image] },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [image.url] },
  }
}
