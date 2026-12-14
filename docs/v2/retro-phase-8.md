# v2 Phase 8 Retro

**Dates:** 2026-12-11 to 2026-12-14. **Tasks:** V8.0 to V8.14. **Branch:** `v8`, 48 commits from `main` at `84c92e0`.

## What shipped

- **The brief, reviewed** (V8.0, D55 to D58). The owner's handoff, its critique, and an amended plan in `docs/v2/v8-brief/`. Three goals (Start, Upgrade, Maintain), the MCP-first hero, and a timeline plus a model of the system.
- **The journey model** (V8.1). `buildJourney` derives each goal's phases, steps, approvals, files, checks, and hand-offs from the play contracts and, when given, a project's `sistema.json`. The home page's steps, the goal pages, and the scene all read it.
- **Navigation for three goals** (V8.2, V8.10). Start, Upgrade, Maintain, Tools, then a Library menu. `/audit` and `/update` became `/upgrade` and `/maintain`; request verbs and workflow IDs are unchanged.
- **The home page** (V8.4, D62, D63). The headline "Build a design system. Make it better. Keep it healthy."; today's prompt box opening on the MCP request, with the choices as tabs; the walk through building a design system as steps beside the scene; "See a finished system" with the Relay example; Keep it right; the brand band.
- **The world** (V8.5, V8.7, V8.8, D59 to D61, D64). A procedural walkway in three.js, from the path kit study to the home page: unit-grid arches, approval gates with the logo shapes, a mechanism per step, an orb that takes each activator's color, fog centered on the view, dark-mode bloom, scroll-driven motion that reverses mid-step, a slideshow on phones. Its rules are in `docs/v2/world-spec.md`. three.js loads as a 132 KB chunk when the page is idle.
- **Illustrations** (V8.11). The scene's parts on their own, in `illustration-sheet.html`: 25 pieces, light and dark, exported by `npm run illustrations` as stills and generated into a live module, so a still and its live drawing are the same piece. Orbs float; tool pieces play a flourish on hover. Each tool, goal, and Maintain group has one.
- **Goal pages and balanced layouts** (V8.4, V8.12, V8.14). Start, Upgrade, and Maintain list their steps from the contracts, with files, tools, approvals, and where you can stop. Heroes carry an illustration; long sections keep their titles in view; other sections pair text with something to look at. Maintain groups its routes as Add, Check, Change, and Plan. Index pages use the full width.
- **One card** (V8.12, V8.13). `IllustratedCard` for workflows, tools, and Maintain's groups: rises onto a shadow on hover and plays its illustration.
- **The example project page** (V8.8b). `/examples/relay` introduces Relay once and shows each stage's output; the home page and the six guides' worked examples link to it.
- **How Sistema works** trimmed to what only it says, its timeline kept, approvals shown as a screenshot stack with a carousel.

## What went well

- **Deriving, not authoring.** The steps on the home page, the goal pages, the scene's mapping, and Maintain's groups each come from the workflows, with a test that fails if the words and the contracts drift. Renaming routes or adding a step can't leave a page claiming something false.
- **A study before production.** The path kit took about twenty rounds of the owner's notes before any of it reached the site. Once ported, the scene needed only layout work.
- **One source for every illustration.** The stills, the live drawings, and the sheet share one piece of code. A change to a piece is one edit and one command.
- **Screenshots in every round.** Checking each change in the browser, at both widths and both themes, caught most layout problems before the owner saw them.

## What went wrong, and what changed

- **Jargon reached a heading.** "One run of Start" made it onto the home page. Content principle 7 now says to name the activity, not the workflow, and `content.workflow-as-noun` fails the build on the common forms.
- **A consolidation left a variant behind.** Workflow and tool cards became one component, but Maintain's groups kept the old card until the owner noticed. Consolidating now means converting every instance and searching for near-duplicates.
- **Illustrations shipped still.** The owner's default was subtle motion. The live runtime followed, and the first round of plain pieces (an orb on a plate, a bare walkway) was replaced by ones that say something: the loop for Maintain, the next stretch for Plan.
- **A client module's export read as undefined on the server.** The illustration map lived in a client component and server pages got `undefined`; it moved to plain data (`illustrations.ts`).
- **Screenshot artifacts.** Relay's page screenshots carried the development badge and its review pages carried internal notes; both were cropped or recaptured.
- **Some study changes misread the owner.** The Upgrade label, the mode switch drawn as a link, the color stairway's position. Each was corrected on the next note.

## What to watch

- **Upgrade and Maintain have no scene.** Their pages use illustrations; scenes of their own are open in the spec.
- **Setting the world apart from Monument Valley** is still open.
- **Illustrations weigh 8 MB in the repository** (32 PNGs). The site serves them optimized; WebP sources would cut the repository's size.
- **Phone performance** was checked in the owner's simulator, not on a device.
- **The brand band on the home page** may repeat the hero's choices; the owner is watching it.
- **The agents page** is still a single narrow column; it's written for agents, so it was left.

## Numbers

- 48 commits; 124 files changed.
- Tests: 336 (from 328 after V8.1), plus the new content check.
- Decisions D55 to D64.
- New site routes: `/upgrade`, `/maintain` (renamed), `/examples/relay`.
- three.js chunk: about 132 KB compressed, loaded only on pages with a scene or a live illustration.
