# SESSION_LOG.md

## Current State

**Phase:** V7, Figma setup through Figma's MCP server (`tasks/v2/phase-7.md`), at its gate (V7.6). v2 is live.
**Branch:** `v7`. `main` already holds V7 up to `69f2574` (merged early at the owner's request); the gate merge brings the rest. `main` is production. `v2` is finished; GitHub's `v2` stops at `a4e1011`.
**Last completed task:** V7.5 (the run on a real project: setup, second run, mode switch, and fallback all pass).
**Next task:** V7.6 gate: the owner's approval, then merge `v7` to `main`, set `sistema.json` `continue` to `https://sistema.johnthedesigner.com/raw/workflows/session` in that commit, push, and smoke-test production. No next phase is planned yet.
**Blockers:** none.
**Notes:** Preview https://sistema-git-v7-jtd-604ef502.vercel.app; production https://sistema.johnthedesigner.com. Vercel holds production builds until CI passes, so check CI after every push; CI runs only on `main` and `v2` pushes, so run lint and tests locally before merging a phase branch. Push only when a preview or production is needed; `tools/vercel-ignore.sh` skips builds for record-only pushes. `v1-baseline` tag marks `main` before v2. Commit messages start with the task ID, and a commit runs only after `npm run build:check` passes. Codex's CLI is at `/Applications/Codex.app/Contents/Resources/codex-cli/bin/codex`. Figma: still unknown whether its import reads descriptions, and which alias key spelling it uses. Sistema's Figma file: https://www.figma.com/design/dhau1CmDAwpfTnPc7iv3RZ/Untitled. Phase VF and 7 entries are archived in `logs/`.

---

## Session log
