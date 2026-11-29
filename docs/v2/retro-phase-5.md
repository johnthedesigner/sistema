# v2 Phase 5 Retro

**Dates:** 2026-11-23 to 2026-11-28. **Tasks:** V5.0 to V5.10. **Replanned by D38:** launch readiness at no cost, with the test harness planned but not run.

## What shipped

- **A harness plan, ready to run** (V5.0, D39), and a **site claims check** (V5.1): the site promises what the plays ask of an agent, not what an agent always does.
- **Two new tools** (V5.2, D40): the token validator and dark mode mapping, through the API, the MCP server (nine tools, about 1,650 tokens per turn), and their pages.
- **Platform scope** (V5.3, D41): web first, said on How Sistema works and in `project.assess`.
- **A critical review and its launch work** (`docs/v2/review-critical.md`, D42 to D46):
  - **Messaging** (V5.4): the specimen is a stand-in for the product's screens, not a preview of them.
  - **An audit workflow** (V5.5): `workflow.audit`, `project.audit`, and new session routes, among them "document the system" (the default) and "build a page" (`components.build-page`). Rule `quality.consistency.system-first`.
  - **The site redesigned** (V5.6): the home page, How Sistema works as a landing page, Plays as a top-level section, Reference on two documentation patterns, and the big footer.
  - **Tool pages on one pattern** (V5.7, D46): how Sistema uses each tool comes first, then a demonstration with sticky controls, then what it assumes and the request agents send.
  - **Tool capabilities** (V5.8, D44):
    - contrast blends translucent colors;
    - the palette can anchor a seed exactly;
    - the validator and dark mode read DTCG color objects and mode folders, and say when files aren't in Sistema's shape;
    - dark mode handles 11-stop ramps and other role names;
    - the specimen has a phone layout;
    - the direction and existing-colors plays preview options in the person's running app.
- **Content upkeep** (V5.9): the nine guides due were rewritten in Sistema's template, and the closeness check now covers every guide (`_meta/LICENSE_AUDIT.md`).
- **The site's own system, changed by the owner along the way** (DECISIONS.md):
  - Plus Jakarta Sans for headings and the logo, re-outlined as SVG;
  - less blue and more contrast;
  - larger page titles;
  - graphic cards in the closing call to action.

## What went well

- **Reviewing as a critic before launch paid off.** One structured pass over every tool, play, and page (`review-critical.md`) produced most of this phase's work, and each finding became a task with a decision behind it.
- **The site following its own system caught real drift.** After the owner spotted an italic serif "vs", the rule and the drift checks turned up raw values, one-off colors, and patterns missing from DESIGN.md. Each new pattern is now recorded before or as it ships.
- **Tests and spec checks caught what reading wouldn't.**
  - The DTCG color format was checked against the 2025.10 spec before building.
  - A dark mode test found a white surface taking the wrong ramp.
  - The validator test turned a "folders aren't read" note into reading mode folders properly.
- **Checking sources found more than the obvious.** The closeness audit found:
  - verbatim quotes from sources that allow synthesis only;
  - Mailchimp's own examples reused under a non-commercial licence;
  - a quote used out of context;
  - credits to a source with nothing on the subject;
  - easing curves borrowed without saying so.

## What to watch

- **Two pushed commits failed the build** early in the phase, because the commit ran after a failing build. Every commit now runs only when `npm run build:check` passes (`build && git add && git commit`).
- **The site changed a lot in one phase,** and the owner's taste calls came mid-task (footer, fonts, blue, headings). Each was recorded in DECISIONS.md, but DESIGN.md's Components list is long now. Keep it accurate in VF.
- **Unsourced content.** The AI interface guide states Sistema's defaults with no sources; sourcing it is in the backlog. The plays, opinions, and rules haven't had the closeness check.
- **Findings carried from Phase 4, still open:**
  - one dropped connection during parallel specimen calls;
  - the workflow outline not always shown by agents;
  - skill runs carrying no visit ID.
- **No agent run has used the new capabilities** (anchoring, phone layout, previews in the running app). They're tested in code and documented, but not run end to end; the harness plan covers them.

## Numbers

| | Start of V5 | End of V5 |
|---|---|---|
| Tests | 210 | 241 |
| Decisions | D37 | D46 |
| Tools | 4 | 6 (with validator and dark mode) |
| MCP tool list | 7 tools, about 1,240 tokens per turn | 9 tools, about 1,650 tokens per turn |
| Workflows | start, patterns, session | start, patterns, session, audit |
| Specimen page types | 6 | 7 (with phone) |
| Guides with a closeness check | 6 | 19 (all) |
| Content violations | 0 | 0 |
