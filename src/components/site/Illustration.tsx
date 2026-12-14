'use client'

/**
 * An illustration from the world's illustration sheet (docs/v2/world-spec.md section 12). It renders as a
 * still first: public/illustrations/<id>-light.png and -dark.png, exported by `npm run illustrations`, the
 * page's theme picking one (globals.css). Once it's on screen, in a browser with WebGL and without reduced
 * motion, a live drawing of the same piece takes over in the same frame:
 * - `motion="idle"` (the default): an orb in the piece floats; a piece without one stays still.
 * - `motion="hover"`: as idle, and hovering the illustration, or the card it's in (`data-illustration-hover`),
 *   plays the piece's flourish once.
 * - `motion="none"`: the still only.
 * All live illustrations share one renderer and one animation loop (`live.ts`).
 */
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { register } from './live'
import { ASPECT } from './illustrations'

export function Illustration({ id, alt = '', className = '', fit = 'width', motion = 'idle', sizes = '(min-width: 768px) 480px, 100vw', priority }: {
  id: string; alt?: string; className?: string
  /** `width`: fills its box's width. `height`: fills its box's height, centered. */
  fit?: 'width' | 'height'
  motion?: 'idle' | 'hover' | 'none'
  sizes?: string; priority?: boolean
}) {
  const a = ASPECT[id] ?? 1
  const frame = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (motion === 'none' || !frame.current || !canvas.current) return
    return register({ id, aspect: a, motion, frame: frame.current, canvas: canvas.current, onLive: setLive })
  }, [id, a, motion])

  const inner = fit === 'height' ? 'relative inline-block h-full' : 'relative block w-full'
  const img = fit === 'height' ? 'h-full w-auto' : 'w-full h-auto'
  return (
    <span className={`block ${fit === 'height' ? 'text-center' : ''} ${className}`}>
      <span ref={frame} className={inner}>
        {(['light', 'dark'] as const).map(t => (
          <Image key={t} src={`/illustrations/${id}-${t}.png`} alt={t === 'light' ? alt : ''} aria-hidden={t === 'dark' || !alt ? true : undefined}
            width={960} height={Math.round(960 / a)} sizes={sizes} priority={priority} className={`illustration-${t} ${img} ${live ? 'invisible' : ''}`} />
        ))}
        <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 w-full h-full ${live ? '' : 'hidden'}`} />
      </span>
    </span>
  )
}
