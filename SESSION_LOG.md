# SESSION_LOG.md

## Current State

**Phase:** V7, Figma setup through Figma's MCP server (`tasks/v2/phase-7.md`). v2 is live (VF.4, 2026-11-29).
**Branch:** `v7`, from `main`; merges at the V7 gate (`docs/META-PLAN.md`). `main` is production. `v2` is finished; GitHub's `v2` stops at `a4e1011`.
**Last completed task:** V7.4 (specimen pages in Figma, layout approved; `tokens.figma-setup` step 10).
**Next task:** V7.5, the run on a real project (Sistema's own tokens into a new Figma file, with Sistema's and Figma's MCP servers).
**Blockers:** none.
**Notes:** `v7` is pushed (`fded530`, preview https://sistema-git-v7-jtd-604ef502.vercel.app) for the V7.5 run. Production: https://sistema.johnthedesigner.com. Vercel holds production builds until CI passes, so check CI after every push. Push only when a preview or production is needed; `vercel.json` skips builds for record-only pushes. `v1-baseline` tag marks `main` before v2. Commit messages start with the task ID, and a commit runs only after `npm run build:check` passes. Codex's CLI is at `/Applications/Codex.app/Contents/Resources/codex-cli/bin/codex`. Figma: still unknown whether its import reads descriptions, and which alias key spelling it uses (V7.2 used the Plugin API, not the import). The V7.2 draft file holds the trial collections and frame.

---

## Session log

### 2026-11-28 — Phase 6 housekeeping

- Retro, review guide started, AGENTS.md, `tasks/v2/phase-vf.md`. Phase 6 entries are archived in `logs/v2-phase-6.md`.

### 2026-11-29 — VF.0

- Closeness check for plays, opinions, and rules: two opinion fixes. The AI interface guide sourced (Carbon for AI, Apple HIG generative AI, Google PAIR), with reference notes. The open findings were decided with the owner: specimen retry note, firmer outline text, skill visit ID after launch.

### 2026-11-29 — VF.1

- Lint, typecheck, 258 tests, the content check at every level, and the build all pass; the one lint warning (command palette results) fixed. 33 behavior checks against the preview pass: `/raw` routes, every tool API's GET example, `/mcp`, the visit ID rewrite, and the three skill downloads. Results are in `docs/v2/REVIEW_GUIDE.md`. A visit ID must be `test-` or `internal-` plus a UUID to be added to links; `smoketest` is ignored by design.

### 2026-11-29 — VF.2

- `docs/META-PLAN.md` rewritten for v2: what Sistema is, where the working files are, how phases, tasks, sessions, checks, and phase ends run, and a proposed branch model for after the merge (a branch per phase, merged at its gate; urgent fixes on short branches). `AGENTS.md`'s top note and work conventions no longer describe the overhaul as in progress.

### 2026-11-29 — VF.3

- Owner review. Fixes: the footer rests on neutral.900, with blue, red, and yellow as equal hover states; the Figma import steps say what to do (create a collection named Primitives) everywhere they appear, and the demo builds its numbered steps from the export; content principle 10 on written steps. Figma MCP setup agreed as the first V7 task (backlog "After launch"). Merge approved.

### 2026-11-29 — VF.4

- `v2` merged into `main` (`74f8689`). Vercel made no deployment or status for it, though every `v2` push got a preview. No repo cause found: no `vercel.json`, `main` is the default branch, same author, under the daily limit.
- Found while diagnosing: CI had failed on almost every `v2` commit since about 2026-11-23 and on all since 2026-11-28. The palette and specimen sweeps run over Vitest's 5-second limit on GitHub's runners. Unnoticed because the session notes said CI was green; previews built anyway. Fixed with `testTimeout: 30_000`.
- Fewer deployments (owner): push only when a preview or production is needed; `vercel.json` skips builds for record-only pushes; check CI after each push.
- CI passed on `f4eaab5`, and Vercel then built production: it was holding production until CI passed. 33 of 33 smoke checks pass on production, with every agent-facing link on the production domain. v2 is live.

### 2026-11-29 — V7 starts

- `tasks/v2/phase-7.md` written: Figma setup through Figma's MCP server (V7.1 to V7.6), with V7.0 done.
- V7.0: site search listed four of seven tools under old names and matched only whole phrases ("palette generator" found nothing). The tool list now lives in `src/lib/tools/pages.ts` for the tools page and search; multi-word queries match word by word. 262 tests.
- V7.0 follow-ups (owner): search results show the kind's icon badge and a colored kind badge right after the title, colored by site section (Get started blue, Plays red, Guides green, Tools yellow, Reference purple; purple ramp from the palette library); wider overlay.
- V7.0 follow-up (owner): when a choice changes the prompt, the box flashes yellow and the changed words get a `highlight` mark; the prompt box grows with its text (fixes long prompts cut to one line on phones).
- Figma's remote MCP server added to Claude Code for this project (`claude mcp add --transport http figma https://mcp.figma.com/mcp`, local scope); the owner signs in through `/mcp`. The claude.ai Figma connector returned "Server not found"; use the plain `figma` server.
- V7.1: notes on Figma's MCP tools and the Plugin API for variables. Writing goes through `use_figma`, which runs Plugin API code. D48: its own play, with setup code Sistema generates from `toFigma`.
- V7.2: trial in the owner's draft file through `use_figma`. Two primitives and two roles were created and linked, marked with shared plugin data, and a rerun added nothing. Description, scopes, and WEB code syntax set; a frame bound to `color/surface` shows Light and Dark. Not in Figma's docs: `use_figma` forbids `setPluginData` but `setSharedPluginData` works; scopes default to `ALL_SCOPES`; `get_variable_defs` shows only resolved hex values, labeled by code syntax; values are 32-bit floats. The import questions from V6 are still open.
- V7.3: `tokens.figma-setup` play; `/api/figma` `output: "setup"` generates Plugin API steps from `toFigma` (plan, write, check, effect styles, removal), matching by mark then name, never changing what Sistema didn't create unless `adopt`. Owner: hiding primitives from pickers is a choice (`primitives`), not automatic (D49). Tested against a fake `figma`, then run in the draft file on a small token set: plan, write with adopt, clean check, styles.
- V7.4 (in progress): specimen pages generated as `use_figma` steps (Color, Type, Spacing and shape), every value bound to a variable. Ran the full setup of Sistema's tokens in the draft file first (336 variables, styles). Found: every text property binds (Figma's skill says otherwise); descriptions read back HTML-escaped (`&#39;`), so the check decodes; ramps had uneven scopes and status colors were fill-only, both fixed (D49 amended).
- V7.4: owner's review: palette.logo split into palette.logo-blue/-red/-yellow (still primitives; the footer roles carry the purpose). In Figma the rerun created the 6 new names, the remove step deleted the 6 old ones, and the pages redrew in place with layout fixes. Figma's panel shows description apostrophes correctly. Waiting for layout approval.
- V7.4 done: owner approved the layout; the play draws the specimen pages after the check (step 10), replacing its test frame. Guide, tool docs, and API index mention them.
- V7.5 started: `v7` pushed for a preview (owner); the Vercel build passed, and the preview's setup API and MCP `read` of the play work. The owner runs the play in a fresh Claude Code session.
