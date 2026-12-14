# SESSION_LOG.md

## Current State

**Phase:** V8, Start / Upgrade / Maintain (`tasks/v2/phase-8.md`, draft). V7 finished and merged.
**Branch:** `v8`, from `main` at `84c92e0`. `main` is production.
**Last completed task:** V8.1, the journey model (`src/lib/journey/`), 2026-12-11. V8.5's path kit is in the owner's review, close to final.
**Next task:** V8.4, the Start, Upgrade, and Maintain pages (the home page is done, short of "A finished system", which comes with V8.8b).
**Blockers:** none.
**Notes:** Preview https://sistema-git-v7-jtd-604ef502.vercel.app; production https://sistema.johnthedesigner.com. Vercel holds production builds until CI passes, so check CI after every push; CI runs only on `main` and `v2` pushes, so run lint and tests locally before merging a phase branch. Push only when a preview or production is needed; `tools/vercel-ignore.sh` skips builds for record-only pushes. `v1-baseline` tag marks `main` before v2. Commit messages start with the task ID, and a commit runs only after `npm run build:check` passes. Codex's CLI is at `/Applications/Codex.app/Contents/Resources/codex-cli/bin/codex`. Figma: still unknown whether its import reads descriptions, and which alias key spelling it uses. Sistema's Figma file: https://www.figma.com/design/dhau1CmDAwpfTnPc7iv3RZ/Untitled. Phase VF and 7 entries are archived in `logs/`.

---

## Session log

### 2026-12-14 — Plan's illustration

- Owner: Maintain's Plan card used the plain walkway. New piece, the next stretch: the walkway ends, the orb waits, and floating stones climb away ahead, the first with a lit activator; they drift gently.

### 2026-12-14 — One card everywhere; the loop; downloads

- Owner: Maintain's route groups still used the retired card; they're now `IllustratedCard` (no link of their own, larger title). Card footers flow after the description (no bottom alignment). The orb-on-a-plate illustration was too plain: Maintain's hero and its workflow cards use a new piece, the loop (a square walkway with four activators, Add, Check, Change, Plan; the orb goes round taking each color; pieces can now have their own idle motion); Start's last section uses the platform, Connect's "Then ask your agent" the mark. Skills on Connect have Download buttons. Saved: consolidate a pattern everywhere it appears.

### 2026-12-14 — V8.12 rolled out

- Upgrade (armillary hero, sticky What happens, split sections; the three choices as a linked list), Connect (walkway hero, Add the server sticky beside the client list, tools and skills as linked lists, privacy linked), Guides, Plays, and Reference indexes (groups in two columns; Reference splits what Sistema holds from the files it writes), Workflows index (illustrated cards). `OutputList` takes links and plain names. Checked at 1280 and 390.

### 2026-12-14 — Illustrations move; one card for workflows and tools

- Owner approved Start's layout. Illustrations are live where possible: a still first, then the same piece drawn live (`live.ts`, one renderer, `pieces.generated.js` built from the sheet by `tools/build-illustration-module.mjs` within `npm run illustrations`); orbs float by default; tool pieces have hover flourishes (ramp and type slabs swell in a wave, the balance tips and settles, the screen's parts lift, the ring scans, the light and dark bands rise, the twin's bands spin). Hero stair: a second flight turns left off the lower landing down into the fog. `IllustratedCard` for the plays page's workflows and the tools index (three columns), rising onto a shadow on hover. Principle added: link what you mention (content principles section 7). The illustration maps moved to `illustrations.ts`: a client module's exports read as undefined in server pages.

### 2026-12-14 — V8.13 and V8.14

- Plays page: the three goals' workflows as cards with illustrations (stair, armillary, orb), linking to the goal pages; other workflows (Patterns) listed after.
- Maintain: hero with the orb illustration; "What you can do" (`WideSection`) groups the routes as Add, Check, Change, Plan with illustrations (columns, scanning ring, gate, walkway), no numbered lists, single-play routes as their linked title, shared token build and Figma as one line; route groups tested against the workflow. Illustrations exported: columns, gate, walkway.

### 2026-12-14 — V8.11 done; V8.12 Start as the reference layout

- Tool illustrations on the site (`Illustration`, `npm run illustrations`, light and dark by theme): a ramp for the palette (new), balance, type slabs, sample screen, scanning ring, light and dark columns, twin column. Tools index cards and tool page heroes use them.
- Start rebuilt as the balanced-layout reference: `EntryHero` (illustration right: the stair, now with an arch like the scene's arrival), `StickySection` for What happens (title and a count line sticky), `SplitSection` for the rest, alternating (a screenshot stack, an `OutputList` of files, the chips, an illustration). Waiting for the owner's review before rolling out.

### 2026-12-14 — V8.7 approved; new tasks; Tools in the nav; the arrival arcade

- Owner approved the world spec (D64) and added to the phase: Tools as a top-level nav item and the Library menu reordered (V8.10, done); illustrations for the tools (V8.11, in progress: five new pieces in the sheet, balance, sample screen, scanning ring, light and dark columns, twin column, plus short mist bands so ledge pieces read at small sizes, and an export hook); balanced page layouts (V8.12); the plays page's workflows (V8.13); the Maintain page simplified (V8.14). The arrival stair is now an arcade, arches stepping down with it (owner; scene, path kit, spec).

### 2026-12-14 — V8.8b, the Relay example page

- `/examples/relay`: Relay introduced once, plainly (a made-up dispatch board; one illustration, not a recommendation), then what its screens must do, the direction (answers and the approved composition, rendered fresh from the local specimen tool with DESIGN.md's recorded settings), the foundations (ramps, type roles), the components (showcase light and dark, Storybook), the pages (board light and dark, job), the files with a GitHub link, and a close to Start. Screenshots in `public/images/relay/` (about 1.8 MB): review-page sections captured from `examples/relay/sistema-review/` without the internal notes; the page screenshots cropped above the development badge. In the Library menu and footer; share card; sitemap. Home: "See a finished system" with a stack after the walk-through. The six guides' worked examples now open by linking it. Closes the backlog item "Worked example reads as jargon" for the introduction.

### 2026-12-14 — V8.7, the world spec drafted

- `docs/v2/world-spec.md`: grid and coordinates, camera and atmosphere (values per theme), stone parts, marks, color (one per step, from the library; brand colors only in the logo shapes; no status), the orb, mechanisms and their moves with assembly rules, motion and durations, composition by width, loading and fallbacks, how to add a step, illustrations, and open decisions (Upgrade and Maintain scenes; Monument Valley; which illustrations). Waits for the owner's approval. Row lines stay (owner).

### 2026-12-14 — No section rules; the stack fills its cards

- Owner: the stack's back cards showed empty space at matched scale; each card now fills its frame from the top (the top card from its left, the others from their right, the edges that show). Horizontal rules between sections removed everywhere: entry pages (`Section`), tool pages, the end of guides; spacing added where a rule had separated. Hairlines between rows inside one panel (index lists, tables, results, menus) stay, as a separate pattern; DESIGN.md says so.

### 2026-12-14 — V8.4, How Sistema works: timeline back, no rules, a stack

- Owner: the hero's timeline is back (redundant, but the page's strongest visual); the rules between sections are gone; the three approval screenshots are a stack, the visual direction page on top, each card at the same scale (its captured page width), opening a carousel dialog (`ShotStack`). Entry pages, guides, and tool pages still use hairlines between sections; asked the owner whether those go too.

### 2026-12-14 — V8.4, How Sistema works trimmed

- Removed what the home and goal pages now say: the hero's five-stage timeline, "Every stage ends with something you can see" (its mock agent session and step framing), and "Then it becomes routine". The approvals section now carries the three review-page screenshots in a row. Kept: why foundations, files in open formats, three ways to run it, opinions and taste, who it's for, the closing band. V8.4 is done but for "A finished system" (with V8.8b).

### 2026-12-14 — V8.8, Patterns columns on quarter units

- Owner: the Patterns columns' heights looked random. Quarter-unit rounding still left eight heights, which looked random (owner). Now three levels by position: behind the platform half a unit below it, to the sides one unit, in front two and a half (so the arches stay in view); positions unchanged; same in the path kit and the illustration sheet. The owner's note that the color stairs were lowered was checked: they weren't (the owner agreed).

### 2026-12-14 — V8.4, the goal pages

- Start, Upgrade, and Maintain pages rebuilt around the journey model (`src/components/site/GoalJourney.tsx`): "What happens" lists each step from its play contract (description, files, tools as links, "if you want it" for optional steps), approvals as cards, and on Start a flag where you can stop before Patterns; Maintain shows the session's first step and its routes; each page ends with "What it draws on" (guides, tools, the rule count). Start gains "What you have at the end"; Upgrade's choices link to Start and Maintain. Eyebrows are the goal names. The goal pages' prompt boxes open on the MCP request with the switch under the box, as on the home page (extends D63). Home: the last step ends with "Start a design system" and "How Sistema works" (owner). Left: How Sistema works trimmed (V8.4's last item).

### 2026-12-14 — V8.2, navigation and goal URLs

- The nav is Start, Upgrade, Maintain, then a Library menu (Plays, Guides, Reference, Tools; How Sistema works and Connect below a divider). `/audit` and `/update` moved to `/upgrade` and `/maintain`, titled "Upgrade what you have" and "Maintain your system"; links, sitemap, page metadata (search and share cards read it), footer, and How Sistema works follow. Workflow IDs, `/raw/workflows/audit` and `/update`, and the request verbs are unchanged (D50, D56). No redirects (no outside users). The entry pages' "Get started" eyebrow stays for now.

### 2026-12-14 — V8.8, the cue on the scene and back to top

- Owner: "See how it works" sits on the scene under the first activator and goes straight to step 1 (`screenOf` in world.js gives the plate's screen position); the introduction section is gone, and step 1 ("It starts with your project", labeled How it works) introduces the rest. A back-to-top pill above "For agents"; on phones it joins the slides' buttons. Phone focus lower (offsetY 0.25), and a stretch of scenery before step 1 so the scene has settled when the slides begin.

### 2026-12-14 — V8.8, phone slides and a compact hero

- Owner: on phones, the scene is full screen and the steps are slides at the bottom over the fog, tied to scroll, with Previous and Next fixed; the old slide fades as it rises, then the new one rises into place. The three choices are tabs (Start, Upgrade, Maintain) over one box describing the chosen one, and the hero column is narrower (520px). The phone lede is a size smaller. The token build's warning lamp is removed (scene and path kit): nothing explained it. The owner's tab names read "Start, Update, Maintain"; used Upgrade, the goal's name (D56), to confirm.

### 2026-12-14 — V8.8 (early), the scene on the home page

- Owner asked for the scene next, to finish reviewing the home page. `src/components/world/world.js` is the path kit's scene as a module (createWorld: setGoal, jumpTo, setTheme, setReduce, resize, dispose); `HomeJourney.tsx` puts it behind the hero and the steps, full width under the header, focus right of center with a scrim; phones get the hero first, then the scene on top of the steps. Each step maps to a scene item (`SCENE` in story.ts, tested against WORLD_ITEMS). Follows the site theme and reduced motion. three.js 0.170.0 added; its chunk is about 132 KB compressed and loads when idle. Checked at 1280 (light, dark), 1024, and 390.

### 2026-12-14 — V8.4, plain words and the segmented switch

- Owner: "One run of Start" is jargon. The section is now "Building a design system with Sistema" and the cue "See how it works". New principle in content-principles section 7 (name the activity, not the workflow) and a blocking check, `content.workflow-as-noun`, over content and built pages. The mode switch is a segmented control again, small, under the box. Keep an eye on the brand band's three cards: with the page as it is, they repeat the hero's choices (owner; no change yet). Next: the scene on the home page.

### 2026-12-14 — V8.4, the home page built

- Home page rebuilt from `home-content.md`: the D62 headline, the line under it, the prompt box opening on the MCP request with a quiet link to the paste-in prompt (D63; `prompt_copied` now records `mode`), the Start run as a list of steps built from the journey model with the home page's words (`src/lib/journey/story.ts`, tested against the workflows), the Maintain close, and the brand band with three goal cards. The Library row is dropped (open with the owner). Choice labels renamed to the goal names; the nav, footer, and entry pages keep the old names until V8.2. DESIGN.md and DECISIONS.md record the new patterns. Checked at 1280 (light, dark) and 390.

### 2026-12-14 — V8.4, the hero settled

- Owner: the headline is "Build a design system. Make it better. Keep it healthy." (D62); the starter is today's prompt box with MCP as the default and a quiet link to the paste-in prompt (D63); the Relay page waits. `home-content.md` updated to match; one open question left (the Library row).

### 2026-12-14 — V8.4, home page content drafted

- `docs/v2/v8-brief/home-content.md`: hero (three headline options, the goal choice, the two-step starter), the Start journey's copy (replaces the path kit's placeholder text), "A finished system" with Relay, the Maintain close, and the brand band with three goal cards; each claim noted with its play, workflow, or rule; illustration candidates and open questions at the end. Waits for the owner.

### 2026-12-14 — V8.5, the sheet's second pass

- Owner: spacing becomes a vertical frame (two tracks joined at the top) whose bars slide up to the spacing scale, a fixed footprint (sheet and path kit); every piece has an animated and a static version (a switch on each card); structure pieces tell a small story with the orb (arriving at the platform, along the walkway past an activator, down the stair, into the gate as its circle rises, waiting while the color stairway opens the way); a finial rises through an opening in its column's top that closes behind it (sheet and path kit). Which pieces to keep waits for the content: write it first, then choose illustrations for it.

### 2026-12-14 — V8.5, the illustration sheet

- Owner: skip a visual for passed checks (they stay in the text); the scene's steps will come from the play contracts in the port. Built `docs/v2/comparisons/world-studies/illustration-sheet.html`: the path kit's parts on their own, fitted along the same view, with the mist fading to transparent so each piece sits on any surface; static and looping pieces, PNG download at 2x, light and dark, Page and Raised backdrops. No bloom on the sheet (it needs an opaque background), so dark glows are weaker than in the path kit.

### 2026-12-14 — V8.5, round activators, Patterns, and the home page direction

- Owner: activators are round, and the orb takes on each one's color (type is now teal, the token build indigo, Figma fuchsia, so each step changes it); the unchosen directions turn away and step down into the fog; gates have rounded tops; the final dais is round, in two levels; Patterns raises columns with finials around the final platform, as its own step (the orb stays on the dais).
- Owner's direction for the home page (recorded in `tasks/v2/phase-8.md` V8.4): the journey is the hero; "comes to life" is a closing section of the journey, with the worked example; the Maintain close follows it. The motif extends to the rest of the site as a set of illustrations (static and lightly animated), not more interactive scenes. Distinction from Monument Valley: the owner rejected proposals 1 to 4; open.

### 2026-12-12 — V8.5, the orb moves on its own

- Owner: no pause at the gates; everything half again as fast; the orb's movement separated from the scenery. Next, Previous, and scrolling set the orb's stopping point; it heads there at once by distance (easing in, constant speed, easing out) and redirects when the stop changes. Each structure plays on its own clock when the orb passes its trigger and plays back when it passes back. The orb waits only at the color stairway and the build's bridge, where the path isn't there until the mechanism finishes.

### 2026-12-12 — V8.5, Figma descends

- Owner: once Figma's twin has its colors, its spur descends away into the fog.

### 2026-12-12 — V8.5, a continuous run and full-bleed scroll

- The run is now one number, T (step i spans i to i + 1: the walk to its trigger, then its mechanism), and every frame is drawn from it. T moves toward a goal set by the step buttons or the scroll position, a little faster when more than a step away (up to about twice), and can turn around in the middle of a step.
- Scroll mode: the scene fills the screen under the text with its focus to the right and a fade behind the copy; each section has Previous and Next. The final platform has an arch through each visible face, crossing under the dais.

### 2026-12-12 — V8.5, fog on the view

- Owner: the fog is centered on the view rather than the orb, so the arrival stair fades out above the first platform; the stair is 14 cells and the orb starts at its top, outside the view.

### 2026-12-12 — V8.5, the build and Figma

- Owner: the token build's strip and Figma's square read as nothing, and crowded the gate. The build is now a column of five bands (DESIGN.md, color, type, shape, spacing) that light bottom-up before the bridge slides in; Figma is an optional spur toward the viewer ending in a smaller twin column whose bands spin into the same colors. Each has its own stretch and plate, and the gate is three cells further on.

### 2026-12-12 — V8.5, triggers, scroll mode, motion

- Owner: the view holds on the first platform while the orb comes down the stair and follows only after it leaves; no zoom-out at the end; the orb moves by distance, easing in, at constant speed through bends, and easing out; the gate shapes and the mark rise without scaling and wind down from five turns. One trigger plate per action: the orb rolls onto it, it lights in the step's color, and the mechanism runs; gates and the finale trigger under their symbol. A dot only where a check left findings (the token build).
- Scroll mode (`?mode=scroll`): text sections beside a sticky scene; the section at the middle of the screen sets the target step, and the run plays forwards or back one step at a time, faster when it's more than a step behind.

### 2026-12-12 — V8.5, arrival, fork, and a longer ramp

- Owner: the color stairway runs dark to light in 12 steps; the direction step is a three-way fork, one path per option, whose side paths sink into the fog when the middle is chosen; assess is an armillary whose rings turn into place (the grid is gone); the run starts partway down a long stair rising out of the fog; a full 5-cell stretch between assess and the fork. The orb waits three cells before a gate, clear of the wall.

### 2026-12-12 — V8.5, distinct milestones and dark mode

- Owner: the orb is hidden properly behind walls and arches again (it waits two cells before a gate, where the wall doesn't hide it); each milestone has its own mechanism and color (blue survey grid, lit lookout, purple DESIGN.md stele, gold bell for voice, ink type slabs, clay shape blocks that turn, sage spacing columns, a channel that fills in the build, a pool that fills); the walkway runs right, then back left, to a final platform with nothing beyond; a softer, lighter orb. Dark mode: stone with low contrast against the page, a bloom that gives colored pieces a subtle glow, and a much quieter orb. The fog uses a linear background color under the bloom.

### 2026-12-12 — V8.5, white stone

- Owner: no fade on work not yet reached beyond the distance fog (removed), and white stone with low contrast against the page (light theme relit: strong ambient light, a soft warm sun, cool blue shade).

### 2026-12-12 — V8.5, path kit tightened

- Owner's notes: longer stretches between stations; arches laid out per stretch so none starts at an edge (odd lengths end on full piers, even lengths on half piers centered on the edge); Sistema's mark at half size; gate symbols smaller; every symbol rising to three times its earlier clearance. The final overview now fits the walkway at any width.

### 2026-12-12 — V8.5, study 1 revised

- Owner's review of the path kit: understructure on a 1-unit grid (solid piers alternating with 1-unit arches), gates as 3-unit walls with a matching doorway arch, no moving piece passing through a solid, fog centered on the orb with a falloff both ways (unbuilt work extra hazy), a fixed view that eases after the orb, a floating orb that lights the stone near it, warm light with cool blue shadow sides, the walkway descending, and a finale where Sistema's mark rises from a dais before the view pulls back over the whole run. All in `world-studies/path-kit.html`; checked at 1280 and 390, light and dark.

### 2026-12-12 — V8.5 refinement, study 1

- Owner chose A (terraces) and asked for a path you travel, items along it, logo shapes, and a renderer rethink. Decisions D59 (WebGL replaces D57), D60 (logo shapes rise and spin into place over approved gates), D61 (mechanical completion, position orb).
- `docs/v2/comparisons/world-studies/path-kit.html`: Start as one walkway on piers rising from a mist, climbing at each approval; color as the owner's sliding stairway of ramp stops; the type scale, shape inlays, spacing columns, a bridge that slides into the token build's gap, check plates that press and light; unbuilt work as faint deck outlines; a step list that selects structures and the reverse. Checked at 1280 and 390, light and dark.

### 2026-12-11 — V8.5, world concept comparison

- `docs/v2/comparisons/world-concepts.html`: three isometric SVG grammars (terraces, landscape, layers) for Start from Sistema's own run, each finished, mid-run (color selected, foundations gate waiting), and Upgrade and Maintain starts; light and dark. Generated by `tools/world-concepts/`. Two background runs failed (sleep, timeout) before the generator was split into small modules.

### 2026-12-11 — V8.1, the journey model

- `src/lib/journey/` (`buildJourney`): phases, tasks, gates, files written, tools, rules by severity, evidence, dependencies and what each step unlocks, Upgrade's three hand-offs, Maintain's routes, and state from `sistema.json` (steps, gates, routing) following the run loop. 13 tests; 328 in all.
- Sistema's own `sistema.json` gains `routing: {"project.assess": "project.migrate-brief"}`, recording what its run did.

### 2026-12-11 — V8.0, brief intake

- New phase branch `v8`. The owner's brief for the navigation and narrative redesign is stored verbatim in `docs/v2/v8-brief/` (`handoff.md`, `reference-board.html`, `kickoff.md`).
- `review.md` checks the brief against the repository: the goal choice, prompt/MCP switch, and the task model (play contracts, gates, `sistema.json` steps) mostly exist already; conflicts with `VOICE_AND_TONE.md` (headline), `DESIGN.md` (yellow and red never status), the gate-based approval model, and D50 (names). Proposes an SVG isometric renderer before WebGL, two tracks (structure ships; the world may move to V9), and a `/lab` route for prototypes.
- Draft `tasks/v2/phase-8.md` (V8.0 to V8.9). Nothing in `src/` changed.
- Owner answered the review's four questions: positive headline (D55), `/start` `/upgrade` `/maintain` with request verbs unchanged (D56), SVG first (D57), two tracks (D58). Task file active.

### 2026-11-29 — V7 gate

- Owner approved the V7 gate. `v7` merged to `main`; `sistema.json` `continue` set to the production address. CI passed on `72a0ac6`; production smoke test 22 of 22.

### 2026-11-29 — D50, intent prompts

- Copied prompts state the person's intent ("Use the Sistema MCP server to update my design system."); the `session` workflow is renamed `update`; the MCP server sends instructions at connection (D50). Tested on the `prompts` preview in fresh VS Code Claude sessions: "update" in this repo and "start" in an empty folder both reached `next_step` on the first call. A claude.ai "Sistema Preview" connector serving old names was removed by the owner. Merged to `main`.

