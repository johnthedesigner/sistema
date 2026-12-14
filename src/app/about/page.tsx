import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { EntryHero, OutputList, SplitSection } from '@/components/site/EntryPage'
import { Illustration } from '@/components/site/Illustration'

export const metadata: Metadata = pageMetadata('/about')

const link = 'text-link no-underline hover:underline'

export default function AboutPage() {
  return (
    <main>
      <EntryHero eyebrow="About this site" title="How this site is made" raw="/raw/agents"
        lead="Where its look comes from, and what it's built with."
        aside={<Illustration id="mark" priority className="max-w-[320px] mx-auto" />} />

      <SplitSection title="An homage to Monument Valley" aside={<Illustration id="stair" className="max-w-[440px] mx-auto" />}>
        <p className="m-0">
          The scenes on this site, the walkway on the home page and the illustrations around it, are an homage to <a href="https://www.monumentvalleygame.com" className={link}>Monument Valley</a> by <a href="https://ustwogames.co.uk" className={link}>ustwo games</a>. Its isometric grid, its simple lighting, its waypoint markers, and its low-poly look are the game’s. Everything else was imagined to tell Sistema’s story: the steps of <Link href="/start" className={link}>building a design system</Link>, what each one makes, and where you approve it.
        </p>
        <p className="mt-4 mb-0">
          The game is a fitting model. Its levels are built on a deliberately constrained grid, and that constraint is what gives its designers room for so many different puzzles and places. The result is artistic and beautiful, and its rules are part of why. That’s the case for design system foundations too: a small set of decided constraints lets a product grow and stay consistent, and its screens can still be expressive.
        </p>
      </SplitSection>

      <SplitSection flip title="Made with" aside={
        <OutputList plain items={[
          ['Plus Jakarta Sans, Inter, JetBrains Mono', 'The typefaces: headings, text, and code.'],
          ['three.js', 'The scenes and illustrations.', 'https://threejs.org'],
          ['Lucide', 'The icons.', 'https://lucide.dev'],
          ['Next.js and Tailwind CSS', 'The site itself.', 'https://nextjs.org'],
          ['Style Dictionary', 'Compiles the site’s tokens into CSS.', 'https://styledictionary.com'],
          ['culori', 'The color math behind the palette and contrast tools.', 'https://culorijs.org'],
        ]} />
      }>
        <p className="m-0">
          The site’s own design system was built with Sistema, the same way as the <Link href="/examples/relay" className={link}>example project</Link>: a direction, then tokens for color, type, shape, and spacing. <Link href="/how-it-works" className={link}>How Sistema works</Link> shows the process.
        </p>
      </SplitSection>
    </main>
  )
}
