# V8 brief: review and amended plan

**For:** the owner, and every V8 session after this one.
**Status:** answered, 2026-12-11. The owner accepted the four proposals in section 10 (D55 to D58 in `docs/v2/decisions.md`). Other amendments marked **(proposed)** stand as this phase's working direction; each is settled in the task that builds it.
**Reads with:** `handoff.md` (the owner's brief, as received), `reference-board.html` (its visual references; open in a browser, images load from their sources), `kickoff.md` (the brief's own kickoff prompt).

**Precedence.** Where this review and the brief disagree, this review wins once the owner has answered. Where either disagrees with `AGENTS.md`, `DESIGN.md`, `VOICE_AND_TONE.md`, or a recorded decision, the recorded rule wins until the owner changes it and the change is logged. The brief is a direction, not a specification.

---

## 1. What the repository already has

The brief was written partly from an outside view of the site. Checked against the code on 2026-12-11:

| Brief assumes | What's there |
|---|---|
| Hero is prompt-first, MCP behind a click | True. `PromptBox` (`src/components/site/PromptBox.tsx`) opens on "Paste a prompt"; "Use the MCP server" swaps the text for the MCP request. Above it, three goal cards (D42): Start a design system, Audit what I have, Update my system. Update opens 13 routes (D43). |
| Goal selection should carry into the starter | Already does: the goal card changes the prompt text, which flashes yellow on change. |
| MCP setup per agent | `/connect` (`ConnectClients.tsx`): Claude Code, Codex, Cursor, VS Code, Windsurf, and mcp-remote, each with its command or config and the visit ID in the URL. |
| Navigation | Get started (menu: How Sistema works, Start, Audit, Update, Connect), Plays, Guides, Reference, Tools (`src/components/layout/Nav.tsx`). |
| Workflows: Start, Audit, Build Patterns, Update | Exact: `content/workflows/{start,audit,patterns,update}.md`. Counts today: 27 plays, 4 workflows, 33 opinions, 7 tools (the brief's numbers still hold for those). |
| A task model with work, artifacts, validation, progression needs designing | **It mostly exists.** Every play's front matter is a contract: `requires`, `produces` (file paths), `tools`, `rules`, `evidence` (what must be shown), `kind`, `milestone`. Workflows give order, optional steps (`?`), and gates. `sistema.json` records each step's `status` (`complete` or `skipped`), date, and one line of evidence. |
| Approval per task | **Not how Sistema works.** Approval happens at gates: `direction-approved` and `foundations-approved` in Start, `components-approved` in Patterns, `audit-reviewed` in Audit. A play ends when its evidence is shown; a failing check is fixed inside the play ("Do not write a failing pair"). |
| No 3D technology | Correct. No three.js, no canvas library. Motion is CSS transitions with `motion-reduce:` variants and two keyframe animations (the yellow flash). |
| Brand: neutral with bright primaries | True, with rules the brief doesn't know (section 3). |
| A real example to show | Two: Sistema's own run (the site follows Sistema: root `sistema.json` with 11 completed steps and their evidence, `DECISIONS.md`, `tokens/src/`, `sistema-review/`), and the Relay worked example. |
| Privacy may be under-disclosed | The privacy page states that tool inputs (colors, ratios, role names) are recorded, that `telemetry.id` in `sistema.json` links a project's sessions, and that location is coarse with no IP. The finding is disclosed. Keep claims on new pages consistent with that page. |

**Processes this phase follows unchanged** (`docs/META-PLAN.md`, `AGENTS.md`): a phase branch (`v8`) merged at a gate; one task per session with acceptance criteria; `npm run build:check`, `npm test`, `npm run lint` before each commit; every new page checked at 1280 and 390 px; consequential visual choices shown as comparison pages; new UI patterns recorded in `DECISIONS.md` and `DESIGN.md` (`quality.consistency.system-first`); no paid agent runs (D38); push only when a preview is needed.

---

## 2. What holds up

Kept as the brief states them:

- Goals as the entry points (Start / Upgrade / Maintain), with the technical material behind one Library entry. The four workflows already map onto them (section 4).
- The hero stays actionable; the goal choice drives the starter. Already true, so this is evolution, not a rebuild.
- A short home page, with one experience doing the work of today's separate "stages", "lands in your repo", and "grows with you" sections.
- Foundations are a complete outcome; Patterns is optional. This matches the content: Patterns is a continuation (`entry: false`), its page examples and docs are optional steps.
- Separating production, validation, and approval. This matches Sistema's model, with the correction in section 5.
- Truthfulness: show only what the plays do, and label what's illustrative.
- The world and the timeline as two views of one model. Sistema already has the model (section 5), which makes this much more achievable than the brief expects.

---

## 3. Where the brief conflicts with the repository's own rules

These need the owner's call, because the brief and a recorded rule disagree.

**3.1 The headline breaks the site's voice rules.** "A design system isn't a project. It's a practice." is the contrast-first pattern `VOICE_AND_TONE.md` bans (lines 89 to 97: "It's not just X, it's Y", "Rather than X, Y", ending on what something isn't). The idea is sound; the construction isn't. **(proposed)** Keep the idea, state it positively. Candidates, to show on a comparison page with the hero:
- "Design systems are a practice. Sistema keeps yours going."
- "Start it, fix it, keep it right." (the three goals as the headline)
- "Build your design system, then keep it healthy."
Or the owner overrides the voice rule for this one line, and the override is logged.

**3.2 Status colors in the world.** `DESIGN.md`: yellow and red are brand marks, "never as status. Red never means an error." Blue is used "at full strength or not at all". Status shows as "a colored dot beside a plain label". The brief's "bright primaries as semantic accents for validated / attention states" would break all three. **(proposed)** The world follows the site's existing meanings:
- Structure: the gray ramp, faces shaded by three stops (top, left, right), from `surface`, `surface-hover`, `surface-selected`, `border-strong`.
- Where you are (selected task, focused structure): `primary` blue, as the nav already uses it.
- What just changed: `highlight` / `brand-yellow-subtle`, the same meaning as the prompt box flash.
- Check results: `success`, `warning`, `error` as small marks (a dot or a flag on a structure), never as the color of a whole structure.
- Brand red: not used in the world, or only in a brand moment such as the finished system.

**3.3 Approval per task.** The brief's four-state model (task, artifact, validation, approval for each task) is richer than Sistema's. Showing approval on every task would claim something the product doesn't do. **(proposed)** The timeline shows the real model: plays produce files and evidence; checks run inside plays; approval is a gate between groups of plays. That is still the distinction the brief wants (produced, checked, approved are separate), drawn at the level Sistema actually works.

**3.4 Naming against D50.** D50 made workflow IDs the words people say ("update my design system"). Renaming the nav to Upgrade and Maintain while the prompts say "audit" and "update" splits the words. **(proposed)** Goal names on the site (nav, page titles, URLs `/start`, `/upgrade`, `/maintain`); the request text keeps the verbs that describe the action ("audit my design system" starts Upgrade, "update my design system" starts Maintain). Workflow IDs don't change. No redirects needed (no outside users), but `/audit` and `/update` become the new URLs' content.

---

## 4. The mapping

| Goal | Entry workflow | What it runs today | Optional and conditional | Not built (don't claim) |
|---|---|---|---|---|
| **Start** | `workflow.start` | assess, direction, gate, DESIGN.md, color, type, shape, spacing, token pipeline, gate | voice and tone, Figma setup; then Patterns: core components, gate, page examples, docs site | |
| **Upgrade** | `workflow.audit` | assess, audit, gate (bring it into Sistema, fix findings, or stop) | continues into Start, keeping what's consistent; or Maintain routes: bring in existing colors, add a mode, change a decision | migration plans as a separate artifact; before/after visual diffs |
| **Maintain** | `workflow.update` | orient, then one of 13 routes (add a component, add a mode, audits, review, plan, document, build a page, update Figma) | | scheduled audits, CI or PR checks, drift monitoring, team approval flows, health history |
| **Library** | | Plays, Guides, Reference (opinions, rules, files, sources), Tools | | |

Supporting, outside the main four: How Sistema works, Connect, Privacy.

**Upgrade is the thinnest goal.** Its workflow is two plays and a gate, then a hand-off. That's honest (audit changes nothing), but the Upgrade page and journey must show the hand-off paths clearly, or the goal reads as bigger than what runs. A later phase may want a real `upgrade` workflow; this phase doesn't invent one.

**Maintain's loop is real but manual.** Each route starts with `project.orient`, and `project.review` and `project.plan` close it. The loop the brief draws (observe, evaluate, prioritize, change, validate) maps to orient, audit routes, plan, the change routes, and their checks. It recurs when the person comes back, not on a schedule.

---

## 5. The model: derive it, don't author it

The brief proposes new entities (journey, phase, task, artifact, validation, approval, dependency, world object). Nearly all already exist in `content/` and the catalog (`loadCatalog()`):

| Brief's entity | Source |
|---|---|
| Journey | A workflow (and Patterns as Start's continuation) |
| Phase | `milestone` (direction, foundations, patterns, maintain), with gates as the boundaries |
| Task | A play in the sequence; optional when marked `?` |
| Artifact | `produces` (real file paths: `tokens/src/color.json`, `DESIGN.md`, compiled CSS) |
| Validation | `tools`, `rules` (with level: blocking or advisory), `evidence` |
| Approval | Gates and their prompts |
| Dependency | `requires` (`gate:direction-approved`, `design-md#overview`, other plays' outputs) |
| State | `sistema.json` `steps` (`complete`, `skipped`, evidence) |

**(proposed)** A journey module (`src/lib/journey/`) builds the timeline and the scene from the catalog and an optional `sistema.json`. Step lists are never typed by hand (an existing rule), so this extends it. Consequences:
- The timeline can't overstate the product: a task shows exactly what its play contract says.
- The home page can show a **real run**: Sistema's own `sistema.json` (with its evidence lines and real token files) or Relay's, labeled as such. This answers the brief's open questions 6 and 7.
- Adding a play to a workflow updates the timeline and the world with no design work.

What the model lacks, and the world needs, is spatial data (which structure a play builds and where). That is one small mapping from `produces` and `topic` to the scene's vocabulary, owned by the scene code, not the content.

---

## 6. The world: scope and renderer

**6.1 Renderer (proposed).** The brief says WebGL. Its own preferences (orthographic, isometric, a fixed grid, flat faces, restrained motion, a no-WebGL fallback, brand tokens, dark mode) are all things an **SVG isometric renderer** does natively: an orthographic isometric view is a 2D transform, so each block is three flat polygons. Starting there gives:
- no new dependency; renders on the server, so the fallback and the real thing are the same picture;
- colors as CSS custom properties, so light and dark follow the tokens with no extra work;
- objects are DOM elements, so each structure can be a focusable, labeled link back to its task;
- reduced motion is a CSS concern.
The scene graph stays renderer-neutral, so moving to WebGL (three.js, about 150 KB gzipped) later is a renderer swap, if the prototype shows the scene needs lighting, depth sorting at scale, or camera moves SVG can't do well. Recommend: prototype in SVG, decide on WebGL with evidence.

**6.2 Phase shape (proposed).** The settled half (navigation, hero, goal pages, timeline from the model) doesn't depend on the unsettled half (the world's visual grammar), and the unsettled half is where outside visual input may be needed. Run them as two tracks in V8, so the world's exploration never blocks the rest:
- **Track A, structure:** IA, MCP-first hero, goal pages, the timeline. Ships at the V8 gate.
- **Track B, the world:** concept comparison, prototype, then the visual system specification. Ships at the V8 gate only if the spec is approved in time; otherwise production work moves to V9 and the timeline ships alone, which stands on its own.

**6.3 Prototypes live at `/lab`.** A route outside the nav, `noindex`, left out of the sitemap and search, so prototypes run on the real stack and content (the brief asks for real browser prototypes) without touching production pages. Removed or kept hidden at the gate.

**6.4 Where outside input is likely needed.** The concept comparison (V8.5) will show three grammars in Sistema's tokens. If none reaches the quality bar, the most useful outside input is a single designed key frame of the finished Start world (a still, any tool), which the procedural grammar is then built to reproduce. Better asked for after the comparison than before it.

---

## 7. The hero: MCP first, honestly

MCP first has a cost the brief doesn't mention: the MCP request ("Use the Sistema MCP server to start a design system.") does nothing until the server is connected, and connecting differs per agent. A paste-in prompt works in one step in any agent that can fetch a URL.

**(proposed)** The MCP tab is a two-step starter, both steps visible:
1. **Connect** — a compact agent picker (Claude Code first) showing that agent's one-line command or config, from the same list `/connect` uses.
2. **Ask** — the goal's request, copied as today.
"Paste a prompt instead" stays one click away, with its one-step promise. `prompt_copied` (`promptForCopy` in `src/lib/analytics/browser.ts`) doesn't record which mode was copied today. Add the mode to that event before the default changes, then compare copies by mode, and MCP connections (`mcp_call` visit IDs), before and after. A default that halves copies would be worth knowing.

---

## 8. Home page

Today: hero, "See every stage" (5 steps), "Everything lands in your repo" + "Foundations that grow with you", "Fast and consistent" with section cards, closing brand band. How Sistema works repeats much of it at length.

**(proposed)**
1. Hero: headline (3.1), one line, the goal choice, the MCP-first starter.
2. The journey: timeline + world for the selected goal, built from a real run. Absorbs today's stages, deliverables, and "grows" sections. The finished state is the "system comes to life" moment: the real token check page and a specimen, labeled as a sample screen (D54).
3. Keeping it right: a short close on Maintain (orient, audit, review, plan), linking the routes.
4. The closing brand band, as now.
How Sistema works stays as the long read, trimmed where the home page now says it.

---

## 9. Not in this phase

From the brief's longer list: scheduled audits, CI checks, drift monitoring, team approvals, health dashboards, visual regression. None exists; none is shown as existing. Competitor comparisons: not on the home page. A new `upgrade` workflow: a later phase, if the Upgrade page shows the need.

---

## 10. Questions for the owner

Answered by the owner, 2026-12-11:
1. **Headline** (3.1): a positive restatement; wording chosen on a comparison page (D55).
2. **Names and URLs** (3.4): `/start`, `/upgrade`, `/maintain`, request verbs and workflow IDs unchanged (D56).
3. **Renderer** (6.1): SVG isometric first, WebGL only on evidence (D57).
4. **Two tracks** (6.2): yes; the world moves to V9 if its spec isn't approved by the gate (D58).

Settled without asking, as the brief and the repo agree: approval drawn at gates (3.3) and the world's colors following DESIGN.md's meanings (3.2) are the repository's existing rules; the owner can still reopen either.

---

## Decision log (V8)

Decisions made in this phase, with what was considered. Moved to `docs/v2/decisions.md` when the owner confirms.

| Date | Decision | Why | Alternatives | Open |
|---|---|---|---|---|
| 2026-12-11 | The brief is stored in `docs/v2/v8-brief/` and this review amends it | Sessions need the full text; the review keeps the repo's rules in front | `reference/` (rejected: that folder is for external sources, with its own conventions) | |
| 2026-12-11 | Headline restated positively (D55) | Voice rules ban contrast-first lines | Override the rule for this line | Final wording, from a comparison page in V8.4 |
| 2026-12-11 | Goal names and URLs; verbs unchanged (D56) | Goals are clearest for people; verbs keep D50's requests | Rename workflows to `upgrade` and `maintain` | |
| 2026-12-11 | SVG isometric renderer first (D57) | Fits every constraint in the brief with no dependency | WebGL from the start | Whether the prototype needs WebGL |
| 2026-12-11 | Two tracks (D58) | The settled work shouldn't wait on the exploration | One track; world required at the gate | |
