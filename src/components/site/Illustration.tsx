/**
 * An illustration from the world's illustration sheet (docs/v2/world-spec.md section 12), exported by
 * `npm run illustrations` to public/illustrations/<id>-light.png and -dark.png. Both images are in the
 * page; CSS shows the one for the current theme (globals.css). Decorative unless given alt text.
 */
import Image from 'next/image'
import type { ToolName } from '@/lib/content/schema'

/** Width over height of each exported piece (the sheet's card aspect); square unless listed. */
const ASPECT: Record<string, number> = { stairway: 1.6, walkway: 1.6, twin: 1.2, emblems: 1.2, 'orb-plate': 1.2, platform: 1.2, stair: 1.1, gate: 0.9, mark: 0.8 }

/** Each tool's illustration. */
export const TOOL_ILLUSTRATION: Record<ToolName, string> = { palette: 'ramp', contrast: 'balance', type_scale: 'type', specimen: 'screen', validate: 'scan', dark_mode: 'daynight', figma: 'twin' }

export function Illustration({ id, alt = '', className = '', imgClassName = 'w-full h-auto', sizes = '(min-width: 768px) 480px, 100vw', priority }: { id: string; alt?: string; className?: string; imgClassName?: string; sizes?: string; priority?: boolean }) {
  const a = ASPECT[id] ?? 1
  return (
    <span className={`block ${className}`}>
      {(['light', 'dark'] as const).map(t => (
        <Image key={t} src={`/illustrations/${id}-${t}.png`} alt={t === 'light' ? alt : ''} aria-hidden={t === 'dark' || !alt ? true : undefined}
          width={960} height={Math.round(960 / a)} sizes={sizes} priority={priority} className={`illustration-${t} ${imgClassName}`} />
      ))}
    </span>
  )
}
