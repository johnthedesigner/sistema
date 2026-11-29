# Figma — System Index

**Slug:** `figma`
**Version captured:** Figma help center and developer docs, as of 2026-11-29
**Maintained by:** Figma, Inc.
**Status:** Active. A design tool, not a design system.

---

## Overview

Figma matters to Sistema as the design tool many teams use beside the code. Sistema exports a project's tokens as files Figma's own variable import reads (D47), and Figma's MCP server is a separate way for agents to read designs and write to the canvas.

**When to reference:** writing or changing the Figma export (`src/lib/tools/figma.ts`); the Figma section of the tokens guide; advice on using Figma's MCP server beside Sistema; setting up variables and specimen pages through it (V7).

---

## Source Map

| Content | Source | URL | License |
|---|---|---|---|
| Modes for variables: import and export of DTCG tokens | help.figma.com | https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables | Public documentation, no open license (tier 2) |
| Figma MCP server overview | developers.figma.com | https://developers.figma.com/docs/figma-mcp-server/ | Public documentation, no open license (tier 2) |
| MCP tools and prompts; write to the canvas; remote server installation; rate limits and access | developers.figma.com | https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/ (and the three sibling pages) | Public documentation, no open license (tier 2) |
| Plugin API: working with variables; Variable | developers.figma.com | https://developers.figma.com/docs/plugins/working-with-variables/ | Public documentation, no open license (tier 2) |

**Use:** synthesis only, no verbatim reproduction. Format facts (field names, accepted types and units) are facts.

**Scrape notes:** Firecrawl, one page per call with `--wait 2000`, 60 seconds apart. Every page rendered fully; the write-to-canvas and rate-limits pages are short by design. The REST API pages were read for V6.0 (links in `tasks/v2/phase-6.md`) but not captured, since nothing uses them.

---

## Content Inventory

| Stub path | Topic | Type | Status |
|---|---|---|---|
| `figma/guidance/variables/import` | DTCG import and export: types, units, aliases across collections, naming, modes | guidance | latest |
| `figma/guidance/agents/mcp-server` | What the Figma MCP server does, its two servers, seats, and skills | guidance | latest |
| `figma/guidance/agents/mcp-tools` | The tools for setting up a system (`use_figma` and the rest), how writing works, limits, and connecting each client | guidance | latest |
| `figma/guidance/agents/plugin-api-variables` | The Plugin API for variables that `use_figma` runs: collections, modes, links, scopes, code syntax, binding to the canvas, typography | implementation | latest |

---

## Version History

| Date | Action |
|---|---|
| 2026-11-28 | Initial capture (V6.2), for the Figma export and its guide section |
| 2026-11-29 | MCP tools and the Plugin API for variables (V7.1), for direct setup through Figma's MCP server |
