# Home page content (draft)

**Status:** draft for the owner's review, 2026-12-14. Task V8.4. Copy follows `VOICE_AND_TONE.md` and `docs/v2/content-principles.md`. Each claim names the play, workflow, or rule it comes from, in the notes under each section. The notes are for review and don't appear on the page.

## Outline

1. **Hero:** the headline, one line, the goal choice, and the starter, over the live scene.
2. **The journey:** a Start run, one section per step, scrolling the scene. It continues from the hero.
3. **A finished system:** the end of the journey. The Relay example and its real outputs.
4. **Keep it right:** the Maintain close.
5. **The brand band:** as now, with the three goals as its cards.

Removed from today's page: "See every stage before you build on it", "Everything lands in your repo", "Foundations that grow with you", and the section cards under "Fast and consistent". The journey says what they said, step by step, and the nav holds the Library.

Without script or WebGL, the page reads as the same text in the same order, and the starter works.

---

## 1. Hero

**Headline.** Choose one (D55; shown with the hero on a comparison page before it's final):

- A. Start your design system, then keep it right.
- B. Design systems are ongoing work. Sistema does all of it with you.
- C. Start it, upgrade it, maintain it.

Recommended: **A**. It names the first step and the long run in one line, and it reads as a promise you can check.

**Line under it:**

> Sistema guides the coding agent you already use through the work of a design system, in your own repository. It stops for your approval at each stage and writes down every decision with its reason.

**Goal choice** (three buttons; the choice changes the starter below):

| Goal | Label under it | Request it copies |
|---|---|---|
| Start | No design system yet, or the start of one. | Use the Sistema MCP server to start a design system. |
| Upgrade | A product with a look or a system that has drifted. It's audited first, and nothing changes until you choose. | Use the Sistema MCP server to audit my design system. |
| Maintain | A system set up with Sistema. Add, check, change, or plan. | Use the Sistema MCP server to update my design system. |

**Starter** (two steps, both visible):

1. **Connect Sistema to your agent.** [Agent picker: Claude Code, Codex, Cursor, others] then that agent's one command or config, with a copy button.
2. **Ask, in your project folder.** [The request for the chosen goal, with a copy button]

Below it, one link: **Paste a prompt instead.** One step, in any agent that can fetch a URL.

**Under the starter:** Grounded in principles from {n} sources, including Material, Carbon, Polaris, Primer, and WCAG 2.2. (as now)

**Scroll cue at the bottom of the hero:** See a Start run

> Notes
> - Requests: D50 and D56 (the verbs stay "start", "audit", "update"). The two steps: `review.md` section 7; add the mode to `prompt_copied` before MCP becomes the default.
> - "Nothing changes until you choose": `workflow.audit` ("Nothing in the code changes during the audit") and its `audit-reviewed` gate.
> - "Writes down every decision with its reason": DECISIONS.md, written by every play that decides something.
> - The scene: starts on the first platform with the orb arriving down the stair. The headline and starter render first, and the scene loads after them.

---

## 2. The journey: a Start run

Each step is a section beside the scene. A label above the heading marks approvals and optional steps. The files line lists what the step writes.

**Opening section**

> **One run of Start**
> Scroll to follow it, from the first look at a project to a design system in the app. Each step lists the files it writes, so you can see what you'd have.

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
> [Explore the Relay example]

> Notes
> - Relay: `examples/relay/` (D14, D15). Its screenshots exist in `examples/relay/sistema-review/screenshots/` (foundations, components, pages, Storybook).
> - This needs a new page: one plain introduction to Relay that says what it is, why it exists, and how to read it (backlog, "Worked example reads as jargon"). The guides' worked examples then link to it. It's a new task, V8.4 or its own.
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

1. The headline: A, B, C, or another.
2. Whether a compact Library row (Plays, Guides, Reference, Tools) stays above the brand band. The draft drops it, because the nav holds the Library.
3. The Relay page: agreed as part of V8.4?
4. The goal labels for Upgrade and Maintain in the hero: are they short enough?
