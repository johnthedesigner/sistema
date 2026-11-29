# Tool APIs: Outline

**Task:** V2.0. **Date:** 2026-11-17. **Status:** approved by the owner 2026-11-17. Decision A: default to WCAG 2.2 AA (D11). Decision B: advisory notes for small sizes (D12). Analytics adds an optional ID parameter (section 1), detailed in task V2.7.

This sets the public shape of every tool API before V2 builds them. In V4, the MCP server exposes the same tools (`palette`, `contrast`, `type_scale`), so these shapes are expensive to change later. Items marked ⚑ need your decision; everything else is a recommendation you can just accept.

---

## 1. Conventions for every tool

- **GET first, POST for batches.** Every tool answers a plain GET with query parameters, because some agents can only fetch URLs. POST takes the same inputs as JSON, for large batches. Both return the same response shape.
- **Colors** may be hex (`#1F5FD1` or `#15D`), `rgb(31 95 209)` or `rgb(31, 95, 209)`, or `oklch(0.52 0.18 260)`. Responses echo each color as hex and as OKLCH. Out-of-gamut OKLCH is mapped into sRGB, and the response says so.
- **Errors** return status 400 with `{ "error": "...", "example": "<a working GET URL>" }`. The example lets an agent fix its call without reading documentation.
- **JSON only.** Agents read JSON well, so there's no plain-text format.
- **Open to any origin** (CORS `*`), so browser-based agents and the tool pages can call them.
- **No authentication and no state.** The same input always gives the same output.
- **An optional anonymous ID, `c`.** Every tool accepts `c=<uuid>` (or the same field in a POST body) and ignores it when calculating. It only attributes the call to an anonymous user for usage analytics (decision D13). Prompts and `sistema.json` carry it, so agents pass it without being asked. The details are in the analytics outline (task V2.7).
- **An index** at `GET /api` lists each tool, its GET and POST forms, limits, and a link to its documentation page.

## 2. Contrast

**GET, one pair:**
```
/api/contrast?fg=%23FFFFFF&bg=%231F5FD1&standard=wcag-2.2&level=AA
```

**GET, several pairs:** repeat `fg` and `bg` in order, up to 50 pairs. They're paired by position, so there's no separator to escape. Commas in `rgb()` and slashes in `oklch()` stay safe.
```
/api/contrast?fg=%23FFF&bg=%231F5FD1&fg=%2316191D&bg=%23FFF&label=on-primary&label=body
```

**POST:** `{ "standard": "wcag-2.2", "level": "AA", "pairs": [{ "foreground", "background", "label" }] }`, up to 200 pairs.

**Response:**
```json
{
  "standard": "wcag-2.2", "level": "AA",
  "results": [{
    "label": "on-primary",
    "foreground": { "hex": "#FFFFFF", "oklch": "oklch(1 0 0)" },
    "background": { "hex": "#1F5FD1", "oklch": "oklch(0.52 0.19 261)" },
    "ratio": 5.81,
    "checks": {
      "text":       { "rule": "color.contrast.text",       "required": 4.5, "pass": true },
      "large_text": { "rule": "color.contrast.large-text", "required": 3,   "pass": true },
      "ui":         { "rule": "color.contrast.ui",         "required": 3,   "pass": true }
    }
  }]
}
```

**What changes from today:** the response no longer hardcodes WCAG 2.x thresholds (`aa_text`, `aaa_text` and so on). The required values come from the rules registry for the standard and level asked for, so the API follows the project's choice like everything else in Sistema. Each check names its rule. Single-pair requests also return `results`, so there's one response shape.

⚑ **Decision A: the default when no standard is given.** Sistema doesn't set universal thresholds, but a bare call needs some answer.
- **Recommended:** default to `wcag-2.2` AA, and say so in the response (`"standard": "wcag-2.2", "level": "AA", "defaulted": true`). Plays always pass the project's standard from `sistema.json`.
- **Alternative:** return only the ratio, with no checks, unless a standard is given.

## 3. Palette

**GET:** each query parameter is a named seed, up to 12.
```
/api/palette?primary=%231F5FD1&neutral=oklch(0.55%200.01%20260)
```

**POST:** `{ "colors": { "primary": "#1F5FD1", "neutral": "oklch(0.55 0.01 260)" } }`, unchanged except for the new color formats.

**Response:** unchanged, plus `oklch` on each stop. (Stop values below are illustrative.)
```json
{ "palettes": { "primary": { "seed": "#1F5FD1", "stops": {
  "50":  { "hex": "#F4F7FE", "oklch": "oklch(0.97 0.01 260)", "contrast_white": 1.06, "contrast_black": 19.8 },
  "...": {},
  "950": { "hex": "...", "oklch": "...", "contrast_white": 18.0, "contrast_black": 1.17 }
} } } }
```

Stops stay 50 to 950 (19 stops), placed by contrast against white, as now. Seed names use letters, digits, hyphens, and underscores, up to 40 characters. A seed called `standard`, `level`, or `format` is rejected with a message, so those names stay free for future options. (`c`, the anonymous ID, is reserved too.)

## 4. Type scale (new)

**GET:**
```
/api/type-scale?base=16&ratio=major-third&down=2&up=6&names=tailwind
```

**Inputs:**

| Parameter | Meaning | Default |
|---|---|---|
| `base` | Body size in px | 16 |
| `ratio` | A number (`1.25`) or a name (`minor-third`, `major-third`, `perfect-fourth`, and so on) | `major-third` (1.25) |
| `down`, `up` | Steps below and above the base | 2 and 6 |
| `names` | How steps are named: `tailwind` (`xs` … `9xl`, on Tailwind's ladder), `numeric` (`1` … `n`, smallest first), or `steps` (`-2` … `6`) | `numeric` |
| `roles` | Optional. Role names placed on steps, for example `roles=caption:-2,label:-1,body:0,heading-sm:2,heading-lg:4,display:6` | none |
| `round` | Round sizes to whole px (`true`) or keep exact values | `true` |

**Response:**
```json
{
  "base": 16, "ratio": 1.25, "names": "numeric",
  "steps": [
    { "step": -2, "name": "1", "roles": ["caption"], "px": 10, "rem": 0.625, "line_height": 1.4,
      "notes": ["10px is below the size most interface text uses; check legibility for this typeface."] },
    { "step": 0, "name": "3", "roles": ["body"], "px": 16, "rem": 1, "line_height": 1.5 },
    { "step": 6, "name": "9", "roles": ["display"], "px": 61, "rem": 3.8125, "line_height": 1.1 }
  ],
  "checks": [{ "rule": "typography.line-height.by-role", "pass": true }]
}
```

**How it relates to the rules and guides:**
- **Line height is suggested per size.** It falls as size grows, following the typography guide's "Per-size calibration", and is always unitless. Body text (the step with the `body` role, or the base step) uses the body range at any size. *(Added in V2.4. More than one role can sit on a step, so the field is `roles`, a list.)* It's a starting suggestion. The play still sets the final value per role, for its typeface and measure.
- **Checks only test what a calculation can prove:** every step has a unitless line height, and, when a `standard` is given, body text meets that standard's line-height requirement (rule `typography.line-height.body`). Weight and tracking aren't the tool's job, so `typography.roles.distinct` stays with the play.
- **Guide ranges become notes, not failures,** for example a very small size or a display line height above the guide's range. This follows the opinion that guide numbers are guidance.
- **Naming isn't assumed.** The tool names steps in the convention asked for and places roles only where the caller names them. This matches the typography guide's "Naming type".

⚑ **Decision B: what the default page and API show for the smallest steps.** Today's page shows a 9px caption at a 1.333 ratio.
- **Recommended:** default to `ratio=major-third` with `down=2`, which gives 10px and 13px below a 16px base, and attach a note to any size under 12px. Nothing is blocked, because the registry has no minimum text size.
- **Alternative:** add a registry rule for a minimum interface text size, and have the tool check it. That would be a new Sistema default, so it belongs in the opinions first.

## 5. The index

`GET /api` returns:
```json
{ "tools": [
  { "name": "contrast", "get": "/api/contrast?fg=...&bg=...&standard=...&level=...", "post": "/api/contrast", "limits": { "get_pairs": 50, "post_pairs": 200 }, "docs": "/reference/tools#contrast" },
  { "name": "palette", "...": "..." },
  { "name": "type_scale", "...": "..." }
] }
```
In the published response, these URLs are absolute. `llms.txt` and `/raw/agents` link to the index.

## 6. What happens to callers

- **Plays** that call the tools get the new GET forms in their tool blocks (generated from one place, `TOOL_DOCS`), with the project's standard passed through.
- **The tool pages** (`/tools/contrast`, `/tools/palette`, `/tools/type-scale`) call the same code. The type scale page's defaults come from the API's defaults, so the page and the API can't disagree again.
- **No compatibility layer** is needed for the old contrast response shape (`aa_text` and so on), because there are no outside users.

## 7. Questions for the owner

1. Approve the conventions (section 1) and the shapes as outlined?
2. ⚑ Decision A: should contrast default to WCAG 2.2 AA (stated in the response) when no standard is given, or return only the ratio?
3. ⚑ Decision B: should small type sizes get advisory notes (recommended), or should there be a new minimum-size rule?

## 8. Token validator and dark mode mapping (V5.2, D40)

Built in V5.2, following the conventions above (GET and POST, `badRequest` with a working example, `trackToolCall`, listed in `GET /api`, and an MCP tool each).

- **`/api/validate`** — `POST { files: { "<file name>": <DTCG JSON or its text> }, standard? }`, or `GET ?files=<JSON>`. Up to 20 files, 512 KB. A file named `<name>.<mode>.json` holds that mode's overrides; the mode's kind (theme, density, motion) comes from its name. Returns `{ standard, level, files, themes, tokens, summary: { blocking_failures, advisory_failures, passed }, checks: [{ rule, severity, pass, message, items? }] }`. Checks: `tokens.source.dtcg` (format, types, aliases, cycles), `color.roles.required` (the rule's `measure.values`), contrast for every pair `rolePairs` derives, in every theme (pairs that depend on use, such as destructive menu items, fail as advisory), `tokens.modes.overrides-only`, `tokens.modes.one-kind`, `color.dark.surface-steps`, `color.states.visible`, `typography.line-height.by-role`, `typography.line-height.body` (where the standard sets it), `spacing.scale.base-unit`, and `tokens.naming.role`.
- **`/api/dark-mode`** — `POST { files: { "color.json", "palette.json" } }` or `{ roles: { "<role>": "<ramp>.<stop>" }, colors?: { "<ramp>": "<seed>" }, palette? }`, or the same as JSON strings in GET. Up to 120 roles. Surfaces take `DARK_SURFACE_STEPS`, brand surfaces keep their stop, values off a ramp are kept as they are, and everything else mirrors (n to 1000 − n). Returns `{ roles: { <role>: { light, dark, how, hex? } }, tokens: <color.dark.json>, pairs: [{ foreground, background, purpose, when?, light?, dark?, suggestion? }], notes }`. A failing dark pair gets the nearest stop on the foreground's ramp that passes.
- **Pages:** `/tools/validate` and `/tools/dark-mode`, with Sistema's own tokens as the example.
- **Plays:** `color.scheme` (dark mapping, then the validator), `tokens.add-mode` (both), `tokens.pipeline` and `project.review` (the validator).

## 9. Figma export (V6.1, D47)

Built in V6.1 on the same conventions (GET and POST, `badRequest` with a working example, `trackToolCall`, listed in `GET /api`). No MCP tool yet: the plays that use it run in a coding agent, which can POST, and each MCP tool costs every turn. Revisit if an MCP-only client needs it.

- **`/api/figma`**: `POST { files: { "<file name>": <DTCG JSON or its text> }, rem?, base_mode? }`, or `GET ?files=<JSON>&rem=&base_mode=`. Up to 20 files and 512 KB. Files are read as the validator reads them (`readTokenFiles`).
- **Returns** `{ collections: [{ name, modes: [{ name, file }], variables }], files: { "<Collection>/<Mode>.tokens.json": <DTCG JSON> }, not_carried: [{ token, type, note }], converted: [{ token, type, note }], errors, summary: { variables, aliases, not_carried, converted } }`.
- **Collections:**
  - **Primitives** (one mode, "Value"): literal values that no mode changes.
  - **Roles** (the base theme, then each theme mode): tokens that alias another token or change with the theme.
  - **Density, Motion**: tokens those kinds of mode change.

  A token that changes with two kinds of mode is reported, not split.
- **File names:** Figma names a new collection "Collection 1" and each mode after its file name without `.tokens.json` (owner's import, 2026-11-28). So each collection gets a folder and each mode a file named for it. So the import steps have the person create each collection with its name first; Primitives must be named exactly that before the roles are imported, because roles link to it by name (confirmed by the owner's second import). Modes come in the order the files are selected, and the first is the default, so select the base theme's file first.
- **Every mode file holds the whole collection.** Figma creates a variable only when it is in every imported file with the same type, so overrides-only mode files aren't enough.
- **Aliases:** inside a collection they stay DTCG aliases. Across collections, the resolved value plus `$extensions["com.figma.aliasData"]` with `targetVariableName` (slash-separated) and `targetVariableSetName`. The keys are in `ALIAS_KEYS`. Figma's help article spells them two ways, so both spellings are written (`targetVariableName` and `variableName`, `targetVariableSetName` and `variableSetName`) until an import shows which one Figma reads.
- **Values:**
  - colors become `{ colorSpace: "srgb", components, alpha, hex }`, mapped into sRGB if needed;
  - dimensions become `{ value, unit: "px" }`, with rem and em at `rem` px (default 16);
  - durations become `{ value, unit: "s" }`;
  - font families become the first name in the stack;
  - font weights become numbers;
  - typography splits into `font-family`, `font-size`, `font-weight`, `line-height` (multipliers to px at the role's size), and `letter-spacing` (em to px).
- **Not carried, with the reason:** shadow, gradient, border, transition, cubicBezier, strokeStyle, units other than px, rem, and em, and anything unresolvable.
- **The palette tool** exports one ramp or the library as the Primitives file through the same module (`toFigmaPalette` in `src/lib/palette-format.ts`), replacing the earlier file for a community plugin.
- **Page:** `/tools/figma`, starting from Sistema's own token files. **Plays:** `tokens.pipeline` step 9 writes the files when `project.design_tool` is `figma` (asked in `project.assess`); `tokens.figma-setup` puts them into Figma, directly or by import.
- **Sistema's own files:** `tools/export-figma.ts` (run by `npm run tokens`) writes `tokens/figma/`, with `report.json`. A test checks the committed files against the module.

### Setup code (`output: "setup"`, V7.3, D48, D49)

`toFigmaSetup` (`src/lib/tools/figma-setup.ts`) turns the same `toFigma` result into Plugin API code for `use_figma`, served by `/api/figma` with `output: "setup"`.

- **Options:** `primitives: "scoped" | "hidden"` (default `scoped`), `adopt: true | false` (default `false`). `rem` and `base_mode` as for the files.
- **Returns** `{ collections, plan, steps, check, styles?, remove, not_carried, converted, errors, summary: { variables, aliases, steps, styles, not_carried } }`. Each of `plan`, `check`, `styles`, `remove`, and every entry in `steps` is `{ name, does, code }`. The files themselves aren't returned.
- **Every step is a data block (`const D = {...}`) plus one fixed runtime** (`RUNTIME`), so any step can run on its own and again. Steps stay under `STEP_BUDGET` (40,000 characters; `use_figma` takes 50,000). Sistema's own 336 variables make two write steps; the plan is about 26 KB and the check about 20 KB.
- **Matching:** collections by the `sistema` `collection` mark, then by name; variables by the `token` mark, then by name within the collection. A renamed collection or variable is found by its mark and named back, and the step reports it. Only marked variables are changed. A same-named variable or collection without the mark is a conflict, left alone and reported, unless `adopt` is true, which marks and takes it over. Figma can't change a variable's type, so a type mismatch is always a conflict.
- **Links** are set by looking the target up by name in the file. The steps are ordered so a target is written first, and a step can link to an earlier step's variables.
- **Scopes:** roles by name (`scopesByName`): text roles to text and shape fills, borders to strokes, backgrounds (surface, container, hover, selected, highlight, and the like) to frame and shape fills, and other colors (primary, status, brand) to all fills and strokes, since they serve text, icons, fills, and edges. Color primitives get every fill, stroke, and effect picker, so a ramp looks the same in each; other primitives take the scopes of the roles that use their group (all of `size.*`), or their name's. `hidden` gives primitives none. Three fills collapse to `ALL_FILLS`, which Figma can't combine with single fills. (V7.4 changed this from per-variable use, which left gaps in a ramp, and from fill-only status colors, which kept `color/error` out of the text picker.)
- **Code syntax:** WEB `var(--<dotted name with hyphens>)`, the name `tokens.pipeline` compiles. None for `palette.*`, which isn't compiled, or for split typography parts. A test checks every one against Sistema's `generated.css`.
- **Check:** a FNV-1a hash per variable of type, values by mode (numbers through `Math.fround` and rounded to thousandths, links as `@Collection/name`), sorted scopes, WEB code syntax, and description. The check returns `{ checked, missing, different, unmarked }`, so its return stays small at any size.
- **Plan** returns the collections' state (`missing`, `sistema`, `other`, with missing and extra modes), counts to create and update, renames, conflicts, and `stale` (marked variables whose tokens are gone). **Remove** deletes exactly the stale ones.
- **Styles:** each shadow token becomes an effect style named for it. Styles have no modes, so if any shadow differs between themes, every shadow gets one style per theme, grouped by the theme's name (`Light/shadow/raised`, `Dark/shadow/raised`).
- **Tests** (`figma-setup.test.ts`) run the code against a fake `figma` object with only published calls and 32-bit numbers: first run, rerun, a changed value, conflicts and adopt, a renamed collection, removal, styles, and Sistema's own tokens end to end.
- **Run in real Figma** (V7.3, the V7.2 draft file, a small token set): the plan reported the V7.2 trial collections as conflicts (they carried an older mark), the write step with `adopt` took them over and created the rest with no errors, the check returned every list empty, and the styles step made the effect style. The remove step has run only against the fake. V7.5 runs all of it at full size.
- **Cost:** every step carries the runtime (about 7 KB), and the agent sends each step's code as its tool call, so a full setup of Sistema's tokens is about 130 KB of code passed through the agent.

### Specimen pages (V7.4)

`toFigmaSpecimen` (`src/lib/tools/figma-specimen.ts`) returns one step per page, in the setup response as `specimen`: Tokens / Color (each ramp, then each color role in every theme mode with the contrast against its pair from `rolePairs`), Tokens / Type (each type role set from its variables), and Tokens / Spacing and shape (bars as long as each space and layout value, radii, and elevation with the effect styles in every theme). Pages are found by Sistema's mark, and a rerun removes only the frames Sistema drew there. The pages' own padding, gaps, and labels are bound too: labels use the type roles, gaps the space steps.

What the first run on Sistema's own tokens (V7.4, the draft file) showed:
- **Every text property binds:** `setBoundVariable` on a text node accepted `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, and `letterSpacing`, contrary to Figma's agent skill, which says size, weight, and line height can't be bound. The font must be loaded first, at the style the weight names.
- **Fonts:** Inter, Plus Jakarta Sans, and JetBrains Mono were all available (Google fonts). A missing family falls back to Inter and is reported.
- **Descriptions come back HTML-escaped:** an apostrophe set in a description reads back as `&#39;`. The check decodes entities before comparing. Figma's Variables panel shows the plain apostrophe (owner), so only the Plugin API returns the entity; descriptions need no change.
- **A renamed token, live:** after palette.logo became three ramps (palette.logo-blue and so on), the first write step created exactly the 6 new names and updated the other 197, the footer roles were relinked, and the remove step deleted exactly the 6 old palette/logo variables (owner's draft file). Pages redraw in place: each is found by its mark and only Sistema's frame is replaced.
- **Full size:** both write steps (336 variables) ran without errors; the check returned only the 8 descriptions with apostrophes as different, before the decoding fix. The Color page is 1,258 nodes in one call.

### Direct setup through Figma's MCP server (V7.2 trial, D48)

Tried 2026-11-29 in a draft file in the owner's account, through Claude Code with Figma's remote server, using `use_figma` (Plugin API code run in the file). The file started empty. The trial used two primitives (`palette/neutral/50`, `palette/neutral/900`) and two roles (`color/surface`, `color/on-surface`). To stay within two primitives, `surface`'s Dark value linked to 900 instead of 950.

**What worked, each confirmed by reading it back in a later call:**
- **Collections and modes by name:** `createVariableCollection('Primitives')` and `'Roles'`; the first mode renamed (Value, Light), `addMode('Dark')`. The first mode is the default.
- **Links across collections** with `createVariableAlias(variable)`: read back as `{ type: 'VARIABLE_ALIAS', id }` per mode, pointing at the right primitive in Light and Dark. No collection naming step is needed.
- **Marks:** `setSharedPluginData('sistema', key, value)` on variables and on collections persists across calls (`managed: 'true'`, `token: '<dotted id>'`), and `getSharedPluginDataKeys('sistema')` lists them.
- **Rerun adds nothing:** the same script, run again, matched both collections by name and all four variables by name within their collection, and kept the same IDs and counts (2 and 2). The script changes only variables that carry the mark and reports a same-named variable without one. That guard is plain script logic; the trial didn't exercise it, because the file had no other variables.
- **Description, scopes, code syntax:** `description = '...'`, `scopes = ['FRAME_FILL', 'SHAPE_FILL']`, and `setVariableCodeSyntax('WEB', 'var(--color-surface)')` all read back unchanged.
- **Canvas:** `setBoundVariableForPaint(paint, 'color', variable)` on a frame's fill; `setExplicitVariableModeForCollection(roles, modeId)` on each copy showed Light and Dark correctly (screenshot), and `resolveForConsumer(node)` gives the value per frame.

**What the docs don't say:**
- **`use_figma` forbids `setPluginData`** (its tool description), and Figma's `figma-generate-library` skill says not to store workflow state on Figma objects. Neither mentions `setSharedPluginData`, which works. A mark is ownership, not workflow state, so D48 stands; if Figma later blocks shared plugin data, the fallback is matching by name only and never deleting.
- **Scopes default to `ALL_SCOPES`.** Figma's skills say to set them on every variable: fill roles `FRAME_FILL, SHAPE_FILL`, text roles `TEXT_FILL`, borders `STROKE_COLOR`, primitives `[]` (hidden from pickers, so people pick roles).
- **WEB code syntax is expected with the `var()` wrapper** (`var(--color-surface)`). Android and iOS take bare names.
- **`get_variable_defs` labels a variable by its WEB code syntax when it has one**, otherwise by its name, and returns only the hex it resolves to on that node, in that node's mode. It shows no links, descriptions, scopes, or marks. Checking a setup needs a read-only `use_figma` call.
- **Values are stored as 32-bit floats:** 0.9843 reads back as 0.98430001…, so a check compares hex or rounds; it must not test exact equality.
- **The runtime adds helpers** (`figma.createAutoLayout`, `node.set`, `node.query`) beyond the published Plugin API. Generated setup code should use only the published API, so it also runs in a plugin.
- **Return size:** a call returns at most 48,000 bytes, and Figma's skill warns against reading `valuesByMode` across a whole collection in one call. Sistema's own export has 336 variables, so the read-back must go in batches.
- **Rate limits:** eight `use_figma` calls on a Professional plan produced no limit message; whether `use_figma` counts against the daily read limit is still not stated.

**For the play (V7.3):** a collection is matched by name, so if the person renames it, a rerun creates a new one. Find collections by mark first, then by name. Set scopes from the role's kind, code syntax from the CSS custom property, and descriptions from `$description`.

**Still open about the import (V6):** whether Figma's native import reads `$description`, and which alias key spelling it uses. The trial wrote through the Plugin API and never touched the import, so neither question was tested. Direct setup doesn't depend on them; they matter only for the import-file fallback.
