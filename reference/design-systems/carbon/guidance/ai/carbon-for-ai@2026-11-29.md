---
system: carbon
category: design-systems
topic: carbon-for-ai
content_type: guidance
status: latest
version_label: "Carbon website source, main, 2026-11-29"
retrieved: 2026-11-29
source_url: https://carbondesignsystem.com/guidelines/carbon-for-ai/
license: public documentation, no open licence stated for the documentation (tier 2)
tags: [carbon, ai, transparency, explainability, ai-label]
---

# Carbon for AI

Notes from the Carbon for AI guidelines page. Firecrawl returned nothing for the live page, so these come from the website's source (`carbon-design-system/carbon-website`, `src/pages/guidelines/carbon-for-ai/index.mdx`).

## Purpose

An extension of Carbon that gives AI in IBM products a distinct look and behavior, so people can tell where AI is present and get an explanation of what it did.

## Principles stated

- Mark every place AI is used, with the AI label and the AI styling. Transparency about AI's presence builds trust; a consistent identity helps people notice and expect it.
- Show how far AI reaches at each level, from a single word to a whole page.
- Fold explanations into the workflow: keep distractions low, and explain only when needed or asked.
- The AI styling is only for identifying AI, never decoration.

## Style

Light as the metaphor: brightness, glow, and gradients mark AI content. New color and style tokens live in the normal Carbon themes; no separate theme. The glow on container edges is kept limited so content contrast stays accessible.

## Explainability

- The AI label is the main signal that AI is present, and the way into explanations.
- First layer: a short explanation in a popover attached to the label, in context. More detail is available beyond it.

## AI label

A component marking AI instances anywhere AI generates content; it doubles as the trigger for the explanation popover. Meant to give one recognizable reference point across products.

## AI variants of components

Core components (checkbox, form, select, data table, modal, tag, date picker, number input, text input, dropdown, radio, tile) have an AI variant with the label embedded. It looks different but works the same.

**Revert:** when a person overrides AI-suggested content, the component switches from the AI variant back to the default. A "revert to AI" control lets them return to the generated value.

## Accessibility

Ask whether people know AI is being used. Mark where it's present and explain where possible. The styles are tested for contrast, and the label component should be used as provided so it stays accessible in light and dark.
