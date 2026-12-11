# SESSION_LOG.md

## Current State

**Phase:** V8, Start / Upgrade / Maintain (`tasks/v2/phase-8.md`, draft). V7 finished and merged.
**Branch:** `v8`, from `main` at `84c92e0`. `main` is production.
**Last completed task:** V8.1, the journey model (`src/lib/journey/`), 2026-12-11. V8.5 (world concept comparison) in progress in parallel.
**Next task:** V8.2, navigation and goal URLs; V8.5 to review when its comparison page is ready.
**Blockers:** none.
**Notes:** Preview https://sistema-git-v7-jtd-604ef502.vercel.app; production https://sistema.johnthedesigner.com. Vercel holds production builds until CI passes, so check CI after every push; CI runs only on `main` and `v2` pushes, so run lint and tests locally before merging a phase branch. Push only when a preview or production is needed; `tools/vercel-ignore.sh` skips builds for record-only pushes. `v1-baseline` tag marks `main` before v2. Commit messages start with the task ID, and a commit runs only after `npm run build:check` passes. Codex's CLI is at `/Applications/Codex.app/Contents/Resources/codex-cli/bin/codex`. Figma: still unknown whether its import reads descriptions, and which alias key spelling it uses. Sistema's Figma file: https://www.figma.com/design/dhau1CmDAwpfTnPc7iv3RZ/Untitled. Phase VF and 7 entries are archived in `logs/`.

---

## Session log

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

