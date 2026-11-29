---
id: tokens.figma-setup
title: Set up the Figma file
description: Put the tokens into the team's Figma file as variables, directly through Figma's MCP server or through the import files, with roles linked to primitives and a mode per theme, and check the result.
topic: tokens
kind: create
milestone: foundations
entry: true
requires: [tokens/src/color.json, "project:design-tool"]
produces: ["project:figma-file"]
tools: [figma]
knowledge:
  - guide.tokens.architecture#tokens-in-figma
  - guide.tokens.architecture#setting-up-figma-directly
  - guide.tokens.architecture#importing-the-files
rules: [tokens.source.dtcg, tokens.naming.role]
evidence: The Figma file link; the collections with their modes and counts; what was created, updated, renamed, and left alone; the check's result with every list empty; what wasn't carried, and the effect styles if the person wanted them; the specimen pages' results and a screenshot of the Color page. Without Figma's MCP server, the person's confirmation that a role shows as a link to a primitive.
overrides: [primitives]
last_reviewed: 2026-11-29
---
The repo is the source. Tokens change in `tokens/src/` and go to Figma, never the other way. Run this play again after any token change.

1. **Check that the team designs in Figma.** Read `project.design_tool` in `sistema.json`. If it isn't recorded, ask, and record the answer. For any answer but `figma`, mark this play skipped and stop.

2. **Choose the route.** Check whether Figma's MCP server is connected, by calling its `whoami` tool.
   - **Connected,** with a plan and seat that can write (Professional or above, with a Full seat): set up the file directly, from step 3.
   - **Not connected:** ask whether the person wants to connect it. The guide's "Setting up Figma directly" says how, per client. If they don't, use the import files (step 11).

3. **Get the file.** Use `project.figma_file` from `sistema.json`. If there's none, ask for the link to the file, or offer to create a new one with Figma's `create_new_file`. Load Figma's own skill for `use_figma` before the first call, if the client has it.

4. **Ask how primitives should appear** in Figma's variable pickers, unless DECISIONS.md already records it. Explain the choice in the guide's "Setting up Figma directly":
   - **Scoped** (the default): primitives show in the same pickers as the roles that use them, so designers can still reach a ramp stop.
   - **Hidden:** primitives show in no picker, so designers can only pick roles, as code can only use roles.

   Record the choice in DECISIONS.md.

5. **Get the setup code.** Send every file in `tokens/src/` to the Figma export with `"output": "setup"` and the person's choice of `"primitives"`. Save the response to a file outside the repo and read one step at a time; it is long.

6. **Run the plan, and show it to the person.** Send `plan.code` to `use_figma`. It changes nothing. Tell the person how many variables will be created and updated, what will be renamed, and every conflict.
   - **A conflict** is a variable or collection with Sistema's name that Sistema didn't create, often from an earlier import. The steps leave it alone. Ask whether Sistema should take over those names. Only if the person agrees, get the code again with `"adopt": true`.
   - **Extra modes** in a collection stay as they are. Mention them.

7. **Write the variables.** Send each step's `code` in `steps` to `use_figma`, unchanged, one call at a time, in order. Never edit the code: fix a problem in the tokens and get new code. Stop at the first error, and report it. Every step can run again, so after a fix, start again from the first step.

8. **Shadows and anything else not carried.** List `not_carried`, with each reason. If `styles` is present, offer to make the shadows into effect styles, and send `styles.code` only if the person agrees.

9. **Check, then tidy.**
   - Send `check.code`. Every list must be empty. For anything in `different`, read that variable with `use_figma` and compare it with the token. Fix the cause, then run the steps and the check again.
   - If the plan listed `stale` variables (ones Sistema created whose tokens are gone), list them and ask before removing them. Send `remove.code` only if the person agrees.

10. **Draw the specimen pages.** Send each step's `code` in `specimen` to `use_figma`, one page per call, after the styles step if the person wanted styles. They make the pages Tokens / Color, Tokens / Type, and Tokens / Spacing and shape, with every swatch, size, and text style bound to a variable, so they update when the variables do. Running them again redraws only what Sistema drew there.
    - Each returns `unbound`, `fonts`, and `errors`. All three should be empty. A family missing from the person's Figma account is shown in Inter and listed in `fonts`; tell the person, since it means the type roles can't be checked in Figma until the family is added to the account.
    - Take one screenshot of the Color page and show it to the person.

11. **Without Figma's MCP server,** use the files `tokens.pipeline` wrote under `tokens/figma/`. Give the person the guide's "Importing the files" steps, as written there. Ask them to import, and confirm that a role such as `color/surface` shows as a link to a primitive.

12. **Record the result.** Set `project.figma_file` in `sistema.json` to the file's link. In DECISIONS.md, note that designers use these variables, and that changes come from the repo. Show the evidence.
