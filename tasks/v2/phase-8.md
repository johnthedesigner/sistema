# v2 Phase 8 Task File: Start, Upgrade, Maintain

**Status:** done (2026-12-14), merged to `main`. Started 2026-12-11. The owner answered the review's questions: D55 (headline), D56 (names and URLs), D57 (SVG first), D58 (two tracks).
**Phase goal:** The site is organized around what the person wants to do (Start, Upgrade, Maintain, with the technical material in a Library), the hero leads with the MCP server, and one journey experience, a timeline built from the real play contracts beside a procedural model of the system, shows what each goal does, produces, checks, and asks the person to approve.
**Plan references:** `docs/v2/v8-brief/handoff.md` (the owner's brief), amended by `docs/v2/v8-brief/review.md`; D42, D43 (the prompt box), D46 (tool pages), D50 (intent prompts), D54 (sample screens); `DESIGN.md`; `VOICE_AND_TONE.md`.
**Branch:** `v8`, from `main` at `84c92e0`. Merges to `main` at the gate (`docs/META-PLAN.md`).

**Starting point:**
- Nav: Get started (menu), Plays, Guides, Reference, Tools. Home: prompt-first `PromptBox` with Start, Audit, Update cards and Update's 13 routes.
- Four workflows (`start`, `audit`, `patterns`, `update`), 27 plays with contracts, gates in Start (2), Patterns (1), Audit (1).
- No 3D or canvas dependency.

**Two tracks** (D58). Track A (V8.1 to V8.4) is settled direction and ships at the gate. Track B (V8.5 to V8.8) is exploration; its production work (V8.8) ships only if the visual system spec (V8.7) is approved in time, otherwise it opens V9.

**Out of scope:** new workflows (including an `upgrade` workflow), scheduled audits, CI checks, drift monitoring, team approvals; competitor comparisons; changing what any play does.

**Testing:** build, tests, lint, and the browser at 1280 and 390 px for every page; the journey also with reduced motion, keyboard only, and a screen reader pass on the timeline. No paid agent runs (D38).

## Task V8.0: Brief intake and decisions

**Status:** done (2026-12-11). D55 to D58.

Store the owner's brief, check it against the repository, and settle what conflicts.

- [x] Brief, reference board, and kickoff in `docs/v2/v8-brief/`
- [x] Review with the repository audit, conflicts, mapping, and proposals (`review.md`)
- [x] Owner's answers to review section 10, recorded as decisions (D55 to D58) and in `review.md`
- [x] This task file updated to match the answers

## Task V8.1: The journey model

**Status:** done (2026-12-11).

`src/lib/journey/` builds, for each goal, its phases, tasks, artifacts, checks, gates, and dependencies from the catalog, with state from an optional `sistema.json`. Nothing in it is typed by hand that the content already says. Renderer-neutral: the timeline and the scene both read it.

- [x] Start (with Patterns as its optional continuation), Upgrade (Audit and its three hand-offs), and Maintain (orient, the routes, review and plan) built from content
- [x] Each task carries `produces`, `tools`, blocking and advisory rules, `evidence`, optional or not, and the gate it leads to
- [x] State read from `sistema.json`: complete, skipped, next, waiting at a gate
- [x] Tests: a play added to a workflow appears; an optional step is marked; Sistema's own `sistema.json` yields its real state

Notes: phases follow the milestone each play declares, so a gate can sit inside a phase (DESIGN.md is Direction work after the direction approval). Upgrade's two plays both declare `direction`, so its phase is titled Direction; V8.4 names it for the page. Sistema's own `sistema.json` now records `routing: {"project.assess": "project.migrate-brief"}`, which is what happened in its run; without it, assessment read as not done. Its Patterns step shows as next, which is accurate (the site never ran Patterns).

## Task V8.2: Navigation and goal URLs

**Status:** done 2026-12-14 (the output checks are the stale-link check; no content IDs changed, so `npm run uses` has nothing to report). D56.

- [x] Nav: Start, Upgrade, Maintain, Library (a menu or page for Plays, Guides, Reference, Tools), with search and GitHub kept; How Sistema works and Connect reachable
- [x] `/start`, `/upgrade`, `/maintain` (the last two from today's `/audit` and `/update`); internal links, sitemap, search, `/llms.txt`, and share cards follow
- [x] `npm run uses` and the output checks show no stale links
- [x] DESIGN.md Components and DECISIONS.md updated

## Task V8.3: MCP-first starter

**Status:** done differently, 2026-12-14 (D63). The owner kept today's prompt box, opening on the MCP request, with a small segmented switch under it, instead of the two-step starter below. The items about the two steps don't apply.

The prompt box opens on the MCP server, as two visible steps: connect (an agent picker showing that agent's command, from the list `/connect` uses) and ask (the goal's request). "Paste a prompt instead" stays one click away. Used on the home page and the three goal pages with the goal preselected.

- [x] `prompt_copied` records the mode, shipped before the default changes
- [ ] ~~The agent list has one source, shared by `/connect` and the starter~~ (not needed: the box links to `/connect`)
- [ ] ~~Keyboard and screen reader order follows the two steps~~; the visit ID still reaches the server URL (unchanged code path; checked at the gate)
- [x] ~~Comparison page~~ The owner chose directly (D63)

## Task V8.4: Goal pages and the timeline

**Status:** not started. D55 (headline from a comparison page).

Each goal page: the situation, the starter, the journey timeline, what you have at the end, and the Library items it uses. The timeline is accessible HTML from the journey model: a task shows what it does, the files it writes, the checks it runs, and where approval happens. Works with no script beyond the selection.

- [x] Start, Upgrade, Maintain pages; foundations shown as a complete stopping point
- [x] Timeline marks optional steps, gates, and hand-offs (Upgrade's three choices; Start to Patterns)
- [x] Every claim on the pages traces to a play contract or is labeled as an example
- [x] Headline comparison page (D55), owner's choice recorded (chosen directly, D62; no comparison page)
- [x] Home page: hero (the chosen headline), the journey for the chosen goal, a short Maintain close, the brand band; the stages, "lands in your repo", and "grows" sections removed (2026-12-14, without the scene; "A finished system" comes with the Relay page, V8.8b)
- [x] How Sistema works trimmed where it now repeats the home page (2026-12-14: hero timeline, the four beats, and "Then it becomes routine" removed; approvals merged into one section with the three review screenshots)

## Task V8.5: Concept comparison for the world

**Status:** waiting for the owner's choice. D57 (the three stills are SVG).

Three grammars for the same slice (Start, from assess to the foundations gate, Sistema's own run), each a still rendering in Sistema's tokens, light and dark, on one comparison page: an architectural progression, a dependency landscape, and an exploded layer model (`review.md` section 6; the brief's appendix A.7). Each shows how a task maps to structures, how a produced file, a passed check, and a gate look different, and how Upgrade and Maintain would start.

- [x] Comparison page with the three, strengths and risks for each, and a recommendation
- [x] Colors follow `review.md` 3.2 (no yellow or red as status)
- [x] Owner's choice recorded: terraces, refined into the walkway (D59 to D61)

Page: `docs/v2/comparisons/world-concepts.html`, generated by `npx tsx tools/world-concepts/index.ts` from `start.md`, the play contracts, and `sistema.json`. Grammars: A terraces, B landscape, C layers. Recommendation on the page: A as the world, with B's dependency lines shown for the selected task only; C as a still elsewhere.

Owner's response (2026-12-12): refine A, the terraces, into a walkway (D59 WebGL, D60 logo shapes over approved gates, D61 mechanical completion and a position orb). Study 1, the path kit: `docs/v2/comparisons/world-studies/path-kit.html` (three.js, steps through Start). Studies 2 (items) and 3 (materials) follow the owner's review of it.

Owner's direction for the home page (2026-12-14):
- The journey is the hero: headline, the starter, and the scene together at the top, the scroll continuing the run. The starter stays visible at first paint, before the scene loads.
- "Comes to life" is the journey's last section, after Patterns: the real output (Sistema's token check page, a specimen as a sample screen) and the worked example (Relay, `examples/relay/`, not yet on the site; backlog "Worked example reads as jargon" asks for one plain introduction to it).
- The Maintain close follows "comes to life".
- The motif extends to the site as a set of illustrations built from the scene's parts (platforms, arches, gates, finials, the colored mechanisms, the orb's glow), some static and some lightly animated. One interactive scene on the site.
- The illustration sheet: `docs/v2/comparisons/world-studies/illustration-sheet.html` (2026-12-14), 17 pieces in four groups (structure, marks, the orb, mechanisms), each on a transparent background with a PNG download; animated pieces loop. It copies the path kit's builders; the production port shares one module.
- Distinction from Monument Valley is still open: the owner turned down openings in logo shapes, visible unit seams, labels in the scene, and flatter light.

## Task V8.6: Interactive prototype at `/lab`

**Status:** closed, 2026-12-14. The scene went straight to the home page (owner), so no `/lab`. Selecting a structure to open its task, and showing a failing check, aren't built: the owner chose to keep checks in the text.

The chosen grammar, live, beside the V8.4 timeline, on a `noindex` route outside the nav, sitemap, and search. The color task slice: palette and roles written, contrast and validator checks, a failing pair moved to another stop and rechecked, the foundations gate waiting, then approved, and the next task opening. Selecting a task focuses its structures; selecting a structure opens its task.

- [ ] Both directions of selection work, by pointer and keyboard
- [ ] A non-success state shown truthfully (a failing check fixed in the play, or "changes requested" at a gate)
- [ ] Reduced motion: same states, no movement; scene off-screen does no work
- [ ] Desktop and phone layouts checked; owner's critique recorded and one revision made

## Task V8.7: Visual system specification

**Status:** approved 2026-12-14 (D64). `docs/v2/world-spec.md`; Upgrade and Maintain scenes are listed as open there.

`docs/v2/world-spec.md`: grid and coordinates, camera, primitives and their meanings, assembly rules, token mapping, states and transitions, composition at each width, reduced motion and fallback, and how a scene is generated from the journey model.

- [x] Complete enough that a new primitive or play needs no new design decisions
- [x] Owner's approval, recorded as a decision

## Task V8.8: The world in production

Started early (owner, 2026-12-14): the scene runs on the home page behind the hero and the steps (`src/components/world/`), ported from the path kit. three.js is a lazy chunk, about 132 KB compressed, loaded when the page is idle and only with WebGL; the home page's first load is unchanged (174 KB). The path kit stays the place to try changes; port them after. Still to do here: the spec (V8.7), phone frame rate measured on a real device, goal pages.

**Status:** not started. Only if V8.7 is approved before the gate; otherwise V9 (D58).

- [x] The journey on the home page renders the world, its steps mapped from the model (`SCENE`, tested). Goal pages: not yet (Upgrade and Maintain scenes are open in the spec)
- [x] Bundle size recorded (132 KB compressed, lazy); render cost bounded (off-screen stops, DPR 2); phone checked in the owner's simulator
- [x] No `/lab`

## Task V8.8b: The Relay example page

**Status:** done 2026-12-14. `/examples/relay`, in the Library menu and the footer; the home page's "See a finished system" links to it; the six guides' worked examples link to it.

One page that introduces Relay plainly: what it is (an example project, a dispatch board for a small field-service company), why it exists, and how to read it (one illustration, not a recommendation). It shows Relay's outputs from `examples/relay/` (the direction page, the token check, components, a sample page) and links to the guides' worked examples, which link back to it (backlog "Worked example reads as jargon"). The home page's "A finished system" section links to it.

- [x] The page, its place in the nav or the Library, and links from the guides' worked examples
- [x] The home page's link added
- [x] Checked at desktop and phone width, light and dark

## Task V8.10: Tools in the nav, and the Library menu

**Status:** done 2026-12-14. Owner, 2026-12-14.

- [x] Tools is a top-level nav item (several tools are useful on their own)
- [x] Library menu: How Sistema works, Example project, and Connect first; then Plays, Guides, Reference

## Task V8.11: Illustrations, starting with the tools

**Status:** done 2026-12-14 (ramp, balance, type slabs, sample screen, scanning ring, light and dark columns, twin column; `npm run illustrations`). Owner, 2026-12-14. The tools page and each tool get an illustration in the world's style (`docs/v2/world-spec.md` section 12); new ones are drawn where the sheet has none.

- [x] One illustration per tool, in the illustration sheet, light and dark
- [x] A script that exports the sheet's pieces as images for the site, so they stay in step with the scene
- [x] The tools page and tool pages use them

## Task V8.12: Balanced page layouts

**Status:** done 2026-12-14. Start approved as the reference (owner); applied to Upgrade, Maintain, Connect (hero, sticky sections, split sections with output lists that link), and the Guides, Plays, Reference, and Workflows indexes (two columns of groups; workflows as illustrated cards). Pages with a side rail (plays, workflows, guides, sources, opinions, rules) already use the width. The agents page stays a single column: it's written for agents. Owner, 2026-12-14. Many pages keep their content in a narrow column on the left, which looks unfinished. A layout system, shown on Start first, then applied across the site:
- heroes balanced like the home page's, with an illustration on the right;
- a long single section (Start's "What happens") with its title sticky on the left;
- other sections in two columns like How Sistema works: text on the left, something to look at on the right (an illustration, a screenshot, a list of outputs).

- [x] Start as the reference, the owner's review
- [x] Applied to the other entry pages, then the rest of the site, page by page
- [x] DESIGN.md records the patterns

## Task V8.13: The plays page's workflows

**Status:** done 2026-12-14. The three goals' workflows as cards with their illustrations, linking to the goal pages and the workflows; any other workflow listed after them. Owner, 2026-12-14. More than three workflows can exist; the main three (Start, Upgrade, Maintain) are elevated, the rest listed after.

## Task V8.14: The Maintain page, simplified

**Status:** done 2026-12-14. Routes grouped as Add, Check, Change, Plan (`src/lib/journey/routes.ts`, tested), each group a card with an illustration; a single-play route is its title, linked to the play; the token build and Figma said once as a line. The page uses the balanced layout parts. Owner, 2026-12-14. The routes grid is long and repetitive (most routes are one play; the multi-play ones repeat the token build and Figma). Group them by what you want to do, as a grid with simple illustrations, without numbered lists.

## Task V8.9: Gate

**Status:** the owner's go, 2026-12-14; merged to `main`.

Evidence:
- 78 pages from the sitemap, plus the 404, at 1280 light, 1280 dark, and 390: 237 loads, every page 200 (the 404 404), no script errors, no failed requests, no sideways scrolling (three pages re-checked after the machine slept mid-run).
- Keyboard: the home page's first 14 tab stops in order, each with a focus ring. Reduced motion: no live illustrations; the scene jumps between states.
- Claims: steps, files, tools, and approvals on the home and goal pages come from the contracts (tests); Upgrade's report matches `project.audit`; Connect's tools match the MCP server's nine; the Relay page's facts come from `examples/relay/`.
- Build check, 336 tests, and lint pass. Preview https://sistema-git-v8-jtd-604ef502.vercel.app: smoke test 24 pass, 0 fail; the new pages and assets 200.
- Two deploy fixes found on the way: `tools/vercel-ignore.sh` now builds a branch's first push; `.vercelignore` drops only the root `examples/` folder, not the `/examples/relay` route.
- Retro `docs/v2/retro-phase-8.md`, log archived to `logs/v2-phase-8.md`, AGENTS.md patterns, V9 drafted (`tasks/v2/phase-9.md`).

- [x] Every page checked at 1280 and 390 px, light and dark, keyboard and reduced motion
- [x] Claims audit: every capability shown on the new pages traces to content
- [x] Build, tests, lint passing; preview smoke test
- [x] Retro, log archive, AGENTS.md patterns, next task file
- [x] Owner's go; merge to `main`; production smoke test
