# Meta-Plan: Sistema

**For:** the owner.
**Purpose:** what Sistema is, where its working files are, and how a session runs, from task to merge. `AGENTS.md` is the agent's half of this: the rules and patterns a session follows. This file is the owner's half: how work is planned, checked, and approved.

Rewritten in VF.2 (2026-11-29) for the v2 structure. The v1 version (the knowledge base, phases 0 to 9) is at the `v1-baseline` tag.

---

## What Sistema is

Sistema guides an AI coding agent through building a design system in a person's own repository, with the person's approval at each stage. It is two things in one repository:

- **Content** (`content/`): plays, workflows, rules, opinions, guides, file format pages, and the source list.
- **The site** (`src/`): renders the content for people, and for agents as paste-in text (`/raw`), an MCP server (`/mcp`), and Agent Skills (`/skills`). It hosts seven tools with APIs: palette, contrast, type scale, specimen, token validator, dark mode, and Figma export.

Internal reference notes (`reference/`) sit behind both. Guides are written from them. They are never shown as Sistema content.

The site follows Sistema itself: `sistema.json`, `DECISIONS.md`, and `DESIGN.md` at the root.

## Where things are

| What | Where |
|---|---|
| Rules and patterns for agents | `AGENTS.md` |
| What happened last, what's next | `SESSION_LOG.md` ("Current State" first) |
| Task files | `tasks/v2/phase-N.md` |
| Plan and the reasons behind it | `docs/v2/SISTEMA_PLAN.md`, amended by `docs/v2/capability-model.md` and `docs/v2/PLAN_CORRECTIONS.md` |
| Decisions (D1 onward) | `docs/v2/decisions.md` |
| How to write content | `docs/v2/content-principles.md` |
| Tool API shapes | `docs/v2/tool-apis.md` |
| Analytics design | `docs/v2/analytics.md` |
| Behavior test plan (held under D38) | `docs/v2/harness-plan.md`; real client runs in `docs/v2/mcp-client-tests.md` |
| What v2 changed, phase by phase | `docs/v2/REVIEW_GUIDE.md` |
| Deferred work | `_meta/BACKLOG.md` ("After launch" first) |
| Licence decisions | `_meta/LICENSE_AUDIT.md`; sources waiting for intake in `_meta/PENDING_SOURCES.md` |
| Retros and archived logs | `docs/v2/retro-phase-N.md`, `logs/v2-phase-N.md` |

v1 files (`docs/phase-N-retro.md`, `tasks/phase-N.md`, `logs/phase-N.md`, `docs/REPO-SETUP-GUIDE.md`, and most of `_meta/`) are history. Don't work from them.

## How work is organized

**Phases and task IDs.** Work continues the v2 numbering. The roadmap reserves V7 for contingent items after launch (plan section 15): work that starts only on real demand. Task files live in `tasks/v2/phase-N.md`, task IDs are `VN.M`, and every commit message starts with one.

**Each phase's task file is written at the end of the previous phase**, so it reflects what that phase found. A task has a status, what it does, and checkable acceptance criteria. The last task of a phase is a gate: the agent shows the evidence for each criterion, and the owner says go.

**Branches.** Proposed for after the merge (confirm in VF.3):
- `main` is production. Vercel deploys it to sistema.johnthedesigner.com.
- A phase works on its own branch (`v7`), committed directly, checked on that branch's Vercel preview, and merged to `main` at the gate. This is the v2 model at phase size.
- A fix that can't wait for a phase goes on a short branch, gets checked on its preview, and merges once it passes.

**There are no compatibility promises yet.** URLs, prompt formats, and file names can change without redirects until there are outside users to protect.

**No paid test runs (D38).** Behavior tests with real agents stay planned, not run, until usage justifies the cost. Free checks (unit tests, the content check, smoke tests against a preview) always run.

## How a session runs

One task per session, or one clearly bounded part of one.

1. The agent reads `SESSION_LOG.md` "Current State", then the task in the current task file, then whatever the task cites. It works from the files, not from memory of the plan.
2. It does the task.
3. It runs the checks below and commits with the task ID. It pushes only when a preview or production is needed: a smoke test, the owner's review, or a gate. Each push is a Vercel build, and `vercel.json` skips builds for pushes that change only working records (`docs/`, `tasks/`, `logs/`, `_meta/`, `SESSION_LOG.md`, `AGENTS.md`). After a push, it checks that CI passed on that commit.
4. It updates `SESSION_LOG.md` and ticks the task's boxes.
5. It reports what was done and what it found, and asks to proceed. The owner approves the next task ("Approved, proceed to V7.2").

**What the agent never settles alone:**
- open decisions (it presents options with a recommendation);
- taste choices on the site (it shows a comparison page);
- new sources that don't fit a licence tier;
- anything that contradicts the plan (it stops, reports, and records the correction in `PLAN_CORRECTIONS.md`).

## Checks before a commit

- `npm run build:check` (or `npm run build` with no dev server running). It runs the content check with every rule blocking, then the build, then the output checks.
- `npm test` and `npm run lint`.
- Any new or changed page, checked in the browser at 1280 and 390 pixels wide, with no sideways scrolling on a phone.
- Content changes: `npm run uses -- <id>` before anything structural.
- Tool changes: the shared module, its API route, the MCP tool, and the tests agree (`route.test.ts` in `src/app/mcp/` checks the MCP side).

## End of a phase

1. A retro in `docs/v2/retro-phase-N.md`: what was done, what was learned, and what was deferred.
2. The phase's session entries archived to `logs/v2-phase-N.md`, leaving "Current State" in `SESSION_LOG.md`.
3. New patterns added to `AGENTS.md` "Patterns established", and its top note updated.
4. The next phase's task file written.
5. Gate evidence shown to the owner. The owner's go is logged in `SESSION_LOG.md` and the task file.
6. The phase branch merged to `main`, and production smoke-tested with `npm run smoke` (`tools/smoke.sh`): `/llms.txt`, `/raw/workflows/<id>` and `/full`, every tool's GET example from `/api`, `/mcp` with its instructions, and the skill downloads. It sends a `test-` visit ID, so analytics marks the traffic internal; pass a preview URL to check a preview.

## When things go wrong

- **The build fails.** Don't commit. Fix the cause, not the check.
- **The content check flags a rule value in prose.** Cite the rule ID instead of the value.
- **A route works locally and fails on Vercel.** It probably reads a file at request time. List the file in `outputFileTracingIncludes` (`next.config.ts`), as `AGENTS.md` describes under analytics.
- **A source can't be fetched.** Follow the intake steps in `AGENTS.md`: Firecrawl one page at a time, then the official GitHub or npm source, then stop and report. Never use an unofficial copy without approval.
- **An agent test shows the agent misreading Sistema.** Fix the content or the run loop text (`renderWorkflowStarter`), never one channel alone.

## Session prompts

Opening:

```
Read AGENTS.md. Then read SESSION_LOG.md, starting with Current State, and the
next task in its task file. Before changing anything, say what the task does,
which files it touches, and anything that conflicts with AGENTS.md.
```

Closing:

```
Before we finish: run the checks, confirm every acceptance criterion, update
SESSION_LOG.md (an entry and Current State), tick the task, add any new pattern
to AGENTS.md, and commit with the task ID. Don't start the next task.
```
