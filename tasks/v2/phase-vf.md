# v2 Task File: VF, final review and merge

**Goal:** `v2` reviewed by the owner in one pass and merged into `main`, with production confirmed.
**Plan references:** ROADMAP section 4 (VF); plan 15.
**Starting point (end of V6):**
- Seven tools: palette, contrast, type scale, specimen, token validator, dark mode, and Figma export. The first six are also MCP tools (nine MCP tools in all).
- Four workflows (start, audit, patterns, session) through paste-in, the MCP server, and Agent Skills.
- 258 tests, 0 violations, and decisions D1 to D47.
- The review map: `docs/v2/REVIEW_GUIDE.md`.

**Out of scope:** paid agent runs (D38). The harness plan stays ready to run after launch.

## Task VF.0: Content still due before launch

**Status:** done (2026-11-29)

- **Closeness check:** plays, opinions, and rules checked (`_meta/LICENSE_AUDIT.md`). Two fixes:
  - `opinion.status-as-detail` no longer claims Polaris uses tinted message backgrounds (the notes don't support it);
  - `opinion.short-motion` and the motion guide credit Emil Kowalski for the keyboard-menu point.
- **AI interface guide sourced:** Carbon for AI (from the website source), Apple's generative AI guidelines, and Google's People + AI Guidebook (CC BY-NC-SA, paraphrase only), each with a reference note and credited where used. Streaming and input details stay Sistema's stated defaults.
- **Open findings, decided with the owner:**
  - **Dropped connection:** a retry-once and one-at-a-time note in the specimen tool's instructions; the cause logged for after launch.
  - **Outline:** the run loop's instruction made firmer, in the text every channel shares.
  - **Skill visit ID:** logged for after launch.

- Closeness check for plays, opinions, and rules, recorded in `_meta/LICENSE_AUDIT.md` as the guides were in V5.9.
- Source the AI interface guide (`guide.ai.ui-patterns`), through the source intake process, or keep it as Sistema's stated defaults and say so plainly.
- Decide each open finding with the owner: fix now, or log for after launch.
  - one dropped connection during parallel specimen calls;
  - the workflow outline not always shown;
  - skill runs carrying no visit ID.

- [x] Checks recorded; the AI guide sourced or its status stated; each finding decided

## Task VF.1: Final checks

**Status:** done (2026-11-29)

- Finish `docs/v2/REVIEW_GUIDE.md`: the open items as they stand, and the check results.
- Run lint, the content check, tests, and the build on `v2`.
- Smoke-test the Vercel preview: `/raw` and `/bundle`, every tool API through GET (from the `/api` index examples), `/mcp`, and a skill download.

- [x] Every check passes, with results in the review guide (33 preview checks; one lint warning fixed)

## Task VF.2: Project files for the v2 structure

**Status:** done (2026-11-29)

Bring `AGENTS.md`, `SESSION_LOG.md`, and `docs/META-PLAN.md` up to date for the v2 structure, dropping the "overhaul in progress" framing that applies only while on the branch.

- [x] Files current (the post-merge branch model is a proposal for VF.3)

## Task VF.3: Owner review

**Status:** done (2026-11-29)

The owner reviews with the review guide. Fixes land on `v2` as `VF` commits.

- [x] Owner approves the merge (2026-11-29). Fixes: the footer rests on a dark neutral; the Figma import steps say what to do; content principle 10 on written steps. The post-merge branch model in `docs/META-PLAN.md` stands. Figma MCP setup logged as the first V7 task.

## Task VF.4: Merge and production

**Status:** done (2026-11-29)

Merge `v2` into `main`. Confirm the production deploy at sistema.johnthedesigner.com, and smoke-test `/raw`, `/bundle`, every tool API through GET, and `/mcp` against the production domain.

- [x] Production confirmed: 33 of 33 smoke checks pass on sistema.johnthedesigner.com, and every agent-facing link uses the production domain. Vercel held the production build until CI passed; CI had been failing on test timeouts, fixed in `f4eaab5`.
