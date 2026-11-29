# SESSION_LOG.md

## Current State

**Phase:** VF (final review and single merge). Phase 6 approved 2026-11-29. See `docs/v2/ROADMAP.md` section 4, `tasks/v2/phase-vf.md`, and `docs/v2/REVIEW_GUIDE.md`.
**Branch:** `v2`. All work commits here. Nothing merges to `main` until Task VF.
**Last completed task:** VF.1 (final checks).
**Next task:** VF.2, the project files for the v2 structure: AGENTS.md, SESSION_LOG.md, and `docs/META-PLAN.md`.
**Blockers:** none.
**Notes:** Preview: https://sistema-git-v2-jtd-604ef502.vercel.app. `v1-baseline` tag marks `main` before v2. Production domain: https://sistema.johnthedesigner.com. Commit messages start with the task ID (`VF.1: ...`), and a commit runs only after `npm run build:check` passes. Codex's CLI is at `/Applications/Codex.app/Contents/Resources/codex-cli/bin/codex`. Figma: still unknown whether its import reads descriptions, and which alias key spelling it uses.

---

## Session log

### 2026-11-28 — Phase 6 housekeeping

- Retro, review guide started, AGENTS.md, `tasks/v2/phase-vf.md`. Phase 6 entries are archived in `logs/v2-phase-6.md`.

### 2026-11-29 — VF.0

- Closeness check for plays, opinions, and rules: two opinion fixes. The AI interface guide sourced (Carbon for AI, Apple HIG generative AI, Google PAIR), with reference notes. The open findings were decided with the owner: specimen retry note, firmer outline text, skill visit ID after launch.

### 2026-11-29 — VF.1

- Lint, typecheck, 258 tests, the content check at every level, and the build all pass; the one lint warning (command palette results) fixed. 33 behavior checks against the preview pass: `/raw` routes, every tool API's GET example, `/mcp`, the visit ID rewrite, and the three skill downloads. Results are in `docs/v2/REVIEW_GUIDE.md`. A visit ID must be `test-` or `internal-` plus a UUID to be added to links; `smoketest` is ignored by design.
