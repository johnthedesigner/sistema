---
# Generated from tokens/src by `npm run tokens`. Do not edit.
name: "Sistema"
colors:
  surface: "#FBFBFC"
  surface-raised: "#FFFFFF"
  surface-overlay: "#FFFFFF"
  surface-subtle: "#FBFBFC"
  surface-featured: "#FFFFFF"
  surface-hover: "#F2F3F5"
  surface-selected: "#E6E8EB"
  surface-highlight: "#F2F3F5"
  surface-inverse: "#202329"
  on-surface-inverse: "#FBFBFC"
  surface-brand: "#0654BE"
  on-surface-brand: "#FFFFFF"
  on-surface: "#171B20"
  on-surface-muted: "#484C54"
  on-surface-faint: "#555A61"
  on-surface-disabled: "#979CA4"
  border: "#DADCE1"
  border-strong: "#747981"
  border-focus: "#2073F0"
  primary: "#1163D8"
  primary-hover: "#0047A7"
  on-primary: "#FFFFFF"
  primary-container: "#DBE9FF"
  on-primary-container: "#00317B"
  link: "#0654BE"
  secondary: "#31363D"
  secondary-hover: "#202329"
  on-secondary: "#FFFFFF"
  secondary-container: "#E6E8EB"
  on-secondary-container: "#31363D"
  error: "#b01c1c"
  error-hover: "#85080d"
  on-error: "#FFFFFF"
  error-container: "#ffe2dd"
  on-error-container: "#710408"
  warning: "#763e02"
  on-warning: "#FFFFFF"
  warning-container: "#ffe3d0"
  on-warning-container: "#562a00"
  success: "#08682c"
  on-success: "#FFFFFF"
  success-container: "#ccf2d1"
  on-success-container: "#003f17"
  info: "#164fcd"
  on-info: "#FFFFFF"
  info-container: "#dde9ff"
  on-info-container: "#002991"
  brand-yellow: "#FFCC33"
  brand-red: "#E60026"
  brand-blue: "#0070FF"
  section-start: "#dde9ff"
  on-section-start: "#002991"
  section-plays: "#ffe2dd"
  on-section-plays: "#710408"
  section-guides: "#ccf2d1"
  on-section-guides: "#003f17"
  section-tools: "#ffe6a8"
  on-section-tools: "#542b00"
  section-reference: "#eee4ff"
  on-section-reference: "#500788"
  highlight: "#f6c948"
  brand-yellow-subtle: "#fff3d3"
  footer-neutral: "#171B20"
  footer-blue: "#1163D8"
  footer-red: "#F64C4C"
  footer-yellow: "#E5B93B"
  on-footer: "#FFFFFF"
  on-footer-yellow: "#171B20"
  on-footer-red: "#171B20"
  footer-neutral-line: "#282C33"
  footer-blue-line: "#0654BE"
  footer-red-line: "#E33238"
  footer-yellow-line: "#D2A82D"
typography:
  display: { fontFamily: "Plus Jakarta Sans", fontSize: 76, fontWeight: 700, lineHeight: 1.02 }
  title: { fontFamily: "Plus Jakarta Sans", fontSize: 49, fontWeight: 700, lineHeight: 1.1 }
  heading-xl: { fontFamily: "Plus Jakarta Sans", fontSize: 39, fontWeight: 700, lineHeight: 1.15 }
  heading-lg: { fontFamily: "Plus Jakarta Sans", fontSize: 31, fontWeight: 600, lineHeight: 1.2 }
  heading-md: { fontFamily: "Plus Jakarta Sans", fontSize: 25, fontWeight: 600, lineHeight: 1.3 }
  heading-sm: { fontFamily: "Plus Jakarta Sans", fontSize: 20, fontWeight: 600, lineHeight: 1.35 }
  body-lg: { fontFamily: "Inter", fontSize: 20, fontWeight: 400, lineHeight: 1.6 }
  body: { fontFamily: "Inter", fontSize: 16, fontWeight: 400, lineHeight: 1.6 }
  body-sm: { fontFamily: "Inter", fontSize: 13, fontWeight: 400, lineHeight: 1.5 }
  label: { fontFamily: "Inter", fontSize: 13, fontWeight: 500, lineHeight: 1.35 }
  caption: { fontFamily: "Inter", fontSize: 12, fontWeight: 400, lineHeight: 1.4 }
  code: { fontFamily: "JetBrains Mono", fontSize: 13, fontWeight: 400, lineHeight: 1.6 }
rounded:
  none: 0
  sm: 6
  md: 8
  lg: 12
  xl: 16
  full: 9999
spacing:
  0: 0
  1: 4
  2: 8
  3: 12
  4: 16
  5: 20
  6: 24
  8: 32
  10: 40
  12: 48
  16: 64
  20: 80
  24: 96
---

<!-- This project follows Sistema. To continue, fetch the URL in sistema.json "continue". -->

## Overview

Sistema's site explains a method for building design systems with an AI agent, for designers and engineers. It should feel calm and editorial, with a recognizable brand, and show the craft it teaches.

**What the site needs:**
- Long guides are comfortable to read, with clear headings and tables.
- The one action that matters, copying a prompt, is never in doubt.
- Reference (plays, rules, opinions) is easy to scan and link to.
- The brand is recognizable without competing with the content.
- It works as well in dark as in light.

**Direction values** (the owner's answers, waiting for approval):
- How much color: brand.
- Accent seed: #0070FF (fixed, the brand blue). Brand marks: yellow #FFCC33 and red #E60026, for the logo and brand moments only.
- Grays: tinted toward the blue, seed #6D727A (proposed: warm).
- Control radius 8px; chips fully round.
- Panels separate by tone.
- Typefaces: Inter for text and interface; Plus Jakarta Sans for headings and the logo lockups (changed from Fraunces, 2026-11-28).
- Density: comfortable. Theme: light first, with dark.
- Rendering: https://sistema-git-v2-jtd-604ef502.vercel.app/api/specimen?accent=%230070FF&neutral=tinted&presence=brand&radius=8&chips=pill&separation=tone&density=comfortable&font=Inter&display_font=Fraunces&theme=light&layout=article&format=html
- Role stops: surface gray 50; surface-raised white; surface-hover gray 100; surface-selected gray 150; surface-inverse gray 850; surface-brand blue 600; on-surface gray 900 (850 until 2026-11-28); on-surface-muted gray 650; on-surface-faint gray 600; border gray 200; border-strong gray 450; border-focus blue 500; primary blue 550; primary-hover blue 650; primary-container blue 150; link blue 600.

**What stands out:**

| Screen | Featured | Quiet | Brand or inverse block |
|---|---|---|---|
| Home | The prompt box | Navigation, narrative sections | One brand band near the end |
| Guide | Nothing; the text leads | "On this page", related plays | None |
| Play or workflow | The prompt box | Contract details, rules | None |
| Reference lists | Nothing | Filters | None |
| Tools | The tool's result | Controls | None |

## Colors

- **Surfaces:** the page (`surface`), panels and cards (`surface-raised`), menus and dialogs (`surface-overlay`), quiet zones such as the guide sidebar (`surface-subtle`), and the emphasis surfaces `surface-featured`, `surface-inverse`, and `surface-brand`, each with its `on-*` text role.
- **Text:** `on-surface`, `on-surface-muted` for secondary text, `on-surface-faint` for captions and metadata.
- **Accent:** the brand blue as `primary` (buttons, focus, selection outlines) and `link`, which is dark enough for small text. Blue is used at full strength or not at all: no pale blue fills. The rest is neutral and high-contrast, with the inverse surface for marks that need weight (2026-11-28).
- **Brand marks:** yellow and red appear in the logo and deliberate brand moments only, never as status. Red never means an error.
- **Grays** lean toward the blue, so the chrome and the accent feel of a piece.
- **Feedback:** error, warning, success, and info from their own ramps, as small marks and in message icons and titles.
- **States:** `surface-hover` and `surface-selected` are gray steps; a chosen option adds a blue outline.
- What stands out on each screen is in the Overview.

## Typography

- **Inter** for text and interface; **Plus Jakarta Sans** for headings and the logo lockups; **JetBrains Mono** for code, because the site shows prompts, token names, and code throughout.
- Roles: `display`, `heading-xl`, `heading-lg`, `heading-md`, `heading-sm`, `body-lg`, `body`, `body-sm`, `label`, `caption`, `code`. Sizes come from the type scale tool.
- Hierarchy by size and the heading face, with page titles at the title role (49px, bold) on wide screens and headlines at display (76px, bold); weight for labels and emphasis. Tabular figures in tables.
- Reading text keeps a comfortable line length; guides cap their column width.

## Layout

- A 4px spacing scale. Comfortable density.
- Spacing grows from inside components (4 to 12px) to between groups (16 to 32px) to between page sections (48 to 96px).
- Pages sit in a centered container with a side gutter; guides add a reading column and an "On this page" rail on wide screens.

## Elevation & Depth

- Panels and cards separate from the page by tone, without outlines or shadows.
- Menus, popovers, dialogs, and toasts float on the overlay shadow; the featured item, such as the prompt box, lifts on the featured shadow.
- In dark, surfaces step one stop at a time, and shadows are stronger.
- Borders have a job: form fields, secondary buttons, table rows, and code blocks.

## Shapes

- Controls at 8px. Small parts (checkboxes, tags) below that; panels and cards above; the featured item and floating layers the roundest.
- Chips and badges are fully round.

## Components

- **Navigation** with the current section on a gray fill (`surface-selected`): the three goals, Start, Upgrade, and Maintain, then Tools, then Library (a menu: How Sistema works, Example project, and Connect, then Plays, Guides, and Reference, each with a line under it).
- **The prompt box**, the featured item on the home, entry, workflow, and play pages: equal padding to what you see, the controls a padding's width below the text, "Copied" shown in the button. On the home page, it opens on the MCP request, with a small segmented switch (Use the MCP server, Paste a prompt) under the box; other pages open on the prompt with the switch above. On the home page, the three choices are tabs (Start, Upgrade, Maintain) in a segmented control over a raised box that names and describes the chosen one; elsewhere they're cards. Maintain opens its routes as a radio group joined to the card by a blue outline and notch, with one route always selected.
- **Goal pages' steps** (`JourneySteps`, Start and Upgrade): the steps from the play contracts, grouped by phase, each with its number, title (a link to the play), "· if you want it" when optional, description, files in code type, and the tools it uses as links; approvals as the inverse cards; on Start, a flag line where you can stop before Patterns. Maintain lists the session's first step, then its routes. "What it draws on" lists the guides and tools as chips and counts the rules.
- **Illustrated cards** (`IllustratedCard`: the workflow cards, the tools index, Maintain's route groups; one component, no variants elsewhere): the illustration in a fixed-height box, a label, the title as the card's link when it has one, a description, and a footer in the flow right after it (a link, the plays that use it, or a list of routes). On hover or focus the card rises slightly onto the featured shadow with an ease-out curve (300ms), and its illustration plays; no color change.
- **Route groups** (Maintain): illustrated cards (the same component as the workflow and tool cards, with a larger title and no link of their own) for Add, Check, Change, and Plan, then their routes without numbers: a route that's one play is its title, linked; several plays are listed under it in order; the token build and Figma are one line.
- **Downloads in a list** (`OutputList download`, the skills on Connect): each row has its file name and a line, and a Download button on the right.
- **Balanced sections** (V8.12, `EntryPage.tsx`; Start is the reference): content uses the full column, never a narrow strip on the left. A hero with an illustration on the right (`EntryHero`); a long section with its title and a line under it sticky on the left (`StickySection`); other sections with text on the left and something to look at on the right, alternating sides (`SplitSection`): an illustration, a screenshot stack, a list of outputs (`OutputList`), or chips. A grid of cards takes the full width under its title (`WideSection`). Index pages put their groups in two columns on wide screens; the workflows index uses illustrated cards.
- **Entry pages** (start, upgrade, maintain, connect): a hero with room above and below its prompt, then sections separated by space alone, never by rules or alternating backgrounds.
- **Documentation pages** (Reference, guides, file formats): breadcrumbs, a reading column, and a sticky "On this page" rail with sections in label weight (with counts where they help) and their subitems smaller and indented. Content is laid out as text, not folded away.
- **No rules between sections.** Pages separate sections by space (and headings), never by horizontal rules. Hairlines stay only between rows inside one panel: index lists, tables, results, menus.
- **Index lists**: one column, alphabetical, in a raised panel with hairlines between rows. Long lists group by topic, each group headed by its icon badge and a count; groups follow the narrative order.
- **Icons**: one set (Lucide), at a 1.7 to 1.8 stroke. Each topic and each kind of item (play, workflow, guide, rule, opinion, file, source, tool) has one icon, used everywhere it appears. Icon badges sit in a gray square (`surface-selected`). Count labels pair a kind's icon with its number.
- **Approval cards**: the inverse surface with the approval check icon. Numbered steps use inverse circles. In a list of steps (the home page's Start run), approvals and the finish are inverse rounded squares with their icon (check, flag), a gray label above the heading marks approvals and optional steps, and the files a step writes follow in code type.
- **Status in results**: a colored dot beside a plain label, never colored text.
- **Landing pages** (How Sistema works): a centered hero with a timeline of the stages, solid through the stages and dotted past the last, running off the edge; sections separated by space alone, no rules; centered text, or text beside an image in equal columns; several screenshots as a stack (`ShotStack`): the best one on top, the others a step up and to the right behind it, each in the same frame, filled from the top, opening a carousel over the page when selected (arrow keys move, Escape or the backdrop closes); screenshots of real Sistema pages framed with the featured shadow; comparisons in one raised panel with a "vs" divider.
- **Illustrations** (`Illustration`): pieces from the world's illustration sheet, exported by `npm run illustrations` as transparent images in light and dark (the stone fades out below each piece, so it sits on any surface); the page shows the one for the current theme. Once on screen, a live drawing of the same piece takes over (one shared renderer, `live.ts`; not with reduced motion or without WebGL): an orb floats by default; in a card or on a tool page, hovering plays the piece's flourish once. Each tool has one (`TOOL_ILLUSTRATION`): on the tools index, beside each card's title and description; on a tool page, on the right of the hero, with "How Sistema uses it" under the lead.
- **Tool pages**: breadcrumbs; the title and lead beside a raised "How Sistema uses it" panel naming the plays that call the tool; a "Try it" demonstration with the controls in a sticky raised panel on the left and the result on the right, starting from something good (library swatches, Sistema's own tokens); then what the tool assumes and the request agents send. The result is the featured item; when it is an outcome, it leads with a heading-size line in the heading face (a ratio, "2 advisory to look at"). Short choices are a segmented control (the chosen option raised on a hover-tone track); longer ones a grid of options with the chosen one's reason underneath; standards always through the standard picker. The palette tool is the exception: its ramps need the width, so its demonstration is a full-width list of ramps, each a compact row of inputs over its stops, which touch with no gaps.
- **The home page's scene** (`HomeJourney`): the walkway fills the screen under the header, behind the hero and the steps, with its focus right of center and a scrim from the page color on the left; the text runs in a column on the left (the headline wider than the rest). Each step is a section with its marker, label, heading, text, files, and small Previous and Next buttons. On phones the hero comes first; then the scene fills the screen with its focus raised, and the steps show one at a time at the bottom, like slides, on the page color at 90% opacity with a short fade above the text (as tall as the current slide, so the scene stays in view), with Previous and Next fixed under them. Scrolling still sets the step; the slide changes when a section crosses the middle, the old text fading as it rises and the new one rising into place after it. At the hero, "See how it works" sits on the scene just under the first activator (the corner buttons' pill) and goes straight to step 1, which introduces the rest; on phones a stretch of scenery comes before step 1. A "Back to top" pill sits above the "For agents" button once the hero is out of view; on phones, while the slides show, it moves into the slides' button row. Without WebGL the scene is left out and the text stands alone.
- **Closing call to action** (home, How Sistema works): a brand-blue band with the heading on the left and two graphic cards on the right (with three cards, as on the home page, the cards sit in a row under the heading), each a raised card with a picture drawn from the roles (a ramp, status rows, or the stages) above its title and line, lifting on hover.
- **The command palette**: each result is the kind's icon badge, then the title followed by a kind badge ("Color play", "Required rule", "Tool"), then the description across the full width, up to two lines.
- **Changed content flashes yellow**: when a choice changes the prompt box, the box flashes `brand-yellow-subtle` and the words that changed get a `highlight` mark; both fade out (900ms and 1.6s, `animate-flash-box` and `animate-flash-text`). The prompt box grows with its text, up to eight lines.
- **Kind badges** (`KindBadge`): a fully round badge naming a result's kind, colored by the site section the kind belongs to, following the site's sections: the goals (Start, Upgrade, Maintain) blue, Plays red, Guides green, Tools yellow, Reference (rules, opinions, file formats, sources) purple (`section-*`, `on-section-*`). A category color, never status.
- **Tooltips**: an info icon beside a control; the tip shows on hover and on focus, below the icon, on the inverse surface in caption size. For an explanation that would otherwise sit under the control at all times.
- **Switches**: an on/off choice that applies at once, with its label beside the thumb (primary when on). A segmented control when there are two named options instead.
- **Split buttons**: a primary action with an arrow beside it that opens its options as a menu on the overlay surface; the chosen option is what the button does (the palette export: Tailwind, CSS variables, Figma).
- **Color swatches as inputs**: a color is chosen by clicking its swatch, which opens the browser's color picker with starter swatches offered in it (a datalist); the hex beside it can be typed.
- **The "For agents" corner button**, whose panel holds the plain-text links.
- **The 404 page**: a collage, the site's one playful page. A big 404 in the heading face and the text color (`on-surface`: black in light mode, white in dark), each digit boxed to the 4's ink so all three sit level, and each free to drag is layered with tilted raised pieces: specimen swatches (color, name, hex), type and spacing selectors (segmented controls above what they change, so nothing reflows under them), a contrast card measuring the real ratio in a forced light and a forced dark side (`data-theme` on an element; what passes comes from the rules), and buttons (a modal, a toast, a Straighten switch, Tidy up). The swatch picks a section, brand, or secondary hue (`section-*`, `on-section-*`, `brand-*`); type picks a size token; spacing a space token up to 24px, used only inside pieces, never for where pieces sit. Six swatches keep the picker's rows even (two rows of three). Full width, not in the container: on wide screens (xl) the page is one screen under the header with the message and buttons centered, the pieces scattered at random but drawn close around it, and the digits scattered further out (never over the message; the digits still read 4, 0, 4 left to right). Under them is a separate backdrop layer: a random but even scatter (Poisson-disk: no two items closer than a set spacing, no visible grid) over the whole hero and past its edges, so items are cut off there, of shapes, design-tool icons, and letter specimens (Ab, fi, &), each one flat swatch or neutral color, all at one scale set by the type step. It's laid out on its own, so it reads as one continuous texture with the pieces on top; only the message stays clear. Each load and the Shuffle button give a new arrangement; the pieces and digits can be dragged. Narrower, the 404 and the message come first and the pieces follow in a grid. Not a pattern for other pages.
- **The footer**: the Sistema lockup across the content width, on a very dark neutral (footer-neutral) that turns blue, red, or yellow while that logo shape is hovered and returns to neutral when the pointer leaves. The divider and the theme switch track are one stop darker than each logo color, and one stop lighter than the neutral.

## Do's and Don'ts

- Use roles in components, never raw values.
- Keep blue for actions, focus, links, and selection outlines, always at full strength; everything else is neutral.
- Never use brand red or yellow as a status color.
- Separate panels by tone; add a border only where it has a job.
- Set headings in Plus Jakarta Sans and everything else in Inter; code in JetBrains Mono.
- Keep one featured thing per screen where you can, as the Overview lists.
- Support reduced motion; keep transitions short.
- Write interface copy by VOICE_AND_TONE.md.
