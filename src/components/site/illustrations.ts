/** Which illustration goes where, and each one's shape. Plain data, so server pages can read it (Illustration.tsx is a client component). */
import type { ToolName } from '@/lib/content/schema'

/** Width over height of each exported piece (the sheet's card aspect); square unless listed. */
export const ASPECT: Record<string, number> = { stairway: 1.6, walkway: 1.6, twin: 1.2, emblems: 1.2, 'orb-plate': 1.2, platform: 1.2, loop: 1.2, plan: 1.2, stair: 1.1, gate: 0.9, mark: 0.8 }

/** Each tool's illustration. */
export const TOOL_ILLUSTRATION: Record<ToolName, string> = { palette: 'ramp', contrast: 'balance', type_scale: 'type', specimen: 'screen', validate: 'scan', dark_mode: 'daynight', figma: 'twin' }
