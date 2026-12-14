'use client'

/**
 * Screenshots as a stack: the first on top, the others fanned up and to the right behind it,
 * each in the same frame so the stack reads as one object. Clicking one opens a carousel over the
 * page at that screenshot (a modal dialog: Escape or the backdrop closes it, arrow keys move).
 */
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export interface StackShot {
  src: string; width: number; height: number; alt: string; caption: string
  /** How wide the page was when captured, in CSS pixels, so every card shows its text at the same scale. */
  page: number
}

/** The page width a card's frame shows: the widest captured page fills it. */
const FRAME = 1440

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'
const control = `inline-flex items-center justify-center h-control-height-sm min-w-control-height-sm px-2 rounded-radius-md border border-border-strong bg-surface-raised text-on-surface text-body-sm hover:bg-surface-hover transition-colors motion-reduce:transition-none ${focusRing}`

export function ShotStack({ shots, label }: { shots: StackShot[]; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (at !== null && !d.open) d.showModal()
    if (at === null && d.open) d.close()
  }, [at])

  const move = (by: number) => setAt(i => (i === null ? i : (i + by + shots.length) % shots.length))
  const shot = at === null ? null : shots[at]

  return (
    <>
      <div className="relative aspect-[16/13]" role="list" aria-label={label}>
        {shots.map((s, i) => (
          // The top card is first; each one behind sits a step up and to the right.
          <div key={s.src} role="listitem" className="absolute w-[80%]" style={{ left: `${i * 10}%`, bottom: `${i * 11}%`, zIndex: shots.length - i }}>
            <button type="button" onClick={() => setAt(i)} aria-label={`View larger: ${s.alt}`}
              className={`group block w-full rounded-radius-xl overflow-hidden bg-surface-raised shadow-featured transition-transform motion-reduce:transition-none hover:-translate-y-1 cursor-zoom-in ${focusRing}`}>
              {/* Top left, at the same scale on every card; a page narrower than the frame leaves the card's own surface beside it. */}
              <span className="relative block aspect-[16/10] overflow-hidden">
                <Image src={s.src} alt="" width={s.width} height={s.height} className="absolute left-0 top-0 h-auto max-w-none" style={{ width: `${(s.page / FRAME) * 100}%` }} sizes="(min-width: 1180px) 460px, 80vw" />
              </span>
            </button>
          </div>
        ))}
      </div>
      <p className="text-caption text-on-surface-muted mt-4 mb-0">Select a screenshot to see it larger.</p>

      <dialog ref={dialog} onClose={() => setAt(null)} aria-label={label}
        onClick={e => { if (e.target === e.currentTarget) setAt(null) }}
        onKeyDown={e => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }}
        className="m-auto p-0 w-[min(1200px,calc(100vw-32px))] max-h-[calc(100vh-32px)] rounded-radius-xl bg-surface-raised text-on-surface shadow-overlay backdrop:bg-[rgb(0_0_0/0.72)]">
        {shot && (
          <figure className="m-0 p-4 md:p-5">
            <div className="relative w-full h-[min(72vh,calc(100vh-180px))]">
              <Image src={shot.src} alt={shot.alt} fill className="object-contain" sizes="(min-width: 1200px) 1200px, 100vw" />
            </div>
            <figcaption className="flex flex-wrap items-center gap-3 mt-4">
              <span className="text-body-sm text-on-surface-muted flex-1 min-w-[200px]">{shot.caption}</span>
              <span className="text-caption text-on-surface-faint tabular-nums">{(at ?? 0) + 1} of {shots.length}</span>
              <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous screenshot"><ChevronLeft size={16} aria-hidden="true" /></button>
              <button type="button" className={control} onClick={() => move(1)} aria-label="Next screenshot"><ChevronRight size={16} aria-hidden="true" /></button>
              <button type="button" className={control} onClick={() => setAt(null)} aria-label="Close"><X size={16} aria-hidden="true" /></button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
