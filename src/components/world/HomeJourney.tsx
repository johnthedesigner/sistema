'use client'

/**
 * The home page's hero and its walk through building a design system, over the world (D59 to D61).
 *
 * The scene fills the screen behind the text on wide screens, with its focus right of center and a
 * scrim behind the text. On phones the hero comes first; then the scene fills the screen, its focus
 * raised, and the steps show one at a time at the bottom over the fog, like slides: the sections
 * still set the step as you scroll, but they're invisible spacers, and the slide changes only when
 * a section crosses the middle. Previous and Next stay in place under the slide.
 *
 * At the hero, "See how it works" sits on the scene just under the first activator and goes
 * straight to step 1, which introduces the rest. It shows only while the orb is at rest at the start
 * (the scene's `onSettle`), so scrolling back up doesn't bring it back before the orb does. A back-to-top button shows once you've scrolled. Where you've read to sets where the orb goes: the hero is step 0, and each
 * section's step follows the scene's items (`homeStory`'s order, tested against WORLD_ITEMS).
 *
 * The text is the page: without script or WebGL it reads the same, and the scene is left out.
 * three.js loads after the page is idle, only in browsers with WebGL.
 */
import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, Check, Flag } from 'lucide-react'
import type { StoryStep } from '@/lib/journey/story'

type World = { setGoal(n: number): void; /* onSettle is passed in createWorld's options */ resize(): void; setTheme(t: string): void; setReduce(b: boolean): void; dispose(): void; screenOf(id: string): { x: number; y: number } | null }

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'
const button = `inline-flex items-center h-control-height-sm px-3 rounded-radius-md border border-border-strong bg-surface-raised text-on-surface text-body-sm hover:bg-surface-hover disabled:opacity-40 disabled:pointer-events-none transition-colors motion-reduce:transition-none ${focusRing}`

/** Wide screens: the scene behind the text. Narrower: the scene on top. Matches Tailwind's md. */
const WIDE = '(min-width: 768px)'
/** Where a section's middle must cross to become current: mid-screen, or on phones in the text below the scene. */
const line = () => 0.5
/** The corner buttons' look (the "For agents" button in ui.tsx). */
const pill = `inline-flex items-center gap-2 h-control-height-sm px-3 rounded-radius-full bg-surface-overlay shadow-overlay text-caption text-on-surface-muted hover:text-on-surface ${focusRing}`

function siteTheme(): 'light' | 'dark' {
  const t = document.documentElement.getAttribute('data-theme')
  if (t === 'light' || t === 'dark') return t
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

export function HomeJourney({ hero, steps }: { hero: ReactNode; steps: StoryStep[] }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const world = useRef<World | null>(null)
  const goal = useRef(0)
  const [cur, setCur] = useState(0) // the current step: 0 is the hero, then 1 to n
  const [scene, setScene] = useState(true) // false when the browser has no WebGL
  const [pin, setPin] = useState<{ x: number; y: number } | null>(null) // the first activator on screen
  const [home, setHome] = useState(true) // the orb is at rest at the start, so the cue belongs on the scene
  const [top, setTop] = useState(false) // show back to top
  const [onStage, setOnStage] = useState(false) // the scene fills the screen (phones: the slides show)
  const stage = useRef<HTMLDivElement>(null)

  // Load the world once the page is idle.
  useEffect(() => {
    if (!hasWebGL()) { setScene(false); return }
    let gone = false
    const reduceQ = matchMedia('(prefers-reduced-motion: reduce)'), darkQ = matchMedia('(prefers-color-scheme: dark)')
    const place = () => setPin(world.current?.screenOf('assess') ?? null)
    const start = () => import('./world.js').then(m => {
      if (gone || !canvas.current) return
      world.current = m.createWorld(canvas.current, { theme: siteTheme(), reduce: reduceQ.matches, goal: goal.current, offset: () => (matchMedia(WIDE).matches ? 0.36 : 0), offsetY: () => (matchMedia(WIDE).matches ? 0 : 0.25), onSettle: (at: number) => setHome(at === 0) }) as World
      place()
    }).catch(() => setScene(false))
    const ric = typeof window.requestIdleCallback === 'function'
    const idle = ric ? window.requestIdleCallback(() => void start(), { timeout: 1200 }) : setTimeout(() => void start(), 300)
    const onTheme = () => world.current?.setTheme(siteTheme())
    const onReduce = () => world.current?.setReduce(reduceQ.matches)
    const onResize = () => { world.current?.resize(); if (goal.current === 0) place() }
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
      setCur(goal.current)
    }), { rootMargin: '-48% 0px -48% 0px' })
    let io = make()
    sections.forEach(s => io.observe(s))
    const wide = matchMedia(WIDE)
    const remake = () => { io.disconnect(); io = make(); sections.forEach(s => io.observe(s)) }
    wide.addEventListener('change', remake)
    return () => { io.disconnect(); wide.removeEventListener('change', remake) }
  }, [])

  // Whether the scene is on screen; on phones the slides then carry their own back-to-top.
  useEffect(() => {
    if (!stage.current) return
    const io = new IntersectionObserver(([e]) => setOnStage(e.isIntersecting), { threshold: 0.6 })
    io.observe(stage.current)
    return () => io.disconnect()
  }, [scene])

  // Back to top, once the hero is out of view.
  useEffect(() => {
    const on = () => setTop(window.scrollY > window.innerHeight * 0.9)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const go = (key: string) => {
    const el = root.current?.querySelector<HTMLElement>(`[data-key="${key}"]`)
    if (!el) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + el.offsetHeight / 2 - window.innerHeight * line(), behavior: reduced() ? 'auto' : 'smooth' })
  }

  const keys = steps.map(s => s.key)
  // Numbers for the steps that aren't approvals or the finish.
  let count = 0
  const numbers = steps.map(st => (st.label === 'Your approval' || st.key === 'finished' ? 0 : ++count))
  const body = (st: StoryStep, i: number) => {
    const gate = st.label === 'Your approval', done = st.key === 'finished'
    return (
      <>
        <div className="flex items-center gap-3 mb-2 md:mb-3">
          {/* DESIGN.md: numbered steps are inverse circles; approvals and the finish, inverse squares with their icon. */}
          <span aria-hidden="true" className={`w-8 h-8 grid place-items-center text-label bg-surface-inverse text-on-surface-inverse ${gate || done ? 'rounded-radius-sm' : 'rounded-radius-full'}`}>
            {gate ? <Check size={16} strokeWidth={2.2} /> : done ? <Flag size={15} strokeWidth={2} /> : numbers[i]}
          </span>
          {st.label && <span className="text-label text-on-surface-faint">{st.label}</span>}
        </div>
        <h3 className="text-heading-md md:text-heading-lg font-heading m-0">{st.title}</h3>
        <p className="text-body text-on-surface-muted m-0 mt-2">{st.text}</p>
        {st.files.length > 0 && <p className="font-mono text-code text-on-surface-faint m-0 mt-3 break-words">{st.files.join(', ')}</p>}
      </>
    )
  }
  // After the last step: start one, or read more.
  const end = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Link href="/start" className={`inline-flex items-center h-control-height-sm px-3 rounded-radius-md text-body-sm bg-primary text-on-primary hover:bg-primary-hover shadow-control no-underline transition-colors motion-reduce:transition-none ${focusRing}`}>Start a design system</Link>
      <Link href="/how-it-works" className={`inline-flex items-center gap-1 text-body-sm text-link no-underline hover:underline rounded-radius-sm ${focusRing}`}>How Sistema works <ArrowRight size={14} aria-hidden="true" /></Link>
    </div>
  )
  const cue = (
    <>See how it works <ArrowDown size={14} aria-hidden="true" /></>
  )
  // On phones with the scene, sections are invisible spacers and the slide shows the text.
  const spacer = scene ? 'max-md:opacity-0 max-md:pointer-events-none' : ''
  const nav = scene ? 'hidden md:flex' : 'flex'
  return (
    <div ref={root} className="grid grid-cols-1">
      {/* The scene. Wide: behind both the hero and the steps. Phones: full screen behind the steps, with the slides. */}
      {scene && (
        <div ref={stage} className="col-start-1 row-start-2 md:row-start-1 md:row-span-2 self-start sticky top-[60px] z-0 h-[calc(100svh-60px)] md:h-[calc(100vh-60px)] bg-surface overflow-hidden">
          <canvas ref={canvas} aria-hidden="true" className="block w-full h-full" />
          <div aria-hidden="true" className="hidden md:block absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,var(--color-surface)_0,color-mix(in_srgb,var(--color-surface)_82%,transparent)_max(320px,28%),transparent_max(600px,50%))]" />
          {/* At the hero: just under the first activator, straight to step 1. */}
          {pin && (
            <button type="button" onClick={() => go(keys[0])} tabIndex={cur === 0 && home ? 0 : -1} aria-hidden={!(cur === 0 && home)}
              style={{ left: pin.x, top: pin.y + 28 }}
              className={`${pill} absolute -translate-x-1/2 text-label text-on-surface transition-opacity duration-200 motion-reduce:transition-none ${cur === 0 && home ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
              {cue}
            </button>
          )}
          <div className={`md:hidden absolute inset-x-0 bottom-0 pt-14 px-5 pb-5 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-surface)_75%,transparent)_0,color-mix(in_srgb,var(--color-surface)_75%,transparent)_calc(100%-3.5rem),transparent)] transition-opacity duration-200 motion-reduce:transition-none ${cur === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            {/* The current slide sets the panel's height, so the fog behind the text covers only the text and a short
                fade above it; the others sit at its foot, faded out, while they leave and arrive. */}
            <div aria-hidden="true" className="relative">
              {steps.map((st, i) => (
                // The outgoing slide fades and rises first; the incoming one follows, rising into place from below.
                <div key={st.key} className={`transition ease-out motion-reduce:transition-none ${
                  i + 1 === cur ? 'relative opacity-100 translate-y-0 duration-200 delay-150' : `absolute inset-x-0 bottom-0 opacity-0 duration-150 pointer-events-none ${i + 1 < cur ? '-translate-y-3' : 'translate-y-3'}`
                }`}>{body(st, i)}</div>
              ))}
            </div>
            {cur === keys.length && <div className="mt-4">{end}</div>}
            <div className="flex gap-2 mt-4">
              <button type="button" className={button} disabled={cur <= 1} onClick={() => go(keys[cur - 2])}>Previous</button>
              {cur < keys.length && <button type="button" className={button} onClick={() => go(keys[cur])}>Next</button>}
              {/* Back to top, clear of the "For agents" button in the corner. */}
              <button type="button" aria-label="Back to top" className={`${button} ml-auto mr-12`} onClick={() => window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })}><ArrowUp size={14} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      )}

      <div className="col-start-1 row-start-1 relative z-[1] max-w-[1180px] w-full mx-auto px-5 md:px-10 pointer-events-none" data-goal="0">
        <div className="pointer-events-auto min-h-[auto] md:min-h-[calc(100vh-60px)] flex flex-col justify-center py-10 md:py-16 max-w-[520px]">
          {hero}
          {/* Without the scene (or before it's placed), and on phones, where the scene comes after the hero, the cue sits under the hero. */}
          <p className={`mt-10 mb-0 ${scene && pin ? 'md:hidden' : ''}`}>
            <a href="#how-it-works" className={`inline-flex items-center gap-1.5 text-label text-on-surface-muted no-underline hover:text-on-surface rounded-radius-sm ${focusRing}`}>{cue}</a>
          </p>
        </div>
      </div>

      {/* On phones with the scene, a lead-in of scenery before step 1, so the scene has settled into place when the slides begin. */}
      <div className={`col-start-1 row-start-2 relative z-[1] max-w-[1180px] w-full mx-auto px-5 md:px-10 pointer-events-none ${scene ? 'max-md:pt-[45svh]' : ''}`}>
        {steps.map((step, i) => (
          <section key={step.key} id={i === 0 ? 'how-it-works' : undefined} data-goal={i + 1} data-key={step.key}
            className={`scroll-mt-20 pointer-events-auto flex flex-col justify-center max-w-[44ch] py-10 ${spacer} ${i === steps.length - 1 ? 'min-h-[70vh] md:min-h-screen' : 'min-h-[70vh] md:min-h-[80vh]'}`}>
            {body(step, i)}
            <div className={`gap-2 mt-6 ${nav}`}>
              {i > 0 && <button type="button" className={button} onClick={() => go(keys[i - 1])}>Previous</button>}
              {i < steps.length - 1 && <button type="button" className={button} onClick={() => go(keys[i + 1])}>Next</button>}
              {i === steps.length - 1 && end}
            </div>
          </section>
        ))}
      </div>

      <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })}
        className={`${pill} fixed z-30 right-4 bottom-14 md:right-6 md:bottom-[68px] print:hidden transition-opacity duration-200 motion-reduce:transition-none ${top ? 'opacity-100' : 'opacity-0 pointer-events-none'} ${scene && onStage ? 'max-md:hidden' : ''}`}
        tabIndex={top ? 0 : -1}>
        <ArrowUp size={14} aria-hidden="true" /><span className="hidden sm:inline">Back to top</span>
      </button>
    </div>
  )
}
