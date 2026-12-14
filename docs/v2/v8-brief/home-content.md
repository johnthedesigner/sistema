# Home page content (draft)

**Status:** draft for the owner's review, 2026-12-14. Task V8.4. Copy follows `VOICE_AND_TONE.md` and `docs/v2/content-principles.md`. Each claim names the play, workflow, or rule it comes from, in the notes under each section. The notes are for review and don't appear on the page.

## Outline

1. **Hero:** the headline, one line, the goal choice, and the starter, over the live scene.
2. **The journey:** building a design system with Sistema, one section per step, scrolling the scene. It continues from the hero.
3. **A finished system:** the end of the journey. The Relay example and its real outputs.
4. **Keep it right:** the Maintain close.
5. **The brand band:** as now, with the three goals as its cards.

Removed from today's page: "See every stage before you build on it", "Everything lands in your repo", "Foundations that grow with you", and the section cards under "Fast and consistent". The journey says what they said, step by step, and the nav holds the Library.

Without script or WebGL, the page reads as the same text in the same order, and the starter works.

---

## 1. Hero

**Headline** (the owner's choice, 2026-12-14; D55):

> Build a design system.
> Make it better.
> Keep it healthy.

One sentence per line, at every width.

**Line under it:**

> Sistema guides your coding agent through the work, in your own repository. You approve each stage, and every decision is written down with its reason, so each session picks up where the last one left off.

**Under the line** (as now): Grounded in principles from {n} sources, including Material, Carbon, Polaris, Primer, and WCAG 2.2.

**The starter.** Today's prompt box, with two changes: the MCP request is the default, and the segmented switch to a paste-in prompt moves under the box, smaller. Everything else stays: the three choices, Maintain's routes beneath it, the editable box, the yellow flash when the text changes, and Copy.

The three choices, in the headline's order:

| Choice | Description under it |
|---|---|
| Start a design system | For a new product, or a UI with little to keep. |
| Upgrade what you have | An audit first. Nothing changes until you choose what to do. |
| Maintain your system | Add, change, or check something in a system Sistema set up. |

The box (MCP, the default):

> Use the Sistema MCP server to start a design system.
>
> *Ask this in your agent once Sistema is connected.* [Connect Sistema] [Copy prompt]

Under the box, small: a segmented switch, **Use the MCP server** (selected) and **Paste a prompt**.

**Scroll cue at the bottom of the hero:** See how it works

> Notes
> - The prompt box is `src/components/site/PromptBox.tsx`. The change is two props: the default mode, and the mode switch drawn as a link under the box in place of the segmented control above it. Workflow and play pages keep today's control.
> - Before the default changes, add the mode to `prompt_copied` (`review.md` section 7), so copies by mode can be compared before and after.
> - The requests keep their verbs: "start", "audit", "update" (D50, D56). The choices' labels use the goal names.
> - "Nothing changes until you choose": `workflow.audit` and its `audit-reviewed` gate.
> - "Every decision is written down with its reason": DECISIONS.md. "Each session picks up where the last one left off": `sistema.json` and the pointer in the agent instructions (rule `project.state.pointer`).
> - The scene: starts on the first platform with the orb arriving down the stair. The headline and the prompt box render first, and the scene loads after them.

---

## 2. The journey: building a design system with Sistema

Each step is a section beside the scene. A label above the heading marks approvals and optional steps. The files line lists what the step writes.

**Opening section**

> **Building a design system with Sistema**
> What it's like, from the first look at your project to components. Your agent does the work, and you approve the direction and the foundations before anything is built on them. Each step lists the files it writes.

**Your agent reads the project**
It looks at the stack, the styles, and what already exists, then asks only what it couldn't find, such as who the product is for and which accessibility standard to meet. What it learns goes into `sistema.json` and DECISIONS.md, and a note in your agent instructions points every later session back to them.
*Files:* sistema.json, DECISIONS.md, AGENTS.md

**You choose a direction**
Your agent shows the choices that set the look: how much color, which grays, how round, and which typeface. Each option appears on a sample screen, so you see what it does. Pick one for each question, or ask for changes.
*Files:* sistema-review/visual-direction.html

**Your approval: the direction**
Nothing is built on the direction until you approve it. Say what to change, and your agent revises it first.

**The direction, written down**
DESIGN.md describes how the system looks and how to use it, in a format people and agents both read.
*Files:* DESIGN.md

**Optional: voice and tone**
A short guide to how your product's words sound, for the people and agents who write them.
*Files:* VOICE_AND_TONE.md

**Color**
Ramps from the palette tool, a role for each surface and text color, and every pair that carries text checked for contrast against your standard, in light and dark.
*Files:* palette.json, color.json, color.dark.json

**Type**
A type scale from the type scale tool, named for the roles your interface uses.
*Files:* typography.json

**Shape**
Corner radius and elevation, as tokens.
*Files:* shape.json

**Spacing**
A spacing scale, as tokens.
*Files:* spacing.json

**The token build**
Every token compiled into CSS your app reads, and checked by the token validator. A token check page shows the whole system in light and dark.
*Files:* style-dictionary.config.mjs, compiled CSS, sistema-review/token-check.html

**Optional: Figma**
The same tokens as Figma variables. Your agent sets up the file directly when Figma's MCP server is connected, or gives you files to import.
*Files:* Figma variables

**Your approval: the foundations**
Open the token check page and confirm the compiled tokens match what you approved.

**Your system is in your app**
Tokens, compiled CSS, DESIGN.md, and the reasons behind every decision, all in your repository. The foundations are a complete result, and you can stop here.

**Optional: components**
Patterns builds core components on the foundations and shows them in every theme for your approval. Page examples and a reference site for the system, in Storybook or as a page in your app, come after if you want them.
*Next:* [Build the patterns]

> Notes
> - Steps, order, gates, optional steps: `workflow.start` and `workflow.patterns`. Files: each play's `produces`.
> - "Asks only what it couldn't find": rule `project.read-before-asking`. "Which accessibility standard": rule `project.a11y.standard-chosen`. "Points every later session back": rule `project.state.pointer`.
> - "Sample screen": D54, rule `visual-language.specimen.presented-as-sample`.
> - "Every pair that carries text": the color guide's pairs table, which the validator checks (`src/lib/tools/pairs.ts`).
> - Figma: `tokens.figma-setup` (D47 to D49).
> - The path kit's line "this run kept two advisory findings" is dropped. It was true of one run, and the page shows a run without saying whose.
> - This copy replaces the path kit's placeholder text, and the study takes it from this file once it's agreed.

---

## 3. A finished system

The last section of the journey, after Components, as the scene comes to rest.

> **See a finished system**
> Relay is an example project: a dispatch board for a small field-service company, taken through Start and Patterns with Sistema. Its choices suit Relay. Your product's will be its own.
>
> [Four images, each labeled:]
> - **The direction page,** where Relay's look was chosen
> - **The token check,** every token in light and dark
> - **Core components,** in Storybook
> - **A sample page,** built from the components
>

> Notes
> - Relay: `examples/relay/` (D14, D15). Its screenshots exist in `examples/relay/sistema-review/screenshots/` (foundations, components, pages, Storybook).
> - A Relay page (one plain introduction, backlog "Worked example reads as jargon") is built at the end of V8 (owner, 2026-12-14), and then this section links to it: [Explore the Relay example].
> - Content principle 6 holds: Relay illustrates, and the copy says its choices are its own.
> - Option, not drafted: "This site's design system was built the same way." It's true, but its review pages aren't public yet.

---

## 4. Keep it right

> **Keep it right**
> A design system needs care for as long as the product grows. After Start, the same agent keeps the system in shape. Each session begins by checking where the system stands, then follows one short route.
>
> - **Add** a component, a page, or a mode such as dark, compact, or reduced motion.
> - **Check** a component, accessibility, or how the code uses the tokens.
> - **Change** an approved decision, bring in colors from elsewhere, or update the Figma file.
> - **Plan** a review of the system and the next round of work.
>
> [Maintain your design system]

> Notes
> - The routes: `workflow.update` (`start_with: project.orient`). Add: add-component, build-a-page, add-mode. Check: audit-component, audit-accessibility, audit-token-coverage. Change: change-a-decision, bring-in-existing-colors, update-figma. Plan: review-the-system, plan-next-iteration.
> - It doesn't claim scheduled audits, CI checks, or monitoring (`review.md` section 9).

---

## 5. The brand band

Title and text as now:

> **Your product, your look**
> Sistema has opinions about process, structure, and craft. What your product looks like is your call, and Sistema writes it down.

Three cards in place of today's two:

| Card | Text |
|---|---|
| Start a design system | Foundations first, with your approval at each stage. |
| Upgrade an existing system | An audit first. Then bring it into Sistema, fix what's found, or stop there. |
| Maintain your system | Add, check, change, and plan, one short route at a time. |

> Notes
> - Upgrade's three choices: `workflow.audit`'s `audit-reviewed` gate.

---

## Illustrations to choose after the content is agreed

Candidates from the illustration sheet, for the owner to choose from or replace:

| Place | Candidates |
|---|---|
| Hero and journey | The live scene |
| A finished system | Relay's own screenshots. No illustration. |
| Keep it right | Orb on an activator (its colors change, as a system does); Along the walkway |
| Brand band cards | Arriving at the platform (Start); Through the gate (Upgrade); Columns and finials or Orb on an activator (Maintain) |

## Open questions

1. The Library row: whether the grid of cards under today's "Fast and consistent" (How Sistema works, Plays, Guides, Reference, Tools, with counts) stays on the home page. The draft drops it, because the nav holds the Library.
