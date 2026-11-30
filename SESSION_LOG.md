# SESSION_LOG.md

## Current State

**Phase:** V7 finished (`tasks/v2/phase-7.md`); no next phase planned. v2 and V7 are live.
**Branch:** `main` (V7 merged at the gate); `v7` is finished. Start the next phase on its own branch from `main`. `main` is production. `v2` is finished; GitHub's `v2` stops at `a4e1011`.
**Last completed task:** V7.6, the V7 gate: approved by the owner on 2026-11-29; `v7` merged to `main`; `continue` points at production.
**Next task:** none planned. The next phase's task file is written when one is chosen.
**Blockers:** none.
**Notes:** Preview https://sistema-git-v7-jtd-604ef502.vercel.app; production https://sistema.johnthedesigner.com. Vercel holds production builds until CI passes, so check CI after every push; CI runs only on `main` and `v2` pushes, so run lint and tests locally before merging a phase branch. Push only when a preview or production is needed; `tools/vercel-ignore.sh` skips builds for record-only pushes. `v1-baseline` tag marks `main` before v2. Commit messages start with the task ID, and a commit runs only after `npm run build:check` passes. Codex's CLI is at `/Applications/Codex.app/Contents/Resources/codex-cli/bin/codex`. Figma: still unknown whether its import reads descriptions, and which alias key spelling it uses. Sistema's Figma file: https://www.figma.com/design/dhau1CmDAwpfTnPc7iv3RZ/Untitled. Phase VF and 7 entries are archived in `logs/`.

---

## Session log

### 2026-11-29 — V7 gate

- Owner approved the V7 gate. `v7` merged to `main`; `sistema.json` `continue` set to the production address. CI passed on `72a0ac6`; production smoke test 22 of 22.

### 2026-11-29 — D50, intent prompts

- Copied prompts state the person's intent ("Use the Sistema MCP server to update my design system."); the `session` workflow is renamed `update`; the MCP server sends instructions at connection (D50). Tested on the `prompts` preview in fresh VS Code Claude sessions: "update" in this repo and "start" in an empty folder both reached `next_step` on the first call. A claude.ai "Sistema Preview" connector serving old names was removed by the owner. Merged to `main`.

