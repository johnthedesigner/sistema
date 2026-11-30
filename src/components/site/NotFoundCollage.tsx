'use client'

/**
 * The 404 page's collage (D52): a big 404 layered with pieces of Sistema's tools and specimens. Three controls in the
 * collage (a swatch set, type sizes, and spacing steps) drive every piece, so changing one recomposes the page. Colors
 * are the site's section and brand roles, sizes the type tokens, steps the spacing tokens; nothing is a raw value.
 */
import Link from 'next/link'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { Segmented } from '@/components/tools/ToolControls'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'

/** Each swatch is a strong color, its soft container, and the ink that reads on the container. */
const HUES = {
  blue: { label: 'Blue', strong: 'var(--color-brand-blue)', soft: 'var(--color-section-start)', ink: 'var(--color-on-section-start)' },
  red: { label: 'Red', strong: 'var(--color-brand-red)', soft: 'var(--color-section-plays)', ink: 'var(--color-on-section-plays)' },
  yellow: { label: 'Yellow', strong: 'var(--color-brand-yellow)', soft: 'var(--color-section-tools)', ink: 'var(--color-on-section-tools)' },
  green: { label: 'Green', strong: 'var(--color-on-section-guides)', soft: 'var(--color-section-guides)', ink: 'var(--color-on-section-guides)' },
  purple: { label: 'Purple', strong: 'var(--color-on-section-reference)', soft: 'var(--color-section-reference)', ink: 'var(--color-on-section-reference)' },
} as const
type Hue = keyof typeof HUES

const TYPE = {
  s: { label: 'S', role: 'body', size: 'var(--size-base)', px: 16 },
  m: { label: 'M', role: 'heading-md', size: 'var(--size-xl)', px: 25 },
  l: { label: 'L', role: 'heading-xl', size: 'var(--size-3xl)', px: 39 },
  xl: { label: 'XL', role: 'title', size: 'var(--size-4xl)', px: 49 },
} as const
type TypeStep = keyof typeof TYPE

const SPACE = {
  '1': { px: 4, v: 'var(--space-1)' },
  '2': { px: 8, v: 'var(--space-2)' },
  '4': { px: 16, v: 'var(--space-4)' },
  '6': { px: 24, v: 'var(--space-6)' },
  '12': { px: 48, v: 'var(--space-12)' },
} as const
type SpaceStep = keyof typeof SPACE

/** A raised piece of the collage, turned slightly. */
function Piece({ children, tilt = 0, className = '', style }: { children: ReactNode; tilt?: number; className?: string; style?: CSSProperties }) {
  return (
    <div className={`rounded-radius-lg bg-surface-raised shadow-featured p-panel-padding motion-safe:transition-transform ${className}`} style={{ transform: `rotate(${tilt}deg)`, ...style }}>
      {children}
    </div>
  )
}

const Label = ({ children }: { children: ReactNode }) => <p className="text-caption text-on-surface-muted m-0 mb-2">{children}</p>

export function NotFoundCollage() {
  const [hue, setHue] = useState<Hue>('blue')
  const [type, setType] = useState<TypeStep>('l')
  const [space, setSpace] = useState<SpaceStep>('4')
  const h = HUES[hue]
  const t = TYPE[type]
  const s = SPACE[space]
  const gap = s.v

  const shapes = ['var(--radius-none)', 'var(--radius-md)', 'var(--radius-xl)', 'var(--radius-full)']

  return (
    <div className="relative overflow-x-clip">
      {/* The stage: on wide screens the pieces are layered over and around the 404; on phones they stack below it. */}
      <div className="relative flex flex-col gap-6 md:block md:h-[48rem]">
        {/* Shapes behind the digits, sized by the type step. */}
        <div aria-hidden className="hidden md:block">
          {shapes.map((r, i) => (
            <span key={r} className="absolute block motion-safe:transition-all" style={{
              width: `calc(${t.size} * ${i % 2 ? 2.5 : 3.5})`, height: `calc(${t.size} * ${i % 2 ? 2.5 : 3.5})`, borderRadius: r,
              background: i % 2 ? h.soft : h.strong, opacity: i % 2 ? 1 : 0.9,
              left: ['14%', '70%', '52%', '30%'][i], top: ['58%', '62%', '6%', '2%'][i], transform: `rotate(${(i - 1.5) * 14}deg)`,
            }} />
          ))}
        </div>

        {/* The 404: three digits set apart by the spacing step; the 0 is a ring whose weight follows it, with type inside. */}
        <h1 className="m-0 flex items-center justify-center select-none md:absolute md:inset-x-0 md:top-36 md:z-10" style={{ gap }} aria-label="404: page not found">
          <span aria-hidden className="font-heading font-extrabold leading-none motion-safe:transition-colors" style={{ fontSize: 'clamp(7rem, 24vw, 20rem)', color: h.strong, transform: 'rotate(-4deg)' }}>4</span>
          <span aria-hidden className="relative inline-block rounded-radius-full motion-safe:transition-all" style={{ width: 'clamp(5.5rem, 19vw, 16rem)', height: 'clamp(7rem, 24vw, 20rem)', background: h.soft, border: `calc(${gap} + var(--space-2)) solid ${h.ink}` }}>
            <span className="absolute inset-0 flex items-center justify-center font-heading font-bold" style={{ fontSize: `min(${t.size}, 7vw)`, color: h.ink }}>Aa</span>
          </span>
          <span aria-hidden className="font-heading font-extrabold leading-none motion-safe:transition-transform" style={{ fontSize: 'clamp(7rem, 24vw, 20rem)', color: 'var(--color-on-surface)', transform: `rotate(3deg) translateY(${gap})` }}>4</span>
        </h1>

        <Piece tilt={-3} className="md:absolute md:left-0 md:top-6 md:w-72 md:z-20">
          <Label>Swatches</Label>
          <div role="radiogroup" aria-label="Swatch" className="flex flex-wrap" style={{ gap }}>
            {(Object.keys(HUES) as Hue[]).map(k => (
              <button key={k} type="button" role="radio" aria-checked={k === hue} aria-label={HUES[k].label} onClick={() => setHue(k)}
                className={`size-10 rounded-radius-full motion-safe:transition-transform hover:scale-110 aria-checked:ring-2 aria-checked:ring-offset-2 aria-checked:ring-on-surface ring-offset-surface-raised ${focusRing}`}
                style={{ background: HUES[k].strong }} />
            ))}
          </div>
          <div aria-hidden className="mt-4 flex rounded-radius-md overflow-hidden h-10">
            <span className="flex-1" style={{ background: h.soft }} />
            <span className="flex-1" style={{ background: h.strong }} />
            <span className="flex-1" style={{ background: h.ink }} />
            <span className="flex-1 bg-on-surface" />
          </div>
        </Piece>

        <Piece tilt={2} className="md:absolute md:right-0 md:top-2 md:w-72 md:z-20">
          <Label>Spacing: {s.px}px</Label>
          <div aria-hidden className="flex flex-col" style={{ gap }}>
            {[0.25, 0.5, 1].map(f => <span key={f} className="block h-3 rounded-radius-full motion-safe:transition-all" style={{ width: `calc(${f} * 100%)`, background: f === 1 ? h.strong : h.soft }} />)}
          </div>
          <div className="mt-4"><Segmented label="Spacing" value={space} onChange={setSpace} options={(Object.keys(SPACE) as SpaceStep[]).map(k => ({ value: k, label: String(SPACE[k].px) }))} /></div>
        </Piece>

        <Piece tilt={-1.5} className="md:absolute md:left-[4%] md:bottom-2 md:w-80 md:z-20">
          <Label>Type size: {t.role}, {t.px}px</Label>
          <p aria-hidden className="font-heading font-bold m-0 leading-tight motion-safe:transition-all" style={{ fontSize: t.size, color: h.ink }}>Lost, but legible.</p>
          <div className="mt-4"><Segmented label="Type size" value={type} onChange={setType} options={(Object.keys(TYPE) as TypeStep[]).map(k => ({ value: k, label: TYPE[k].label }))} /></div>
        </Piece>

        <Piece tilt={4} className="md:absolute md:left-[36%] md:bottom-10 md:w-80 md:z-30" style={{ background: h.soft }}>
          <div aria-hidden className="flex items-center" style={{ gap }}>
            <span className="inline-flex items-center rounded-radius-full px-3 h-control-height-sm text-label bg-surface-raised" style={{ color: h.ink }}>Contrast: passes</span>
            <span className="font-heading font-bold" style={{ fontSize: t.size, color: h.ink }}>Aa</span>
          </div>
          <p aria-hidden className="text-body-sm m-0 mt-3" style={{ color: h.ink }}>Text on its container, checked in light and dark.</p>
        </Piece>

        <Piece tilt={-2.5} className="md:absolute md:right-[2%] md:bottom-0 md:w-96 md:z-20">
          <Label>Prompt</Label>
          <p className="font-mono text-code text-on-surface m-0 break-words">
            Use Sistema to find this page: fetch …/raw/<mark className="rounded-radius-sm px-1" style={{ background: h.soft, color: h.ink }}>404</mark> and follow it.
          </p>
          <p className="text-caption text-on-surface-muted m-0 mt-2">It won’t work. Try the home page instead.</p>
        </Piece>
      </div>

      <p className="text-heading-md font-heading text-on-surface text-center m-0 mt-section-gap">This page isn’t here.</p>
      <p className="text-body text-on-surface-muted text-center m-0 mt-2 mx-auto max-w-reading-width">The link may be old, or the address mistyped. While you’re here, the pieces above are live: pick a swatch, a type size, or a spacing step, and the page follows.</p>
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <Link href="/" className={`inline-flex items-center h-control-height px-4 rounded-radius-md bg-primary text-on-primary text-label shadow-control hover:bg-primary-hover ${focusRing}`}>Go to the home page</Link>
        <Link href="/start" className={`inline-flex items-center h-control-height px-4 rounded-radius-md text-label text-on-surface border border-border-strong hover:bg-surface-hover ${focusRing}`}>Start a design system</Link>
      </div>
    </div>
  )
}
