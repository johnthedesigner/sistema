/**
 * The home page's walk through building a design system (V8.4, docs/v2/v8-brief/home-content.md): one section per step,
 * in the order the journey model gives. The words are the home page's; the order, the
 * approvals, what's optional, and the files each step writes come from the play contracts,
 * so the page can't list a step or a file the workflows don't have.
 */
import type { Catalog } from '@/lib/content/load'
import { buildJourney, journeyItems } from './index'

export interface StoryStep {
  key: string
  /** Shown above the heading: approvals and optional steps. */
  label?: 'Your approval' | 'Optional' | 'How it works'
  title: string
  text: string
  /** What the step writes, from its contract. */
  files: string[]
  /** The scene's item for this step (src/components/world/world.js, WORLD_ITEMS). */
  scene: string
}

/** Which of the scene's items shows each step. */
export const SCENE: Record<string, string> = {
  'project.assess': 'assess',
  'visual-language.direction': 'direction',
  'direction-approved': 'direction-approved',
  'visual-language.design-md': 'design-md',
  'content.voice-and-tone': 'voice',
  'color.scheme': 'color',
  'typography.scale': 'type',
  'shape.tokens': 'shape',
  'spacing.tokens': 'spacing',
  'tokens.pipeline': 'pipeline',
  'tokens.figma-setup': 'figma',
  'foundations-approved': 'foundations-approved',
  finished: 'finale',
  'components.scaffold-core': 'patterns',
}

/** The words for each step, by play or gate ID. A step with no entry isn't shown (Patterns shows one section for all of it). */
export const STORY: Record<string, { title: string; text: string }> = {
  'project.assess': {
    title: 'It starts with your project',
    text: 'Ask your agent to start a design system. It reads the stack, the styles, and what already exists, and asks only what it couldn’t find, such as who the product is for and which accessibility standard to meet. Each step after this adds to the system, and you approve the direction and the foundations before anything is built on them.',
  },
  'visual-language.direction': {
    title: 'You choose a direction',
    text: 'Your agent shows the choices that set the look: how much color, which grays, how round, and which typeface. Each option appears on a sample screen, so you see what it does. Pick one for each question, or ask for changes.',
  },
  'direction-approved': {
    title: 'The direction',
    text: 'Nothing is built on the direction until you approve it. Say what to change, and your agent revises it first.',
  },
  'visual-language.design-md': {
    title: 'The direction, written down',
    text: 'DESIGN.md describes how the system looks and how to use it, in a format people and agents both read.',
  },
  'content.voice-and-tone': {
    title: 'Voice and tone',
    text: 'A short guide to how your product’s words sound, for the people and agents who write them.',
  },
  'color.scheme': {
    title: 'Color',
    text: 'Ramps from the palette tool, a role for each surface and text color, and every pair that carries text checked for contrast against your standard, in light and dark.',
  },
  'typography.scale': {
    title: 'Type',
    text: 'A type scale from the type scale tool, named for the roles your interface uses.',
  },
  'shape.tokens': { title: 'Shape', text: 'Corner radius and elevation, as tokens.' },
  'spacing.tokens': { title: 'Spacing', text: 'A spacing scale, as tokens.' },
  'tokens.pipeline': {
    title: 'The token build',
    text: 'Every token compiled into CSS your app reads, and checked by the token validator. A token check page shows the whole system in light and dark.',
  },
  'tokens.figma-setup': {
    title: 'Figma',
    text: 'The same tokens as Figma variables. Your agent sets up the file directly when Figma’s MCP server is connected, or gives you files to import.',
  },
  'foundations-approved': {
    title: 'The foundations',
    text: 'Open the token check page and confirm the compiled tokens match what you approved.',
  },
  'components.scaffold-core': {
    title: 'Components, when you want them',
    text: 'When you’re ready, your agent builds the core components on your foundations and shows each one in every theme for your approval. Example pages and a reference site for the system, in Storybook or as a page in your app, can follow.',
  },
}

/** The end of Start, between the foundations approval and Patterns. Not a play: what you have. */
export const FINISHED = {
  key: 'finished',
  title: 'Your system is in your app',
  text: 'Tokens, compiled CSS, DESIGN.md, and the reasons behind every decision, all in your repository. The foundations are a complete result, and you can stop here.',
}

/** The files a step writes, as a person reads them: no project facts, DESIGN.md once. */
export function filesOf(paths: string[]): string[] {
  return [...new Set(paths.filter(p => !p.startsWith('project:')))]
}

/** Start, then Patterns, as the home page tells it. */
export function homeStory(c: Catalog): StoryStep[] {
  const steps: StoryStep[] = []
  for (const it of journeyItems(buildJourney(c, 'start'))) {
    const id = it.type === 'task' ? it.playId : it.id
    const words = STORY[id]
    if (!words) continue
    if (it.type === 'gate') steps.push({ key: it.key, label: 'Your approval', ...words, files: [], scene: SCENE[id] })
    else steps.push({ key: it.key, label: id === 'project.assess' ? 'How it works' : it.optional || it.milestone === 'patterns' ? 'Optional' : undefined, ...words, files: filesOf(it.produces.map(a => a.path)), scene: SCENE[id] })
    if (id === 'foundations-approved') steps.push({ ...FINISHED, files: [], scene: SCENE.finished })
  }
  return steps
}
