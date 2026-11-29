---
system: figma
category: design-systems
topic: mcp-server
content_type: guidance
status: latest
version_label: "Figma developer docs, 2026-11-28"
retrieved: 2026-11-28
source_url: https://developers.figma.com/docs/figma-mcp-server/
license: public documentation, no open license (tier 2)
tags: [figma, mcp, agents]
---

# Figma MCP server

Notes from the overview page of Figma's developer docs.

## What it does

- Gives agents design context from Figma files: variables, components, and layout data, for generating code from a selected frame.
- Writes native content back to Figma (frames, components, variables, auto layout), in Figma Design, FigJam, and Slides. Writing needs the remote server and a Full seat to write outside drafts. It is free in beta and planned as a usage-based paid feature.
- Turns live UI from a browser (production, staging, or localhost) into editable design layers (remote server, some clients).
- Reads FigJam and Make resources, and comment threads.
- Works with Code Connect, so generated code reuses the team's real components.
- A `figma-spec` skill reads and updates Figma Specs (open beta).

## Two servers

- **Remote** (recommended): Figma's hosted endpoint, no desktop app; the most features.
- **Desktop**: runs through the Figma desktop app; for specific organization needs; needs a Dev or Full seat on a paid plan.

Rate limits depend on the plan and seat.

## Clients and skills

Most coding agents connect (Claude Code, Codex, Cursor, VS Code, and others; the page keeps a table). Figma publishes skills that tell an agent which tools to use and in what order (Code Connect mapping, design system rules for a codebase, design to code, specs). Skills add instructions, not capabilities.
