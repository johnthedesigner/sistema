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

**Status:** not started

Confirm how Figma imports variables today, before building (plan 11 warns the formats change often). Check, from Figma's own documentation and developer docs:

- whether Figma imports DTCG JSON natively, and which parts (types, aliases, modes);
- the Variables REST API (plans and permissions it needs);
- the plugin API for creating collections, modes, and aliases.

Record what each supports (color, number, dimension, string; aliases between collections; light and dark as modes; descriptions) and decide the route in `docs/v2/decisions.md`. Prefer a route that needs no account token from the person.

- [ ] Formats confirmed from primary sources; the route decided

## Task V6.1: The export

**Status:** not started

From the project's DTCG files, produce what Figma imports:

- primitives and roles as separate collections, with roles aliasing primitives;
- each theme as a mode;
- type, spacing, radius, and shadow where Figma has a matching type;
- descriptions carried over.

One module shared by the API, an MCP tool if warranted, the token pipeline, and tests, following the tool pattern (AGENTS.md "Tool APIs"). Report what couldn't be carried over, and why, instead of dropping it silently.

- [ ] Sistema's own tokens import into Figma with roles aliasing primitives and both themes as modes; tests cover the conversion

## Task V6.2: In the method

**Status:** not started

- The token pipeline play writes the Figma file alongside the CSS when the project uses Figma.
- The palette tool's export uses the same module.
- A guide section on working with Figma: the export, and using Figma's MCP server alongside Sistema, as guidance only (plan 11, item 3).
- A tool page on the D46 pattern, if the export is a tool.

- [ ] Play, guide, and page updated; the content check passes

## Task V6.3: Housekeeping and gate check

**Status:** not started

Retro, AGENTS.md updates, the session log archive, and `docs/v2/REVIEW_GUIDE.md` started for VF.

- [ ] Gate: the owner imports a Sistema project's tokens into Figma and approves
