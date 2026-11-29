# v2 Phase 6 Task File: Figma export

**Phase goal:** A project's full token set reaches Figma as variables, one way, from the repo. The repo stays the source of truth.
**Plan references:** plan 11 (connecting design and development tools) and 15 Phase 6; ROADMAP V6.
**Starting point (end of V5):**
- Six tools (palette, contrast, type scale, specimen, token validator, dark mode), each through GET, POST, and MCP (nine MCP tools).
- Four workflows (start, audit, patterns, session) through paste-in, the MCP server, and Agent Skills.
- The palette tool exports one ramp, or the library, as a JSON `collections` file for a community Figma plugin (`toFigmaCollection` in `src/lib/palette-format.ts`).
- 241 tests, 0 violations.

**Carried from V5:**
- **Open findings:**
  - one dropped connection during parallel specimen calls;
  - agents don't always show the workflow outline;
  - skill runs carry no visit ID.

  The harness plan (`docs/v2/harness-plan.md`) covers the first two. The third is in the backlog.
- **Closeness check** for plays, opinions, and rules; **sourcing the AI interface guide** (backlog). Both before VF.
- **No agent run has exercised the V5.8 capabilities** (anchoring, the phone layout, previews in the running app). The harness plan includes them.

**Out of scope (plan 11):** two-way sync, which Tokens Studio and similar tools already do, and which conflicts with the repo as the source of truth.

## Task V6.0: Figma's import formats

**Status:** done (2026-11-28). D47.

Confirm how Figma imports variables today, before building (plan 11 warns the formats change often). Check, from Figma's own documentation and developer docs:

- whether Figma imports DTCG JSON natively, and which parts (types, aliases, modes);
- the Variables REST API (plans and permissions it needs);
- the plugin API for creating collections, modes, and aliases.

Record what each supports (color, number, dimension, string; aliases between collections; light and dark as modes; descriptions) and decide the route in `docs/v2/decisions.md`. Prefer a route that needs no account token from the person.

Findings (2026-11-28, from Figma's help center and developer docs):

| Route | Needs | Collections and modes | Aliases | Types |
|---|---|---|---|---|
| Native import ([Modes for variables](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables)) | Professional plan or higher; nothing else | Drag files into a new collection (a mode per file) or import into one mode | Within a file by reference; to another collection through the `com.figma.aliasData` extension | Color (sRGB or HSL objects), dimension (px only), duration (s only), font family (one name), number (or boolean by extension), string |
| REST API ([Variables endpoints](https://developers.figma.com/docs/rest-api/variables-endpoints/)) | Enterprise plan, full seat, `file_variables:write` token | Bulk create and update, atomic | Yes | All variable types |
| Plugin API ([figma.variables](https://developers.figma.com/docs/plugins/api/figma-variables/)) | A plugin installed and run | `createVariableCollection`, modes, `setValueForMode` | `createVariableAlias` (simple aliases; alias plus opacity reported unsupported) | All variable types |

Typography, shadow, and other composite tokens have no Figma variable type. Not stated in the docs: whether `$description` is read, how a mode is named on import, and the exact alias key spelling.

Decision: D47, native import.

- [x] Formats confirmed from primary sources; the route decided

## Task V6.1: The export

**Status:** done (2026-11-28). The owner's second import linked every role to its primitive.

- `src/lib/tools/figma.ts` (`toFigma`), `/api/figma` (GET and POST, in `GET /api` and the tool docs), and `tools/export-figma.ts`, run by `npm run tokens`, writing `tokens/figma/` for Sistema itself. Shapes in `docs/v2/tool-apis.md` section 9.
- Collections: Primitives (literal values no mode changes), Roles (aliases and theme-dependent values, a file per theme), and Density or Motion when those modes exist.
- Figma creates a variable only when it is in every file it imports, so each mode file holds the whole collection, not only the overrides.
- Sistema's tokens: 304 variables (184 primitives, 120 roles), 83 aliases. The 4 shadows aren't carried and are listed in the report. Typography is split into 5 variables per role, with line height and letter spacing converted to px.
- No MCP tool yet (tool-apis.md section 9 says why).
- First import by the owner (2026-11-28):
  - Figma named the collections "Collection 1" and "Collection 2", and named each mode after its file ("Primitives.value", "Roles.light", "Roles.dark").
  - The roles came in as plain values, not links. The likely reason: the links name a collection called Primitives, and the collection was called "Collection 1".
  - Changes: a folder per collection with a file per mode (`Roles/Light.tokens.json`), so modes are named Light and Dark, and both spellings of the alias keys.
  - Next import: rename the primitives collection to Primitives before importing the roles.
- Second import (2026-11-28), after the changes:
  - Roles link to primitives once the collection is named Primitives, so Figma matches links by collection name and variable name.
  - Modes were named Light and Dark.
  - Mode order follows the order the files were selected in; the first is the default.
  - Which spelling of the alias keys Figma reads is still unknown, so both stay.
  - Descriptions: not yet checked (the owner is to look in Edit variable).
- Tests: `figma.test.ts` (conversions, collections, aliases, every mode complete, typography, the report, density, Sistema's tokens, and committed files matching) and `route.test.ts`.

From the project's DTCG files, produce what Figma imports:

- primitives and roles as separate collections, with roles aliasing primitives;
- each theme as a mode;
- type, spacing, radius, and shadow where Figma has a matching type;
- descriptions carried over.

One module shared by the API, an MCP tool if warranted, the token pipeline, and tests, following the tool pattern (AGENTS.md "Tool APIs"). Report what couldn't be carried over, and why, instead of dropping it silently.

- [x] Sistema's own tokens import into Figma with roles aliasing primitives and both themes as modes; tests cover the conversion

## Task V6.2: In the method

**Status:** done (2026-11-28)

- **Source intake:** Figma added to `content/sources.yaml` (tier 2, a new kind, `tool`), with reference notes in `reference/design-systems/figma/` on the variables import and the MCP server, fetched with Firecrawl.
- **Guide:** `guide.tokens.architecture#tokens-in-figma`: one way from the repo, the collections, what changes on the way in, the import steps (renaming Primitives), and Figma's MCP server as guidance (reading designs onto roles; writing variables only from `tokens/src/`). Two-way sync is named as the choice for teams where design owns the values.
- **Play:** `tokens.pipeline` step 9 writes `tokens/figma/` when `project.design_tool` is `figma`, a new `sistema.json` field that `project.assess` asks about. The contract adds the `figma` tool.
- **Palette tool:** the Figma format is now the Primitives file from the same module; the plugin format is gone.
- **Page:** `/tools/figma` on the D46 pattern, with Sistema's tokens as the example, plus entries in the tools index, the footer, the home page, and the tool reference.
- **Content checker:** `TOOL_WORDS` is now typed by tool name, so a new tool can't crash it.

- The token pipeline play writes the Figma file alongside the CSS when the project uses Figma.
- The palette tool's export uses the same module.
- A guide section on working with Figma: the export, and using Figma's MCP server alongside Sistema, as guidance only (plan 11, item 3).
- A tool page on the D46 pattern, if the export is a tool.

- [x] Play, guide, and page updated; the content check passes

## Task V6.3: Housekeeping and gate check

**Status:** done (2026-11-28). Retro (`docs/v2/retro-phase-6.md`), AGENTS.md (the Figma export section), the session log archived in `logs/v2-phase-6.md`, `docs/v2/REVIEW_GUIDE.md` started, and `tasks/v2/phase-vf.md`.

Retro, AGENTS.md updates, the session log archive, and `docs/v2/REVIEW_GUIDE.md` started for VF.

- [x] Gate: the owner imports a Sistema project's tokens into Figma and approves (import done 2026-11-28: every role linked, Light and Dark as modes; approved 2026-11-29)
