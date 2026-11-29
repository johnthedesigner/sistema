# v2 Phase 6 Retro

**Dates:** 2026-11-28. **Tasks:** V6.0 to V6.3.

## What shipped

- **The route, checked first** (V6.0, D47). Figma's help and developer docs showed three ways in:
  - native DTCG import (Professional plan and up, no token);
  - the REST API (Enterprise full seat);
  - a plugin.

  Native import won.
- **The export** (V6.1): `toFigma` in `src/lib/tools/figma.ts`, shared by `/api/figma`, the site's own `npm run tokens`, the palette tool, and the tests.
  - A Primitives collection, and a Roles collection with a file per theme whose roles link to primitives through `com.figma.aliasData`. Density and motion get collections of their own.
  - Conversions: rem to px, ms to s, font stacks to one family, and typography split into five variables.
  - What Figma can't hold (shadows, easing curves, and the rest) is reported, never dropped.
- **Proved by the owner's import:** every role links to its primitive, with Light and Dark as modes. Sistema's own tokens give 304 variables, 83 links, and 4 shadows not carried.
- **In the method** (V6.2):
  - Figma brought in as a source (reference notes, `sources.yaml`, a new `tool` kind);
  - a tokens guide section, with Figma's MCP server as guidance;
  - `project.design_tool` in `sistema.json`, asked by `project.assess`;
  - a Figma step in `tokens.pipeline`;
  - the palette tool's Figma file from the same module;
  - the `/tools/figma` page.

## What went well

- **Checking the docs before building** kept the work small. The REST API looked like the obvious route until its seat requirement showed up.
- **One real import beat guessing.** The first import showed in minutes what the docs left out: Figma names modes after file names, names new collections "Collection 1", and links across collections by collection name. Two small changes and a second import settled it.
- **The tool pattern held.** The export slotted into the existing shape: one module, GET and POST, the index, tool docs, a D46 page, and a test that keeps committed output in step with the module.

## What to watch

- **Figma's format is young and partly undocumented.** Which spelling of the alias keys it reads is still unknown (both are written), and so is whether it reads `$description`. A change on Figma's side could break the links. The test import in the guide is the check.
- **Renaming the collection is a manual step** that's easy to miss. If the person skips it, the roles come in as plain colors. The guide, the play, the page, and the tool docs all say it, but there's no way to enforce it from a file.
- **No agent run has used the Figma step** in `tokens.pipeline`. It's tested in code and by the owner's import, not end to end by an agent. The harness plan should add it.
- **The export isn't on the MCP server.** That's deliberate (tool-apis.md section 9), but an MCP-only client can't use it.

## Numbers

| | Start of V6 | End of V6 |
|---|---|---|
| Tests | 241 | 258 |
| Decisions | D46 | D47 |
| Tools | 6 | 7 (with the Figma export) |
| MCP tool list | 9 tools | 9 tools (unchanged) |
| Sources | 38 | 39 (with Figma) |
| Content violations | 0 | 0 |
