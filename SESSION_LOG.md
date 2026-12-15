# SESSION_LOG.md

## Current State

**Phase:** V8 done and merged to `main` (2026-12-14). V9 drafted (`tasks/v2/phase-9.md`), waiting for the owner's choices.
**Branch:** `main` (production). V9 will branch from it as `v9`.
**Last completed task:** V8.14 (Maintain simplified) and the gate's write-ups: retro, log archive (`logs/v2-phase-8.md`), AGENTS.md patterns, the V9 draft.
**Next task:** V9, once the owner picks its tasks.
**Blockers:** none.
**Notes:** Preview https://sistema-git-v7-jtd-604ef502.vercel.app (V8's will be the `v8` branch preview); production https://sistema.johnthedesigner.com. Vercel holds production builds until CI passes, so check CI after every push; CI runs only on `main` and `v2` pushes, so run lint and tests locally before merging a phase branch. Push only when a preview or production is needed; `tools/vercel-ignore.sh` skips builds for record-only pushes. `v1-baseline` tag marks `main` before v2. Commit messages start with the task ID, and a commit runs only after `npm run build:check` passes. `npm run illustrations` regenerates the illustration stills and the live module from the sheet. Codex's CLI is at `/Applications/Codex.app/Contents/Resources/codex-cli/bin/codex`. Figma: still unknown whether its import reads descriptions, and which alias key spelling it uses. Sistema's Figma file: https://www.figma.com/design/dhau1CmDAwpfTnPc7iv3RZ/Untitled. Phases VF, 7, and 8 are archived in `logs/`.

---

## Session log

### 2026-12-14 — V8.9, gate evidence

- Page sweep (237 loads) clean; keyboard and reduced motion spot-checked; claims checked. Preview deployed after two fixes: the Vercel ignore step skipped a branch's first push (it compared with the previous commit, which only changed records), and `.vercelignore`'s unanchored `examples/` removed the `/examples/relay` route, failing the link check on 78 pages. Preview smoke test 24/0. Waiting for the owner's go to merge.

### 2026-12-14 — Maintain's illustrations; the orb study

- Owner: Plan is now a path with three staircases off it, an activator on the path in line with each; on hover the orb visits each and takes its color. Maintain's cards all have real hover movements (Add: finials sink and re-emerge through their openings; Check: the ring scans; Change: the circle lifts and spins; Plan: the orb's walk). The Maintain hero's loop: the orb hops from activator to activator, pausing; each activator changes color as the orb arrives.
- The orb reads as gradients (owner). `docs/v2/comparisons/world-studies/orb-study.html` compares four: today's; a lit sphere (bright rim, moving inner glow, breathing halo, its light on the deck); the same giving off motes that trail it; a crystal lit from inside. Waiting for the owner's pick; the gate's merge waits too.

### 2026-12-14 — The crystal

- Owner chose D from the orb study: the orb is now a small crystal lit from inside, turning, with a breathing halo and its light pooled on the deck, in the scene, the path kit, and every illustration (`crystalOrb`, the same code in all three). Hover flourishes take their own length (`hoverMs`); Plan's walk is 5 seconds (it looked fast-forwarded at 1.4). World spec section 6 updated.

### 2026-12-14 — Phone slides fade less

- Owner: on phones the fade behind the slides hid important scenery. The panel now takes the current slide's height (not the tallest), solid only behind the text with a 3.5rem fade above it (was half the panel solid plus 6rem of fade).

- Owner: the panel behind the phone slides is 75% opaque, not solid (90% first).

- Owner: "See how it works" shows only once the orb is at rest at the start (the scene reports where the orb settles, `onSettle`), so scrolling back up doesn't bring it back before the orb does.

### 2026-12-14 — V8 gate: go

- Final preview smoke test 24/0. The owner said go; `v8` merged to `main` (`2c091bd`). CI passed, Vercel deployed, production smoke test 24/0.

### 2026-12-14 — About this site

- Owner: credit the scenes as an homage to Monument Valley. `/about`: which parts are the game's (isometric grid, simple lighting, waypoint markers, low-poly look) and which were imagined for Sistema's story, the owner's case for why the game fits design systems, and what the site is made with (typefaces, three.js, Lucide, Next.js, Tailwind, Style Dictionary, culori), cross-linked. Footer link under Learn; sitemap; share card. Branch `about`, merged straight to `main` at the owner's request.

### 2026-12-14 — No flicker under the crystal

- Owner: the glow on the deck blinked as the crystal bobbed. Cause: the light pool hung 0.54 below the crystal, 0.01 above the deck at rest, and the bob (up to 0.1 either way) took it below the deck, where the depth test hid it. Raising it (first try) still bobbed; the owner pointed out light on a surface should stay on the surface. Laying it on the surface below (a downward ray each frame) stopped the bob, but the disc was wider than the path and hung past its edges, so it read as a disc, not light (owner). The disc is gone: every surface's shader (`poolShader`, gathered per frame by `lightPools`, up to four crystals) works out the crystal's light by distance and facing, so it ends at a path's edge and catches a doorway's side. Light mode tints in display space from the clipped surface (white stone is above 1.0 before clipping, so a linear mix vanished); dark adds. Same code in the scene, the path kit, the sheet, and the illustration module's own scenes. The flat halos, drawn at the crystal's centre, were cut by the deck below with a moving edge; they're now drawn a little toward the camera (0.5 and 0.25), so only what's really in front of the crystal hides them (checked at a gate's doorway). Same code in the scene, the path kit, and the sheet; illustrations regenerated.
- Owner: "Patterns builds core components…" on the home page is jargon, like "a Start run". Rewrote it, "After Start" (home), the Plays index lead ("Start builds… Audit takes stock… Patterns builds…"), the Connect page's "prompt box on Start, Upgrade, and Maintain" (now "pages"), the Start page's phase label (now Components), and "route" on the home, Upgrade, Maintain, and Workflows pages and the orient play's description. One milestone label map now (journey's `MILESTONE_LABEL`; play chips read Components and Ongoing). `content.workflow-as-noun` now also flags a workflow name as a subject ("Patterns builds") or after a preposition ("after Start"); it caught two more in the patterns and update workflows. Principle 7 updated.

