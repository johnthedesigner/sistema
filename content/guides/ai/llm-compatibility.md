---
title: "LLM compatibility"
description: "How to name tokens, structure files, and write DESIGN.md so coding agents read a design system correctly and keep to it."
topic: ai
sources:
  - { source: design-md, url: "https://stitch.withgoogle.com/docs/design-md/overview" }
  - { source: design-md, url: "https://stitch.withgoogle.com/docs/design-md/specification" }
related:
  - guide.tokens.architecture
  - guide.components.architecture
last_reviewed: 2026-11-28
---

# LLM compatibility

## Where Sistema stands

A coding agent keeps to a design system when the system is easy to read and hard to misread. It invents values when it can't tell which token fits, can't find the rule, or reads a stale description. Sistema's choices follow from that:

- **Names say what a token is for,** so an agent can pick one from its name and guess the names of ones it hasn't seen.
- **Every repeated decision has a token,** so there's nothing to invent.
- **Each file works on its own,** and the most important thing in it comes first.
- **DESIGN.md is the brief,** short enough to read at the start of every session, and regenerated when values change.
- **Project state lives in files,** so a new session knows what's decided without being told.

These are Sistema's defaults, reasoned from how agents use context. They aren't measured limits: no study sets a line count at which an agent stops paying attention, so the sizes below are starting points.

## Names an agent can predict

An agent reads a token name as words. `color.on-surface-muted` says what it's for; `c-on-s` and `color-3` don't, and an agent that can't tell what a token is for will reach for a raw value instead.

**Use one structure for every category.** When colors are `color.<role>`, spacing `space.<step>`, and radii `radius.<role>`, an agent writing a new component can work out a name it hasn't seen. The tokens guide sets the structure Sistema uses and how roles pair with their text (`surface-brand`, `on-surface-brand`).

**Keep numbers to scales.** A number in a name is fine where it means a size on a documented scale (`space.4`, `size.lg`). In a role, it hides the purpose: `color.blue-600` tells an agent nothing about where to use it.

**Leave no gaps.** Every value used in more than one place needs a token: each state of each interactive color (default, hover, pressed, disabled, focus), the spacing inside components, every radius including the full one, the focus ring, each elevation, and each type role. A gap is where an agent falls back to a raw value or another system's names.

## Files an agent can use on their own

Agents often read one file, not the whole system. Write each file so it's useful alone.

- **Put meaning next to values.** A token file that describes each role (`$description` in DTCG) needs no separate spec to be understood.
- **Name tokens in component docs,** not "see the token file".
- **Lead with the rule.** Put the constraint or the decision first, then the reason, then detail and examples. An agent skimming a long file should meet the part it must not get wrong early.
- **Split long topics by subject,** each part complete, with a short index saying what's in each so an agent can load only what it needs.
- **Keep reference chains to one step.** If understanding a component means reading three other files first, an agent's context fills before it writes anything. Summarize the concept in a sentence and link the rest.

## DESIGN.md as the brief

DESIGN.md is the one file an agent reads at the start of a session to learn the product's look: colors, type, spacing, shape, components, and what to do and avoid. Its front matter holds the values in a format tools can parse; its sections explain the roles and the reasons. Sistema uses the format Google Stitch published; the [DESIGN.md page]({{sistema_url}}/raw/files/design-md) has the layout and how Sistema fills it.

**Include what an agent needs to build a new screen without asking:** every color role by name, the type roles, the spacing and shape scales, the main components and the tokens they use, and the Do's and Don'ts, which head off the most common mistakes. The overview of the product's character fills gaps the rest leaves.

**Leave out** a full token export (that's the token files), import paths and framework syntax, and history (that's DECISIONS.md).

**Keep it short enough to read every time,** alongside the task. Sistema aims for a page or two of prose; a larger system keeps DESIGN.md at the level of the whole and puts the detail in files an agent opens when it needs them.

**Keep it current.** A stale DESIGN.md is worse than none: an agent follows it confidently. In a Sistema project the front matter is generated from the token files on every compile, and the sections change when a role, a pattern, or the character changes.

## Project state agents can find

A new session needs to know what's decided, what's done, and what's open. Sistema keeps this in three files and one pointer:

| File | Holds | Changes when |
|---|---|---|
| `DESIGN.md` | The visual language: roles and how to use them | The design changes |
| `DECISIONS.md` | Dated decisions, one line each, with the reason | Any session decides something |
| `sistema.json` | Project settings and workflow progress | A step or approval is recorded |
| The agent instructions file | A short section pointing to `sistema.json` | Once, at the start |

Write decisions as decisions ("an 8px control radius, because…"), not descriptions. Record open questions, so an agent doesn't invent answers to them.

## Component docs that show token use

Agents copy the patterns they see. A doc that shows `border: 1px solid #767676` teaches hardcoding; one that shows `var(--color-border)` teaches the system. Of everything in this guide, this has the most effect on new components.

Give every component doc the same order, so an agent finds what it needs: when to use it, its variants, the tokens it reads, its states and which tokens change in each, and its keyboard and accessible-name behavior. The components guide covers each part.

## Failure modes

- **Abbreviated or numbered role names.** The agent can't tell `bg-2` from `bg-3`, so it uses neither.
- **Examples with raw values.** Every hex in a doc or a demo is a value an agent will copy.
- **A DESIGN.md that drifted** from the tokens after a change nobody regenerated.
- **One huge file.** The rule the agent needed sat at the bottom, under detail it didn't.
- **Decisions only in chat.** The next session can't see them, so it decides again, differently.

## Checking the work

- Every token name says its role; numbers appear only on scales.
- Every value used twice in the code has a token.
- DESIGN.md's front matter matches the token files, and its sections name roles, not values.
- Component docs and examples use token names only.
- `DECISIONS.md` and `sistema.json` record what this session decided and finished.
