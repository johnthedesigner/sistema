---
title: "Motion architecture"
description: "Easing, duration, and motion tokens, with reduced motion handled from the start."
topic: motion
sources:
  - { source: carbon, url: "https://carbondesignsystem.com/elements/motion/overview/" }
  - { source: kowalski-animation, url: "https://emilkowal.ski/ui/great-animations" }
  - { source: ant-design, url: "https://ant.design/docs/react/customize-theme" }
  - { source: atlassian, url: "https://atlassian.design/tokens/design-tokens" }
related:
  - guide.tokens.architecture
  - guide.accessibility.floor
last_reviewed: 2026-11-28
---

# Motion architecture

## Where Sistema stands

Motion shows that something changed and where it went. Done well, people notice the interface responding, not the animation. Sistema's defaults:

- **Short and quiet by default** (`opinion.short-motion`): ease-out on state changes and floating layers, and little else.
- **Reduced motion from the start** (`accessibility.reduced-motion`): nothing depends on movement, and the reduced mode keeps fades and drops movement.
- **Named tokens** for easing and duration, so every animation shares the same feel.

How much motion a product uses beyond that is its choice: a data tool needs very little, a consumer app or a marketing page may want more.

## Reduced motion

Every animation respects `prefers-reduced-motion`. People turn motion off because it can cause nausea, dizziness, or distraction, including people with vestibular disorders, and the setting is theirs to make.

**Nothing essential may depend on motion.** If a screen can't be understood or used with animation off, the motion is carrying information it shouldn't. Use it to show a change that's also visible without it.

**Reduced doesn't have to mean none.** A short fade still shows that something appeared, without movement across the screen. Emil Kowalski recommends this split: keep opacity changes and drop movement ([Great animations](https://emilkowal.ski/ui/great-animations)). Sistema's reduced-motion mode does the same: movement becomes a fade, and decorative motion goes.

A global fallback, for anything not handled one by one:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Some libraries also offer a switch that turns all motion off (Ant Design's `motion` token, for example). It helps in tests, but it doesn't replace respecting the person's own setting.

## Easing

Each curve suits a kind of movement:

| Curve | Movement | Why |
|---|---|---|
| Ease-out (fast, then settles) | Something appearing or entering | It responds at once and settles into place; the usual curve for interface feedback |
| Ease-in (slow, then fast) | Something leaving | It gets out of the way quickly at the end |
| Ease-in-out | Something moving within the view | Neither arriving nor leaving, so it starts and ends gently |
| Linear | Progress, loops, and some fades | Acceleration would look artificial |

Name them as tokens by job (`motion.easing.enter`, `exit`, `move`) rather than writing curves in components. The exact curves are a matter of feel. Carbon publishes two sets, a quicker productive set and a more pronounced expressive one, for example entrance curves of `cubic-bezier(0, 0, 0.38, 0.9)` and `cubic-bezier(0, 0, 0.3, 1)` ([Carbon motion](https://carbondesignsystem.com/elements/motion/overview/)). Choose curves that feel right at the product's durations, and use them everywhere.

## Duration

**Duration grows with distance and size.** A small change is quick; a panel crossing the screen takes longer. Carbon builds its durations this way, on a non-linear scale, so motion feels equally paced at every size. A long duration on a small movement feels sluggish.

**Keep interface motion fast.** Feedback that responds to input should feel immediate; slow motion makes the whole interface feel slow. Kowalski keeps most interface animation under about 300ms. A typical set of steps:

| Movement | Range |
|---|---|
| A change in place: a checkbox, a toggle, a hover | About 100ms |
| A small move or reveal: a menu, a tooltip | About 150 to 250ms |
| A large move: a panel, a drawer, a dialog | About 250 to 400ms |
| Dimming the page behind a dialog | Longer is fine; nothing waits on it |

Treat these as a starting point. No standard sets them, so the product's own feel decides.

**Make it interruptible.** If the person acts again mid-animation, the interface should follow at once. CSS transitions can reverse midway; keyframe animations can't.

**Animate `transform` and `opacity`.** They stay smooth when the page is busy; animating size or position by layout properties stutters.

## How much motion

Decide where the product sits before building more than the basics. Carbon draws the line as **productive** motion, efficient and out of the way, used for most interactions, and **expressive** motion, more visible, kept for occasional important moments so it stands out ([Carbon motion](https://carbondesignsystem.com/elements/motion/overview/)).

Every product needs the productive basics:

- State changes: selected, pressed, loading
- Menus, tooltips, and dialogs appearing and leaving
- Content replacing a loading placeholder

A product that uses motion for character adds, sparingly:

- Staggered entrances for a list or a page
- Continuity between pages, where an element carries across
- A small reaction to a real success

In the reduced-motion mode, the expressive layer goes entirely, and the basics become fades.

Never animate something people do many times a day from the keyboard, such as opening a command menu: the animation stops being feedback and becomes a wait. Kowalski makes this point too.

## Motion tokens

A small set covers most products:

```css
/* Easing, by job */
--motion-easing-enter: <ease-out curve>;
--motion-easing-exit:  <ease-in curve>;
--motion-easing-move:  <ease-in-out curve>;

/* Duration, by size of change */
--motion-duration-fast:     <about 100ms>;
--motion-duration-moderate: <about 200ms>;
--motion-duration-slow:     <about 300ms>;

/* Pairs for common patterns */
--motion-enter: var(--motion-duration-moderate) var(--motion-easing-enter);
--motion-exit:  var(--motion-duration-fast) var(--motion-easing-exit);
```

Components use the pairs by default and the separate tokens when they need something else. Atlassian, Carbon, and Ant Design all ship motion as tokens in their token sets. The reduced-motion mode is a mode like any other: it overrides these tokens rather than adding checks in every component (the tokens guide covers modes).

## Failure modes

- **Motion that carries meaning,** so the screen makes no sense with it off.
- **Slow feedback:** a 400ms fade on every hover.
- **A different curve and duration in each component.**
- **Animating layout properties,** so motion stutters on a busy page.
- **Expressive motion everywhere,** so nothing stands out.

## Checking the work

- Turn on reduced motion in the operating system: nothing moves across the screen, fades remain, and every task still works.
- Every transition uses a motion token.
- Feedback on input feels immediate.
- Animations reverse cleanly when interrupted.
