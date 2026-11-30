# v2 Phase 7 Task File: Figma setup through Figma's MCP server

**Phase goal:** When Figma's MCP server is connected, the agent sets up a project's variables in the person's Figma file directly, and adds specimen pages built on those variables. Without the server, the import files from V6 stay the path. The repo stays the source of truth.
**Plan references:** plan 11 (connecting design and development tools) and 15 Phase 7; ROADMAP V7; D47 (the Figma export); backlog "After launch".
**Branch:** `v7`, from `main` after the v2 merge. It merges to `main` at the gate (`docs/META-PLAN.md`).

**Starting point (end of VF):**
- v2 live at sistema.johnthedesigner.com.
- Seven tools, each through GET and POST. Six are also MCP tools; the Figma export isn't (`docs/v2/tool-apis.md` section 9).
- `toFigma` (`src/lib/tools/figma.ts`) decides collections, modes, names, links between collections, unit conversions, and what Figma can't carry. `tokens.pipeline` step 9 writes its files when `project.design_tool` is `figma`.
- Notes on Figma's MCP server cover only its overview page (`reference/design-systems/figma/guidance/agents/`). It can write variables, frames, components, and auto layout with the remote server. It needs a Full seat outside drafts. It's free in beta and will be usage-priced.
- 262 tests, 0 violations, CI passing.

**Carried from VF:**
- **Still unknown about Figma's import:** whether it reads `$description`, and which alias key spelling it uses. V7.2 can answer both by reading the variables back.
- **After-launch findings** (backlog): skill runs carry no visit ID; one dropped connection during parallel specimen calls; the workflow outline isn't always shown. None is in this phase.

**Out of scope:**
- Two-way sync, or reading Figma back into the repo (plan 11).
- The plan's other contingent items (setup command, Claude Code plugin, local package, CI for users). They start only on real demand.

**Testing:** the owner runs the Figma steps in their own Figma account. There are no paid agent runs (D38).

## Task V7.0: Search finds every tool

**Status:** done (2026-11-29).

Site search listed four of the seven tools under old names. It also matched only whole phrases, so "palette generator" found nothing.

- The tool list moved to `src/lib/tools/pages.ts`. The tools page and search both read it.
- A query whose whole phrase matches nothing now matches word by word. Every word must start a word in the entry, and words in the title rank higher. Whole-phrase matches still rank first.
- `src/lib/search.test.ts`: every tool is searchable; the multi-word names find their tools; word matching and ranking.

- [x] Every tool in search under its page's title, with tests

## Task V7.1: Figma's MCP tools

**Status:** done (2026-11-29). D48.

Bring Figma's MCP server documentation through source intake (AGENTS.md "Bringing in a new source"). Cover its tool reference, writing to the canvas, and the setup page for Claude Code. Record, from Figma's pages:

- the tools for variables: create and update collections, modes, and variables; links to other variables; scopes; descriptions; code syntax;
- the tools for the canvas: frames, text, auto layout, and binding a node's fill, size, or text style to a variable;
- whether a call can update a variable by name, so running it again changes values instead of adding copies;
- the plan, seat, and rate limits, and what writing costs after the beta;
- how a person connects it in Claude Code, Codex, and Cursor.

Write the reference notes, update the `figma` entry in `sources.yaml`, and record the route in `docs/v2/decisions.md`. Decide between a new play and a branch of `tokens.pipeline` step 9, and say what `sistema.json` must record (for example the Figma file link).

- [x] Reference notes and `sources.yaml` updated from Figma's own pages (`reference/design-systems/figma/guidance/agents/mcp-tools` and `plugin-api-variables`)
- [x] Route decided with the owner and recorded: its own play, with setup code Sistema generates from `toFigma` (D48)

## Task V7.2: A trial in the owner's Figma

**Status:** done (2026-11-29). Results in `docs/v2/tool-apis.md` section 9, "Direct setup through Figma's MCP server".

Before writing the play, try the calls in a draft file in the owner's account, through Claude Code with Figma's remote MCP server. The owner connects it, since signing in to Figma happens in their session.

1. Create a Primitives collection with two colors, and a Roles collection with Light and Dark modes whose roles link to them.
2. Run the same calls again, and check that nothing is duplicated.
3. Set a description, a scope, and a code syntax on one variable, if V7.1 found them supported.
4. Draw one frame whose fill is bound to a role, and switch it between modes.
5. Read the variables back. Record whether descriptions survive, and how links look.

Record what worked, what didn't, and anything the docs don't say, as V6 did for the import (`docs/v2/tool-apis.md` section 9).

**Results** (draft file, two primitives and two roles, through `use_figma`):

1. **Collections and links:** worked. Primitives (Value) and Roles (Light, Dark) were created by name; the roles link to the primitives with `createVariableAlias` in each mode.
2. **Rerun:** worked. The same script matched by name and kept the same IDs and counts. Marks (`setSharedPluginData('sistema', ...)`) persist on variables and collections. `use_figma` forbids `setPluginData`, but not the shared version.
3. **Description, scopes, WEB code syntax:** all set and read back unchanged. Scopes default to `ALL_SCOPES`, so the play sets them on every variable.
4. **Frame bound to a role:** worked. With `setExplicitVariableModeForCollection` on each copy, Light and Dark render correctly.
5. **Read back:** `use_figma` returns everything. `get_variable_defs` returns only resolved hex values, labeled by WEB code syntax when a variable has one. Values come back as 32-bit floats.

For V7.3: find collections by mark before name (a renamed collection would otherwise be duplicated); read back in batches (48 KB per call); generate only published Plugin API calls.

- [x] Each step tried, with results recorded
- [x] The unknowns from V6 answered, or still open with the reason: both are still open (whether the import reads `$description`, and which alias key it reads). The trial wrote through the Plugin API, not the import, and direct setup doesn't depend on either.

## Task V7.3: The setup play

**Status:** done (2026-11-29). D49. Details in `docs/v2/tool-apis.md` section 9, "Setup code".

- **Play** `tokens.figma-setup`: after `tokens.pipeline` in Start (optional), and in Session's `update-figma`, `add-mode`, and `bring-in-existing-colors` routes. It skips itself unless `project.design_tool` is `figma`. Direct setup when Figma's MCP server is connected, the import files otherwise. `tokens.pipeline` step 9 now only writes the files.
- **Code:** `/api/figma` `output: "setup"` (`src/lib/tools/figma-setup.ts`): plan, write steps, check, effect styles, removal. Tested against a fake `figma` object, and run in the V7.2 draft file on a small token set (removal not yet in real Figma).
- **Owner's change to the outline:** hiding primitives from Figma's pickers is an option the person chooses (`primitives`), not automatic.
- `sistema.json` gains `project.figma_file`. `project.assess` now declares `project:design-tool` in its contract.

Write the play, or the step, that V7.1 decided. Outline it first. It must:

- ask for the Figma file link, and check that Figma's MCP server is connected; without it, fall back to the import files;
- take collections, names, values, and links from `toFigma`, so file import and direct setup can't drift apart;
- create or update by name, never add copies; never delete a variable Sistema didn't create without asking;
- set descriptions, scopes, and code syntax where V7.2 showed they work;
- list what wasn't carried (shadows and other composite tokens) and offer to create them as Figma styles;
- read the variables back and check them against `toFigma` before reporting;
- record the file link and the result as V7.1 decided.

Update the tokens guide's "Tokens in Figma", the Figma export page, and the tool docs that name the import. Written steps follow `docs/v2/content-principles.md` section 10.

- [x] The play and its contract, passing the content check
- [x] The guide, the tool page, and the tool docs say when direct setup is used and when the import files are

## Task V7.4: Specimen pages in Figma

**Status:** done (2026-11-29). Layout approved by the owner; the play draws the pages (`tokens.figma-setup` step 10). Generated by `src/lib/tools/figma-specimen.ts`, returned as `specimen` with the setup. Findings in `docs/v2/tool-apis.md` section 9, "Specimen pages". The full setup of Sistema's tokens ran in the draft file first, which led to two scope fixes (D49 amended) and the check's handling of Figma's HTML-escaped descriptions. The owner's review split the logo stops into three ramps, which tested a rename end to end.

Add pages to the Figma file that use the variables, so a designer sees the system and every value updates with it:

- **Color:** each palette ramp, and each role in Light and Dark side by side, labeled with its name and the contrast against its pair.
- **Type:** each type role set in its own family, size, weight, and line height.
- **Spacing, radius, and elevation:** sized samples. Elevation uses the effect styles from V7.3 when they exist.
- **Components:** later, once a project has components. Not in this phase.

Every fill, size, and text value is bound to a variable, not typed in. Show the owner the layout on Sistema's own tokens before writing it into the play.

- [x] The owner approves the layout
- [x] The play builds the pages, with every value bound to a variable

## Task V7.5: Run on a real project

**Status:** done (2026-11-29). Run on 2026-11-29 in Claude Code with Sistema's (`sistema-v7`) and Figma's MCP servers, into a new file (https://www.figma.com/design/dhau1CmDAwpfTnPc7iv3RZ/Untitled), through the session workflow's update-figma route. (1) Setup: plan 336 to create, no conflicts; Primitives 203 and Roles 133 created (written in two steps of 201 and 135); check 336 with every list empty; 8 shadow effect styles; three specimen pages with nothing unbound, no missing fonts, no errors. (2) Second run with `color.surface-hover` Light moved from neutral 100 to 150 (working copy only): the regenerated code differed in that one variable; plan 0 to create; steps created nothing (201 + 135 updated); the variable count stayed 336; the Color page's swatch followed without a redraw while Dark stayed put. Reverted and run again; check 336, every list empty. (3) Mode switch: the Spacing and shape page set to Dark resolved surface #fbfbfc to #0e1014 and primary #1163d8 to #4087f8; the Elevation columns keep their own modes, as drawn; override cleared. (4) Fallback: a fresh Claude Code session in VS Code with only Sistema's MCP server ran the route with Figma's server disabled; it compiled with no changes and gave the import steps for tokens/figma/, using Import mode per mode because the collections already existed. The owner didn't import again: importing was tested in V6, so the two V6 unknowns (whether the import reads descriptions, which alias key it reads) stay open and don't block direct setup. That session's uncommitted edits were discarded. Found and fixed: the MCP channel named a `figma` server tool that doesn't exist (`73694bb`, HTTP_ONLY_TOOLS); Vercel's ignore step failed when the last deployed commit was outside its shallow clone (`69f2574`). Noted for the retro: the setup code reaches `use_figma` unchanged, so about 170 KB of code passes through the agent's context per full run. `v7` merged to `main` at `b47f5e1` before the gate (owner's request); production smoke-tested.

The owner runs the whole setup on Sistema's own tokens into a new Figma file, through Claude Code with Sistema's and Figma's MCP servers connected. Check:

- every variable matches `toFigma`, with roles linked and Light and Dark as modes;
- a second run after changing one token changes that value and adds nothing;
- the specimen pages switch with the modes;
- without Figma's server, the play falls back to the import files.

Fix what the run finds in the play or the guide, not in one channel.

- [x] Each check passes, with the run recorded

## Task V7.6: Housekeeping and gate check

**Status:** done (2026-11-29). Retro (`docs/v2/retro-phase-7.md`), AGENTS.md patterns (direct setup, `HTTP_ONLY_TOOLS`, the Vercel ignore script, no CI on branch pushes), and the session log archived (`logs/v2-phase-7.md`, with VF's entries in `logs/v2-phase-vf.md`). No next phase is planned yet. Gate approved by the owner (2026-11-29); `v7` merged to `main` with `continue` set to the production address. CI passed on `72a0ac6`; production smoke test 22 of 22 (`/llms.txt`, each workflow's raw and full text, every tool's GET example, `/mcp` tools/list, the three skill downloads, and the MCP text of `tokens.figma-setup` sending the export to its API).

Retro (`docs/v2/retro-phase-7.md`), AGENTS.md patterns, the session log archived to `logs/v2-phase-7.md`, and the next phase's task file if one is planned. Then merge `v7` to `main` and smoke-test production. In the same commit, set `sistema.json` `continue` to the production address (`https://sistema.johnthedesigner.com/raw/workflows/session`); until then it stays at the v2 preview address (owner).

- [x] Gate: the owner approves the V7.5 run, and production passes the smoke test after the merge
