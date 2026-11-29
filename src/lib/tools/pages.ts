/**
 * The tools as the site lists them: one entry per tool page, with its title and
 * one-line description. The tools index and site search both read this, so a
 * new tool page appears in both. A test checks it covers every tool in TOOLS.
 */
import type { ToolName } from '@/lib/content/schema'

export interface ToolPageEntry {
  slug: string
  name: ToolName
  href: string
  title: string
  description: string
}

export const TOOL_PAGES: ToolPageEntry[] = [
  {
    slug: 'palette',
    name: 'palette',
    href: '/tools/palette',
    title: 'Palette generator',
    description: 'Turns a seed color into a 19-stop ramp where each stop number means the same contrast in every hue. The color plays build every palette with it.',
  },
  {
    slug: 'contrast',
    name: 'contrast',
    href: '/tools/contrast',
    title: 'Contrast checker',
    description: 'Measures a color pair and judges it against your accessibility standard. Plays check every text, icon, and edge pair with it before writing a color.',
  },
  {
    slug: 'type-scale',
    name: 'type_scale',
    href: '/tools/type-scale',
    title: 'Type scale calculator',
    description: 'Builds a type scale from a base size and a ratio, with a line height for each step. The type scale play places the roles on it.',
  },
  {
    slug: 'specimen',
    name: 'specimen',
    href: '/tools/specimen',
    title: 'Specimen',
    description: 'Renders a whole product screen from a few visual choices, so you can flip between the options of one. The visual direction play shows the person their choices with it.',
  },
  {
    slug: 'validate',
    name: 'validate',
    href: '/tools/validate',
    title: 'Token validator',
    description: "Checks token files against Sistema's rules, from aliases and required roles to contrast in every theme. Plays run it before compiling.",
  },
  {
    slug: 'dark-mode',
    name: 'dark_mode',
    href: '/tools/dark-mode',
    title: 'Dark mode mapping',
    description: 'Proposes a dark theme from your light color roles and checks every pair in both themes. The color scheme play starts the dark theme from it.',
  },
  {
    slug: 'figma',
    name: 'figma',
    href: '/tools/figma',
    title: 'Figma export',
    description: 'Turns token files into the files Figma imports as variables, with roles linked to primitives and each theme as a mode. The token pipeline play writes them when a team designs in Figma.',
  },
]
