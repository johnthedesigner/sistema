---
title: "Shape architecture"
description: "How corner radius signals personality, how to build a radius scale, and where full rounding fits."
topic: shape
sources:
  - { source: material, url: "https://m3.material.io/styles/shape" }
  - { source: radix, url: "https://www.radix-ui.com/themes/docs/theme/radius" }
  - { source: atlassian, url: "https://atlassian.design/tokens/design-tokens" }
related:
  - guide.visual-language.overview
  - guide.tokens.architecture
last_reviewed: 2026-11-28
---

# Shape architecture

## Where Sistema stands

Shape is mostly corner radius: a dial from sharp to round with little functional meaning, so it's mainly a matter of character. Sistema treats the control radius as a taste choice the person makes in the visual direction, and derives everything else from it by size (`opinion.radius-by-size`, `shape.radius.hierarchy`): small parts less round than controls, panels rounder, floating layers the roundest. A rounded box inside another keeps the corners concentric (`quality.craft.nested-radius`).

---

## Border radius as a personality signal

| Control radius | Tends to read as |
|---|---|
| 0px | Architectural, editorial, deliberately stark |
| 2 to 4px | Crisp |
| 6 to 10px | Balanced; common across current product interfaces, technical ones included |
| 12 to 20px | Soft, friendly |
| Fully round | Playful; common for chips and mobile actions |

These are tendencies, not rules; context changes them. Sharp corners don't make a product more serious, and many precise, technical tools use a moderate radius.

Choose the control radius as a character decision before designing components, then scale everything else from it (`opinion.radius-by-size`): smaller parts less round, containers more, floating layers most. Radius that doesn't follow size, such as a very round button in a square card, looks inconsistent.

---

## Scale approaches

### Named scale (semantic)

Define a small number of named radius tiers and assign components to tiers:

```
none    → 0px
small   → 4px
medium  → 8px
large   → 16px
full    → 9999px (pill)
```

**Why named tiers work:** they limit the vocabulary. A new component picks the tier that matches its purpose, not the value that looks right that day, which makes the scale easy to teach and to check. Material names its corners from none through extra-small to extra-large, plus full ([Material shape](https://m3.material.io/styles/shape)); Atlassian's `radius.*` tokens run from `xsmall` up; Tailwind uses `sm`, `md`, and `lg`.

**How to name tiers:** two conventions work, and the choice is the project's.
- **By role:** `radius-control` for buttons and inputs, `radius-panel` for cards and dialogs, `radius-small` for inline elements, `radius-pill` for chips. Each name says what it's for and survives a change of value.
- **By size:** `sm`, `md`, `lg`, as in the example above and in Tailwind, with each component family assigned a size in DESIGN.md's Shapes section and in each token's `$description`. This fits projects built on Tailwind or shadcn/ui, where components already speak in sizes.

Either way, components follow the level DESIGN.md assigns them, and the hierarchy holds: small parts below controls, controls below panels, floating layers the roundest. The shape play proposes one convention and the person chooses.

### Numeric scale (steps)

A numeric scale of four to six steps (1 through N) where each step is a specific pixel value. Components consume step numbers rather than semantic names.

Works well for library systems where consumers compose freely. Has the same composability tradeoff as numeric type scales: no communication of purpose, but maximum flexibility. More suitable for a component library than a prescriptive product system.

### Global factor

A single theme setting that rescales every component's radius together, as Radix Themes' `radius` setting does (none, small, medium, large, full) ([Radix radius](https://www.radix-ui.com/themes/docs/theme/radius)). One control sets the whole product.

**Tradeoff:** Some components should not round fully even when the system-level setting is `full`. A checkbox should never become a circle (visual confusion with radio buttons); a data table cell should not have individual rounded corners. The global factor approach requires component-level exceptions, which defeats some of its simplicity.

---

## Component consistency

**Components within the same family should share a radius tier.** A button family (filled, outlined, ghost) that mixes 8px, 4px, and 0px radii reads as incoherent. The different variants express emphasis through fill and border, not through shape.

**Size variants of the same component should scale radius proportionally.** A small button and a large button with the same 8px radius will look different: the small button appears more rounded relative to its height. Either scale the radius with the component size (small: 4px, large: 8px) or accept that the larger variant will look more subtle.

**Surface containers (cards, panels, modals) usually warrant a higher-radius tier than small interactive elements.** A large container with the same radius as a chip looks proportionally different. Cards typically warrant medium-to-large radius; small badges and chips use small-to-medium.

**The exception: data components.** Tables, grids, code blocks, and data lists are typically `none` or `small` regardless of the system's overall personality. Sharp edges communicate structure and precision in data contexts even in an otherwise rounded system.

---

## The pill (full radius): using sparingly vs. as a default

**Used sparingly:** Pill shapes are high-emphasis signals. They draw the eye. When used selectively: primary action buttons, badges, tag pills: they indicate "this is important and interactive." When overused, the signal disappears.

**As a system default:** some systems make full rounding the default for actions. Material's buttons and FABs are fully round, and many mobile and consumer products follow. It feels consistent and approachable, but the pill no longer marks anything special.

**The middle path:** Use pill shapes for badges, tags, and selection chips (where the pill shape is the category convention); use moderate radius for interactive buttons and inputs; use larger-but-not-full radius for prominent CTAs.

**Never full-radius:** Data table cells, code blocks, image containers (distorts the image crop), and form fields in dense layouts.

---

## Failure modes

- **Radius chosen per component** by eye, so no two cards match.
- **A round button in a square card,** or the reverse: radius that ignores size.
- **Nested corners that don't line up:** the same radius inside and out, so the gap looks pinched at the corners.
- **Full rounding on fields in a dense form,** which wastes space and blurs field edges.
- **A checkbox that turns into a circle** under a global "full" setting, and reads as a radio button.

## Checking the work

- Every radius in the code is a token.
- Small parts are less round than controls, controls less than panels, and floating layers the roundest.
- Nested rounded boxes keep concentric corners.
- Checkboxes, table cells, and code blocks stay square or nearly so.
