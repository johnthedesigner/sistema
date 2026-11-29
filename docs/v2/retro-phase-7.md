# v2 Phase 7 Retro

**Dates:** 2026-11-29. **Tasks:** V7.0 to V7.6.

## What shipped

- **Search finds every tool** (V7.0). The tool list lives in `src/lib/tools/pages.ts` for the tools page and search, and multi-word queries match word by word. Owner follow-ups: kind badges colored by site section, and the prompt box flashes and marks the words a choice changed.
- **The route** (V7.1, D48). Writing to Figma goes through Figma's `use_figma`, which runs Plugin API code. Sistema generates that code from `toFigma`, so the import files and direct setup share one conversion.
- **A trial in the owner's draft file** (V7.2). It answered what Figma's docs leave out: `setSharedPluginData` works where `setPluginData` is forbidden, scopes default to every picker, and values come back as 32-bit floats.
- **The setup play** (V7.3, D49). `tokens.figma-setup`, with `/api/figma` `output: "setup"` returning a plan, write steps, a check, effect styles, and removal. Every step can run again: it finds what Sistema created by its mark, then by name, and changes nothing Sistema didn't create unless the person agrees (`adopt`). Hiding primitives from Figma's pickers is the person's choice (`primitives`).
- **Specimen pages in Figma** (V7.4). Color, Type, and Spacing and shape pages, with every swatch, size, and text style bound to a variable, drawn after the check.
- **The run on a real project** (V7.5). Sistema's own tokens went into a new Figma file through Claude Code, using the session workflow's update-figma route.
  - Setup: Primitives 203 and Roles 133 created, the check clean, 8 shadow effect styles, and three specimen pages with nothing unbound.
  - Second run after changing one token: the regenerated code differed in that one variable, nothing was added, and the specimen swatch followed without a redraw.
  - Mode switch: a specimen page set to Dark resolves every role to its dark value.
  - Fallback: a fresh session with Figma's server off compiled and gave the import steps, using Import mode because the collections already existed.

## What went well

- **One conversion, two routes.** The import files and the setup code both come from `toFigma`, so the V7.5 run never found the two disagreeing.
- **The check made reruns provable.** A fingerprint per variable showed exactly one change after the token edit, and none after the revert. It turned "the rerun adds nothing" from a claim into a result.
- **Binding the specimen pages paid off.** A token change reached the pages without redrawing them. Neither the change test nor the mode test needed new code.
- **A second session caught a mistake.** The fresh session compared the export's counts with the recorded ones and flagged a wrong record.

## What went wrong, and what changed

- **The plays sent MCP agents to a tool that doesn't exist.** `renderTools` named every tool in a play's contract as a server tool, including the Figma export, which the server leaves out on purpose. Now `HTTP_ONLY_TOOLS` lists such tools, the MCP text sends them to their API, and a test fails if a tool is missing from the server without being on that list. Unit tests hadn't caught it, because no test compared the play text with the server's actual tool list.
- **Vercel's ignore step failed on a large merge.** Merging 14 commits to `main` put the last production commit outside Vercel's 10-commit clone, and `git diff` stopped with "bad object". `tools/vercel-ignore.sh` now builds when that commit is missing.
- **Collection counts were recorded wrong.** The write steps split the variables by size, not by collection, and their counts (201 and 135) were reported as Primitives 206 and Roles 130. The real counts are 203 and 133. Counts now come from reading the collections.
- **`v7` merged to `main` before the gate,** at the owner's request mid-run. CI ran for the first time on `main`, since the workflow only runs on pushes to `main` and `v2`. Lint and tests were run locally before the merge.

## What to watch

- **The setup code is large.** The steps go to `use_figma` unchanged, so a full run passes about 170 KB of code through the agent's context, and a rerun repeats most of it. It works, but it's the costliest part of the play. Smaller steps, or steps that only send what changed, would help if cost becomes a problem.
- **Figma's import is still partly unknown.** Whether it reads `$description`, and which alias key spelling it reads, stay open. Direct setup doesn't depend on either.
- **Branch pushes get no CI.** Only `main` and `v2` pushes run the workflow. Lint and tests must run locally before a merge.
- **Figma's MCP server is in beta and will be usage-priced.** The import files stay the fallback.

## Numbers

| | Start of V7 | End of V7 |
|---|---|---|
| Tests | 262 | 292 |
| Decisions | D47 | D49 |
| Tools | 7 | 7 |
| MCP tool list | 9 tools | 9 tools (unchanged) |
| Plays | | + `tokens.figma-setup` |
| Sources | 40 | 40 |
| Content violations | 0 | 0 |
