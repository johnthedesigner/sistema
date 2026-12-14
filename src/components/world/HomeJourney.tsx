'use client'

/**
 * The home page's hero and its walk through building a design system, over the world (D59 to D61).
 *
 * The scene fills the screen behind the text on wide screens, with its focus right of center and a
 * scrim behind the text; on phones it sits at the top, under the header, above the text, and the
 * hero comes before it. Where you've read to sets where the orb goes: the hero is step 0, and each
 * section's step follows the scene's items (`homeStory`'s order, tested against WORLD_ITEMS).
 *
 * The text is the page: without script or WebGL it reads the same, and the scene is left out.
 * three.js loads after the page is idle, only in browsers with WebGL.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Flag } from 'lucide-react'
import type { StoryStep } from '@/lib/journey/story'

type World = { setGoal(n: number): void; resize(): void; setTheme(t: string): void; setReduce(b: boolean): void; dispose(): void }

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'
const button = `inline-flex items-center h-control-height-sm px-3 rounded-radius-md border border-border-strong bg-surface-raised text-on-surface text-body-sm hover:bg-surface-hover transition-colors motion-reduce:transition-none ${focusRing}`

/** Wide screens: the scene behind the text. Narrower: the scene on top. Matches Tailwind's md. */
const WIDE = '(min-width: 768px)'
/** Where a section's middle must cross to become current: mid-screen, or on phones in the text below the scene. */
const line = () => (matchMedia(WIDE).matches ? 0.5 : 0.74)

function siteTheme(): 'light' | 'dark' {
  const t = document.documentElement.getAttribute('data-theme')
  if (t === 'light' || t === 'dark') return t
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

export function HomeJourney({ hero, title, text, steps }: { hero: ReactNode; title: string; text: string; steps: StoryStep[] }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const world = useRef<World | null>(null)
  const goal = useRef(0)
  const [scene, setScene] = useState(true) // false when the browser has no WebGL

  // Load the world once the page is idle.
  useEffect(() => {
    if (!hasWebGL()) { setScene(false); return }
    let gone = false
    const reduceQ = matchMedia('(prefers-reduced-motion: reduce)'), darkQ = matchMedia('(prefers-color-scheme: dark)')
    const start = () => import('./world.js').then(m => {
      if (gone || !canvas.current) return
      world.current = m.createWorld(canvas.current, { theme: siteTheme(), reduce: reduceQ.matches, goal: goal.current, offset: () => (matchMedia(WIDE).matches ? 0.36 : 0) }) as World
    }).catch(() => setScene(false))
    const ric = typeof window.requestIdleCallback === 'function'
    const idle = ric ? window.requestIdleCallback(() => void start(), { timeout: 1200 }) : setTimeout(() => void start(), 300)
    const onTheme = () => world.current?.setTheme(siteTheme())
    const onReduce = () => world.current?.setReduce(reduceQ.matches)
    const onResize = () => world.current?.resize()
    const mo = new MutationObserver(onTheme)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    darkQ.addEventListener('change', onTheme)
    reduceQ.addEventListener('change', onReduce)
    window.addEventListener('resize', onResize)
    return () => {
      gone = true
      if (ric) window.cancelIdleCallback(idle as number); else clearTimeout(idle as ReturnType<typeof setTimeout>)
      mo.disconnect(); darkQ.removeEventListener('change', onTheme); reduceQ.removeEventListener('change', onReduce); window.removeEventListener('resize', onResize)
      world.current?.dispose(); world.current = null
    }
  }, [])

  // The section crossing the line sets the orb's stop.
  useEffect(() => {
    const sections = [...(root.current?.querySelectorAll<HTMLElement>('[data-goal]') ?? [])]
    const make = () => new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return
      goal.current = Number((e.target as HTMLElement).dataset.goal)
      world.current?.setGoal(goal.current)
    }), { rootMargin: matchMedia(WIDE).matches ? '-48% 0px -48% 0px' : '-73% 0px -25% 0px' })
    let io = make()
    sections.forEach(s => io.observe(s))
    const wide = matchMedia(WIDE)
    const remake = () => { io.disconnect(); io = make(); sections.forEach(s => io.observe(s)) }
    wide.addEventListener('change', remake)
    return () => { io.disconnect(); wide.removeEventListener('change', remake) }
  }, [])

  const go = (key: string) => {
    const el = root.current?.querySelector<HTMLElement>(`[data-key="${key}"]`)
    if (!el) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + el.offsetHeight / 2 - window.innerHeight * line(), behavior: reduce ? 'auto' : 'smooth' })
  }

  const keys = ['how-it-works', ...steps.map(s => s.key)]
  let n = 0
  return (
    <div ref={root} className="grid grid-cols-1">
      {/* The scene. Wide: behind both the hero and the steps. Phones: on top of the steps. */}
      {scene && (
        <div aria-hidden="true" className="col-start-1 row-start-2 md:row-start-1 md:row-span-2 self-start sticky top-[60px] z-10 md:z-0 h-[50vh] md:h-[calc(100vh-60px)] bg-surface overflow-hidden">
          <canvas ref={canvas} className="block w-full h-full" />
          <div className="hidden md:block absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,var(--color-surface)_0,color-mix(in_srgb,var(--color-surface)_82%,transparent)_max(320px,28%),transparent_max(600px,50%))]" />
        </div>
      )}

      <div className="col-start-1 row-start-1 relative z-[1] max-w-[1180px] w-full mx-auto px-5 md:px-10" data-goal="0">
        <div className="min-h-[auto] md:min-h-[calc(100vh-60px)] flex flex-col justify-center py-10 md:py-16 max-w-[600px]">{hero}</div>
      </div>

      <div className="col-start-1 row-start-3 md:row-start-2 relative z-[1] max-w-[1180px] w-full mx-auto px-5 md:px-10 pointer-events-none">
        <section id="how-it-works" data-goal="0" data-key="how-it-works" className="scroll-mt-20 pointer-events-auto min-h-[60vh] md:min-h-[80vh] flex flex-col justify-center max-w-[44ch] py-10">
          <h2 className="text-heading-xl font-heading m-0">{title}</h2>
          <p className="text-body text-on-surface-muted mt-4 mb-0">{text}</p>
          <div className="flex gap-2 mt-6"><button type="button" className={button} onClick={() => go(keys[1])}>Next</button></div>
        </section>
        {steps.map((step, i) => {
          const gate = step.label === 'Your approval'
          const done = step.key === 'finished'
          if (!gate && !done) n++
          return (
            <section key={step.key} data-goal={i + 1} data-key={step.key}
              className={`pointer-events-auto flex flex-col justify-center max-w-[44ch] py-10 ${i === steps.length - 1 ? 'min-h-[70vh] md:min-h-screen' : 'min-h-[60vh] md:min-h-[80vh]'}`}>
              <div className="flex items-center gap-3 mb-3">
                {/* DESIGN.md: numbered steps are inverse circles; approvals and the finish, inverse squares with their icon. */}
                <span aria-hidden="true" className={`w-8 h-8 grid place-items-center text-label bg-surface-inverse text-on-surface-inverse ${gate || done ? 'rounded-radius-sm' : 'rounded-radius-full'}`}>
                  {gate ? <Check size={16} strokeWidth={2.2} /> : done ? <Flag size={15} strokeWidth={2} /> : n}
                </span>
                {step.label && <span className="text-label text-on-surface-faint">{step.label}</span>}
              </div>
              <h3 className="text-heading-lg font-heading m-0">{step.title}</h3>
              <p className="text-body text-on-surface-muted m-0 mt-2">{step.text}</p>
              {step.files.length > 0 && <p className="font-mono text-code text-on-surface-faint m-0 mt-3 break-words">{step.files.join(', ')}</p>}
              <div className="flex gap-2 mt-6">
                <button type="button" className={button} onClick={() => go(keys[i])}>Previous</button>
                {i < steps.length - 1 && <button type="button" className={button} onClick={() => go(keys[i + 2])}>Next</button>}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
