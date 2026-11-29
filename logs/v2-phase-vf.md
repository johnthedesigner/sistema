# v2 Phase VF session log (archived)

Phase VF ran on 2026-11-28 to 2026-11-29 (VF.0 to VF.4): the review and merge of v2 to `main`. Details are in `tasks/v2/phase-vf.md`.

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
