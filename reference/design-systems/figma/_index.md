# Figma — System Index

**Slug:** `figma`
**Version captured:** Figma help center and developer docs, as of 2026-11-28
**Maintained by:** Figma, Inc.
**Status:** Active. A design tool, not a design system.

---

## Overview

Figma matters to Sistema as the design tool many teams use beside the code. Sistema exports a project's tokens as files Figma's own variable import reads (D47), and Figma's MCP server is a separate way for agents to read designs and write to the canvas.

**When to reference:** writing or changing the Figma export (`src/lib/tools/figma.ts`); the Figma section of the tokens guide; advice on using Figma's MCP server beside Sistema.

---

## Source Map

| Content | Source | URL | License |
|---|---|---|---|
| Modes for variables: import and export of DTCG tokens | help.figma.com | https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables | Public documentation, no open license (tier 2) |
| Figma MCP server overview | developers.figma.com | https://developers.figma.com/docs/figma-mcp-server/ | Public documentation, no open license (tier 2) |

**Use:** synthesis only, no verbatim reproduction. Format facts (field names, accepted types and units) are facts.

**Scrape notes:** Firecrawl, one page per call with `--wait 2000`, 60 seconds apart. Both pages rendered fully. The REST API and plugin API pages were read for V6.0 (links in `tasks/v2/phase-6.md`) but not captured here, since the export doesn't use them.

---

## Content Inventory

| Stub path | Topic | Type | Status |
|---|---|---|---|
| `figma/guidance/variables/import` | DTCG import and export: types, units, aliases across collections, naming, modes | guidance | latest |
| `figma/guidance/agents/mcp-server` | What the Figma MCP server does, its two servers, seats, and skills | guidance | latest |

---

## Version History

| Date | Action |
|---|---|
| 2026-11-28 | Initial capture (V6.2), for the Figma export and its guide section |
