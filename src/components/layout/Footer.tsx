'use client'

/**
 * The footer (owner, 2026-11-28; neutral at rest, 2026-11-29): a large logo
 * above the columns, using the header's lockup, on a very dark neutral. Hovering
 * the logo's blue, red, or yellow shape turns the footer that color, with a
 * transition; the overlaps count as blue, and leaving the logo returns it to
 * neutral. Blue sits one stop darker than the logo so white text passes; red is
 * lighter and yellow darker, with dark text. The divider is one stop darker than
 * each color, and one lighter than the neutral (tokens footer-*, on-footer*,
 * footer-*-line; DECISIONS.md).
 */
import { useState } from 'react'
import { SistemaByJtdLogo, type LogoShape } from '@/components/logos/SistemaByJtdLogo'
import Link from 'next/link'
import { ThemeSwitch } from './ThemeSwitch'

function JohnTheDesignerMark({ size = 16 }: { size?: number }) {
  const w = Math.round(size * (90 / 41))
  return (
    <svg width={w} height={size} viewBox="0 0 90 41" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M33.748 12.8556C33.6767 12.4504 33.9467 12.0641 34.351 11.9926L53.7972 8.55685C54.2015 8.48541 54.5871 8.75594 54.6584 9.16109L56.2437 18.1702C56.315 18.5753 56.045 18.9617 55.6407 19.0331L51.5113 19.7627C51.3091 19.7985 51.1741 19.9916 51.2098 20.1942L52.8597 29.5701C52.931 29.9752 52.661 30.3616 52.2566 30.433L43.2657 32.0216C42.8614 32.093 42.4758 31.8225 42.4045 31.4173L40.7546 22.0415C40.7189 21.8389 40.5262 21.7036 40.324 21.7393L36.1946 22.4689C35.7902 22.5404 35.4047 22.2698 35.3334 21.8647L33.748 12.8556Z" />
      <path d="M22.1508 11.9354C22.1294 11.5246 22.4443 11.1741 22.8543 11.1525L31.9715 10.6737C32.3815 10.6522 32.7313 10.9678 32.7528 11.3786L33.2695 21.2581C33.5763 27.1252 29.0785 32.1307 23.2232 32.4381C17.6175 32.7325 12.8 28.6142 12.1301 23.1142C12.0804 22.7059 12.398 22.3541 12.808 22.3326L22.2964 21.8343C22.5014 21.8236 22.6588 21.6483 22.6481 21.4429L22.1508 11.9354Z" />
      <path d="M59.3772 9.62064L69.1003 11.3385C74.8745 12.3588 78.7301 17.8762 77.7119 23.6621C76.6938 29.448 71.1875 33.3113 65.4132 32.2911L55.6901 30.5732C55.2858 30.5018 55.0158 30.1154 55.0871 29.7103L58.516 10.2249C58.5873 9.81973 58.9729 9.5492 59.3772 9.62064Z" />
    </svg>
  )
}

const FOOTER_NAV = [
  {
    label: 'Get started',
    links: [
      { label: 'How Sistema works', href: '/how-it-works' },
      { label: 'Start a design system', href: '/start' },
      { label: 'Upgrade what you have', href: '/upgrade' },
      { label: 'Maintain your system', href: '/maintain' },
      { label: 'Connect the MCP server', href: '/connect' },
      { label: 'All plays', href: '/plays' },
    ],
  },
  {
    label: 'Learn',
    links: [
      { label: 'Guides', href: '/guides' },
      { label: 'Example project', href: '/examples/relay' },
      { label: 'Reference', href: '/reference' },
      { label: 'Opinions', href: '/reference/opinions' },
      { label: 'Rules', href: '/reference/rules' },
      { label: 'For agents', href: '/agents' },
      { label: 'About this site', href: '/about' },
    ],
  },
  {
    label: 'Tools',
    links: [
      { label: 'Palette', href: '/tools/palette' },
      { label: 'Contrast', href: '/tools/contrast' },
      { label: 'Type scale', href: '/tools/type-scale' },
      { label: 'Specimen', href: '/tools/specimen' },
      { label: 'Token validator', href: '/tools/validate' },
      { label: 'Dark mode', href: '/tools/dark-mode' },
      { label: 'Figma export', href: '/tools/figma' },
      { label: 'Sources', href: '/sources' },
      { label: 'Privacy', href: '/privacy' },
    ],
  },
]

type Tone = LogoShape | 'neutral'
/** bg and text for each background; line and track are one stop darker, for the divider and the theme switch. */
const TONE: Record<Tone, { bg: string; line: string; track: string }> = {
  neutral: { bg: 'bg-footer-neutral text-on-footer', line: 'border-footer-neutral-line', track: 'bg-footer-neutral-line' },
  blue: { bg: 'bg-footer-blue text-on-footer', line: 'border-footer-blue-line', track: 'bg-footer-blue-line' },
  red: { bg: 'bg-footer-red text-on-footer-red', line: 'border-footer-red-line', track: 'bg-footer-red-line' },
  yellow: { bg: 'bg-footer-yellow text-on-footer-yellow', line: 'border-footer-yellow-line', track: 'bg-footer-yellow-line' },
}

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current rounded-radius-sm'

export function SiteFooter() {
  const [tone, setTone] = useState<Tone>('neutral')
  return (
    <footer className={`mt-section-gap transition-colors duration-500 motion-reduce:transition-none ${TONE[tone].bg}`}>
      <div className="max-w-[1180px] mx-auto px-5 md:px-10">
        <div className="pt-14 md:pt-20 pb-10 md:pb-14">
          {/*
            The header's lockup without "by JTD". With the columns side by side
            (1.2fr 1fr 1fr 1fr, 2.5rem gaps), it's sized so "Sistema" (x 215.8 of 584 in
            the artwork) starts at the second column and the icon spans about the
            first: width = (second column's offset) x 584 / 215.8. Stacked, it's full width.
          */}
          <SistemaByJtdLogo height={224} withBy={false} onShape={s => setTone(s ?? 'neutral')} className="block w-full h-auto md:w-[calc((((100%_-_7.5rem)*1.2/4.2)_+_2.5rem)*2.8499)]" />
        </div>
        <div className="pb-12 grid grid-cols-1 md:grid-cols-[1.2fr_repeat(3,1fr)] gap-10">
          <p className="m-0 text-body max-w-[300px]">
            A method and tools for building a design system with your AI coding agent, in your own repository.
          </p>
          {FOOTER_NAV.map(section => (
            <div key={section.label}>
              <p className="m-0 mb-3 text-label font-semibold">{section.label}</p>
              <ul className="list-none p-0 m-0 flex flex-col gap-2">
                {section.links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className={`no-underline hover:underline underline-offset-4 text-body-sm text-current ${focusRing}`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={`pt-5 pb-20 md:pb-24 flex flex-wrap items-center gap-x-5 gap-y-3 border-t transition-colors duration-500 motion-reduce:transition-none ${TONE[tone].line}`}>
          <a href="https://johnthedesigner.com" target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 no-underline hover:underline underline-offset-4 text-caption text-current ${focusRing}`}>
            <JohnTheDesignerMark size={14} />
            Built by John the Designer
          </a>
          <span className="text-caption">Public beta</span>
          <div className="ml-auto"><ThemeSwitch onColor trackClass={TONE[tone].track} /></div>
        </div>
      </div>
    </footer>
  )
}
