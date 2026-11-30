/**
 * Page metadata with share tags (D52). Next.js replaces a parent's `openGraph` and `twitter` objects wholesale when a page
 * sets its own, and never copies a page's title into them, so every page builds all three here: its title and description,
 * the share card, and its canonical URL. A route with its own `opengraph-image` file overrides the image.
 */
import type { Metadata } from 'next'

export const SITE_NAME = 'Sistema'
export const SITE_TITLE = 'Sistema: solid foundations for design and code'
export const SITE_DESCRIPTION =
  'Sistema guides your coding agent through building a design system in your own repository, with your approval at each stage, grounded in principles from established design systems, standards, and research.'

/** The default share card. */
export const SHARE_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: SITE_TITLE }

interface PageMeta {
  title: string
  description: string
  /** Use the title as it is, without " — Sistema" (the home page). */
  absoluteTitle?: boolean
}

export function pageMetadata(path: string, { title, description, absoluteTitle }: PageMeta): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} — ${SITE_NAME}`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, url: path, title: shareTitle, description, images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [SHARE_IMAGE.url] },
  }
}
