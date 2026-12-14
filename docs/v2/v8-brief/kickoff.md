# Claude Code kickoff — continue the Sistema design exploration

Use the complete `sistema-claude-code-handoff.md` and the companion `sistema-visual-reference-board.html` as one context package. Read the Markdown handoff in full, including Appendices A–D. Open the HTML reference board in a browser if possible. It contains source-linked reference images and explanations. The earlier chat's query-generated thumbnails were not retained as local image binaries; the handoff therefore preserves their visual-search descriptions and the board provides a curated, source-linked reconstruction/supplement.

This is a continuation of a collaborative product and visual-design exploration—not a request to implement a finalized design. Act as my product design partner, design-systems designer, and technical prototyping partner. Preserve the reasoning and revisions captured in the handoff. Do not ask me to repeat decisions or context already documented.

## Start with repository truth

Inspect the current repository and running site before designing or changing anything. Audit the homepage, hero, navigation, goal/workflow routes, MCP and supported-agent setup, workflow definitions, tasks/dependencies, artifact generation, validation and approval semantics, brand tokens/styles, responsive/accessibility conventions, and existing animation/3D technology. Verify all historical observations against current code. Identify what is implemented, partial, aspirational, or outdated. Quote exact brand token names/values. Do not edit production files yet.

## Continue the visual exploration

The settled product direction is Start / Upgrade / Maintain / Library. The hero must remain immediately actionable, with MCP as the default getting-started method and the structured prompt secondary. The central homepage experience should pair:

- A timeline that is both a navigation layer and a sequence of tasks moving the design system forward one step at a time. It must show real work, first-class artifacts (especially design tokens and compiled outputs), validation, human review/approval, dependencies, optional/conditional branches, and meaningful progression.
- A procedural 3D model of the design system itself that makes the scale, structure, relationships, and interconnectedness of what is being created tangible. It is not a decorative scroll animation.

These are two synchronized views of one underlying journey/system-state model. The timeline shows how the system progresses. The environment shows what that progress means. A design system isn't a project; it's a practice.

## Use the visual references as deliberation material

The references are not approved art direction. Review what each contributes:

- Monument Valley: spatial composition, traversable architectural relationships, connected structures, and meaningful state transformations that make a path possible. Do not copy its pastel/fantasy visual style or game art.
- Duolingo: legible progression paths, completed/current/upcoming task states, and next-action clarity. Do not copy mascots, rewards, streaks, cartoon style, or gamification.
- Modular/isometric/primary-color geometric examples: repeatable primitives, grid, interlocking forms, planes, and restrained accent color. Do not copy an unrelated palette or art movement literally.
- Design-system illustrations: layers and relationships among foundations, tokens, components, patterns, documentation, collaboration, and governance.
- Real dashboard/table/form/detail-screen examples: realistic UI contexts make the system tangible and can act as optional pattern testbeds, especially for maintenance. They are not style references and must not imply they are actual Sistema output.

The repository's brand is authoritative: mostly neutral tones with a handful of existing bright primary colors. Inspect actual tokens and styles before specifying color, typography, materials, lighting, or motion.

A modular architectural world is the leading hypothesis, not the approved final answer. Compare at least 2–3 meaningfully different visual grammars, for example architectural progression, system topology/dependency landscape, exploded/layered system model, and/or a hybrid map + environment. Alternatives must differ in how they represent relationships, task progression, artifacts, validation, and cumulative state—not merely in palette or camera angle.

## Prototype, show, and iterate

Do not stop at written recommendations. After the repository audit and concept alternatives, continue into isolated, browser-rendered prototypes. Do not modify the production homepage or workflows until we have reviewed and agreed on a direction.

Prototype a meaningful slice, such as a color-foundation task, including:
- Concrete artifacts: palette/semantic roles, DTCG tokens, theme definitions, compiled CSS or equivalent stack output, and relevant documentation where supported.
- Validation: token/schema/role checks, contrast checks, compilation/build checks, as actually supported or clearly labeled as proposed.
- Human review/approval as a distinct state after artifact production and validation.
- At least one non-success state: failed validation, needs attention, blocked dependency, or changes requested.
- A next task that becomes available only when the defined conditions are met.
- Synchronized interactions: selecting a task focuses the relevant world objects; selecting a world object reveals the task/artifact behind it.

Use the prototype to answer whether the world communicates real interconnectedness, whether the timeline remains scannable while exposing substantive output and validation detail, and whether the experience feels native to the current brand. Iterate with me. Keep a short decision log recording the decision, rationale, alternatives, and unresolved questions.

Once a visual direction is selected, specify the reusable procedural visual system in detail: coordinate/grid rules, camera, primitive geometry, object semantics/relationships, material and exact brand-token mapping, semantic state mapping, composition, deterministic motion, responsive behavior, reduced-motion/no-WebGL fallback, accessibility, and rules for generating/updating scenes from structured journey/task/artifact/validation data. Only after that specification and interaction direction are agreed should production implementation begin.

Preserve foundations as a valid standalone outcome. Components, complex patterns, page examples, and documentation are optional expansions. The “system comes to life” moment is emotionally important and should be made visible, but do not imply every user must go that far. Real complex patterns are particularly valuable as testbeds for maintenance and for showing how stylistic changes affect actual product interfaces.

Start with the repository/brand audit and the first visual concept alternatives. Be proactive and opinionated, show actual work rather than only describing it, and ask only focused questions where my taste or product judgment is genuinely needed. Do not make production changes yet.
