# v2 Review Guide

A map for the owner's single review of the `v2` branch before it merges to `main` (ROADMAP section 4, VF). Started in V6.3; VF finishes it with the final check results.

**How to read the history:** every commit starts with its task ID, so `git log --oneline --grep "^V3"` shows one phase. Each phase has a task file (`tasks/v2/phase-N.md`), a retro (`docs/v2/retro-phase-N.md`), and its decisions in `docs/v2/decisions.md`. The site's own design decisions are in the root DECISIONS.md.

**Where to start:** the site itself (the Vercel preview of `v2`), then `AGENTS.md` for the structure, then the phases below in order.

## Phase 0: Groundwork (2026-11-14)

- **What changed:**
  - a repo audit, a bug inventory, and plan corrections;
  - the capability model;
  - `{{sistema_url}}` resolved once, on the server;
  - the content checker, blocking the build;
  - Vitest and ESLint.
- **Where to look:** `docs/v2/capability-model.md`, `docs/v2/bug-inventory.md`, `src/lib/placeholders.ts`, `tools/validate/content/`.
- **Gate evidence:** the build passes with code-level checks blocking, and there are no placeholders or relative URLs in agent output (`tasks/v2/phase-0.md`).
- **Decisions:** the Phase 0 gate entry.

## Phase 1: The content model (2026-11-14 to 2026-11-17)

- **What changed:**
  - plays, workflows, rules, opinions, guides, file format pages, and sources in `content/`, with Zod schemas and contract checks;
  - every channel generated from one source;
  - `sistema.json`, DECISIONS.md, and DESIGN.md as project state;
  - the site rebuilt on the model;
  - reference material made internal.
- **Where to look:** `content/`, `src/lib/content/`, `/raw`, `/sources`, `llms.txt`.
- **Gate evidence:** every play and workflow renders in each channel; no restated rules; the owner approved the narrative, IA, opinions, state model, and both fit reviews.
- **Decisions:** D1 to D10.

## Phase 2: Tools (2026-11-17 to 2026-11-18)

- **What changed:**
  - tool APIs on one convention (GET and POST, errors with working examples);
  - contrast against the rules registry;
  - palette and type scale sharing their algorithms with their pages;
  - consistency tests;
  - usage analytics with nothing stored on the device.
- **Where to look:** `docs/v2/tool-apis.md`, `src/lib/tools/`, `src/app/api/`, `docs/v2/analytics.md`.
- **Gate evidence:** all tool tests pass, tool defaults pass the registry, and every tool works through GET.
- **Decisions:** D11 to D13.

## Phase 3: Reference project and site (2026-11-18 to 2026-11-22)

- **What changed:**
  - Relay built end to end;
  - the aesthetic baseline and specimen tool;
  - the palette rules;
  - about 50 fixes from the reference run;
  - guide rewrites and the components guide;
  - content principles;
  - the site restructured on its own design system;
  - the visual direction template.
- **Where to look:** `examples/relay/`, `docs/v2/reference-run.md`, `docs/v2/content-principles.md`, the root `sistema.json`, DECISIONS.md, and DESIGN.md, `public/templates/visual-direction.html`.
- **Gate evidence:** the owner approved the guides and the site structure, and the reference project passed its checks at each milestone.
- **Decisions:** D14 to D31.

## Phase 4: Agent channels (2026-11-22 to 2026-11-23)

- **What changed:**
  - the MCP server at `/mcp`;
  - the connect page;
  - Agent Skills per workflow;
  - one text rendered for three channels;
  - client tests in Claude Code and Codex.
- **Where to look:** `src/app/mcp/route.ts`, `src/lib/mcp/`, `src/lib/content/render-skill.ts`, `/connect`, `docs/v2/mcp-client-tests.md`.
- **Gate evidence:** the client tests reached the direction approval in each channel; the owner approved.
- **Decisions:** D32 to D37.

## Phase 5: Launch readiness at no cost (2026-11-23 to 2026-11-28)

- **What changed:**
  - the harness plan (not run, D38);
  - the site claims check;
  - the token validator and dark mode tools;
  - web-first scope;
  - the critical review and its work:
    - messaging;
    - the audit workflow;
    - the site redesign;
    - tool pages on one pattern;
    - tool capabilities;
  - content upkeep and the closeness check on every guide;
  - the owner's changes to the site's look (Plus Jakarta Sans, less blue, larger titles).
- **Where to look:** `docs/v2/harness-plan.md`, `docs/v2/review-critical.md`, `/tools`, `/how-it-works`, `_meta/LICENSE_AUDIT.md`.
- **Gate evidence:** the harness plan approved, the site claims match the evidence, and the launch work (V5.4 to V5.8) is done; the owner approved.
- **Decisions:** D38 to D46.

## Phase 6: Figma export (2026-11-28)

- **What changed:**
  - Figma's import routes checked against its docs;
  - the export through Figma's native DTCG import, with roles linked to primitives and each theme as a mode;
  - the Figma step in `tokens.pipeline`;
  - the palette tool's Figma file;
  - the tokens guide section;
  - the `/tools/figma` page.
- **Where to look:** `src/lib/tools/figma.ts`, `/api/figma`, `tokens/figma/`, `/tools/figma`, `content/guides/tokens/architecture.md` ("Tokens in Figma"), `docs/v2/tool-apis.md` section 9.
- **Gate evidence:** the owner imported Sistema's tokens into Figma, with every role linked to its primitive and Light and Dark as modes (`tasks/v2/phase-6.md`).
- **Decisions:** D47.

## Settled in VF.0 (2026-11-29)

- **Closeness check** for plays, opinions, and rules: done, with two opinion fixes (`_meta/LICENSE_AUDIT.md`). Every guide was checked in V3.5 and V5.9.
- **The AI interface guide** is sourced from Carbon for AI, Apple's generative AI guidelines, and Google's People + AI Guidebook.
- **Open findings**, decided with the owner:
  - **Dropped connection:** a retry note in the specimen tool's instructions; the cause logged.
  - **Outline:** firmer run loop text.
  - **Skill visit ID:** logged for after launch.

  All three are in `_meta/BACKLOG.md` under "After launch".

## Still open at launch

- **Not run end to end by an agent:**
  - palette anchoring, the phone layout, and previews in the running app (V5.8);
  - the Figma step in `tokens.pipeline` (V6.2);
  - whether the firmer outline text works.

  The harness plan covers them; D38 holds paid runs until usage justifies them.
- **Figma:** whether it reads descriptions, and which alias key spelling it uses.

## Final checks (VF fills these in)

- [x] Lint, content check, tests, and build on `v2` (VF.1, 2026-11-29): lint clean after one fix (the command palette's results memoized), typecheck clean, 258 tests in 27 files, 0 content violations at every level, build and output checks pass.
- [x] Behavior tests against the Vercel preview (VF.1, 2026-11-29), 33 checks, all passing:
  - `/llms.txt`, `/raw/agents`, and each workflow's starter and full text (`/raw/workflows/<id>/full`), with no placeholder left and the firmer outline text in `start` and `patterns`;
  - a play, two guides (the Figma section, the AI guide's credits), rules, opinions, sources, the `sistema.json` schema, and the DESIGN.md page;
  - the visit ID added to every Sistema link when `c` is a valid ID;
  - every tool's GET example from the `/api` index (contrast, palette, type scale, specimen, validate, dark mode, Figma), and an error that carries an example URL;
  - `/mcp`: initialize, the nine tools, `next_step`, a palette call, and the four prompts;
  - the three skill downloads.
- [x] `AGENTS.md`, `SESSION_LOG.md`, and `docs/META-PLAN.md` current (VF.2, 2026-11-29). `docs/META-PLAN.md` proposes the branch model after the merge; confirm it in the review.
- [x] Owner review; fixes as `VF` commits (VF.3, 2026-11-29): the footer at rest on a dark neutral, and the Figma import steps rewritten as direct actions. Merge approved.
- [x] Merged to `main` (VF.4, 2026-11-29, `74f8689`); production smoke test of `/raw`, the full workflow texts, every tool API through GET, `/mcp`, and the skill downloads: 33 of 33 pass. Production built only once CI passed (`f4eaab5` fixed CI's test timeouts).
