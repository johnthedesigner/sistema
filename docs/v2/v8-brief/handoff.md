# Sistema — Product Direction & Build Handoff

**Purpose:** Transfer the product, information-architecture, interaction, and visual-system decisions from the prior design discussion into a Claude Code session without losing nuance.

**How to use this document:** Start a Claude Code session in the Sistema repository and provide this document plus the companion `sistema-visual-reference-board.html`. Read the visual board in a browser if possible; its images are external references. Appendix A also preserves the original image-search directions and describes what each visual was meant to contribute if the thumbnails do not load. Then use the kickoff instruction at the end. Treat this as the product brief and design-deliberation record—not as permission to implement every exploratory idea literally. First inspect the current repository and map the brief to what already exists.

---

## 0. The assignment in one paragraph

Evolve Sistema's website and product narrative around three user goals—**Start a design system, Upgrade a design system, and Maintain a design system**—while keeping the hero immediately actionable and making **MCP connection the default getting-started path** (with a structured prompt as the secondary option). The main explanatory experience should pair a **task-based, navigable lifecycle timeline** with a **procedurally constructed WebGL model of a living design system**. The timeline shows the sequence of work that moves the system forward, including concrete artifacts, validation, review, approval, dependencies, and optional branches. The 3D environment shows the scale, structure, and interconnectedness of the resulting design system. These are two synchronized views of one underlying journey and system state—not a timeline plus a decorative animation. All visual design must be grounded in the brand styles and tokens already present in the repository: predominantly neutral tones with a restrained set of bright primary colors.

## 1. Product thesis and positioning

### 1.1 The central idea

> **A design system isn't a project. It's a practice.**

Sistema helps teams create, operate, and govern design systems throughout the life of a product. It works with coding agents in the user's repository, helps the team make and record design decisions, produces implementation artifacts, and supports review and validation.

The desired top-level narrative is:

> **Create, improve, and evolve your design system with an AI agent that works in your codebase.**

An expanded version for use where more explanation is useful:

> Sistema works with your coding agent to establish design foundations, improve existing systems, and maintain quality over time. Your decisions stay documented, your implementation stays in your repository, and you stay in control.

### 1.2 Three user goals

These are the primary product entry points and the primary organizing principle for the website:

1. **Start a design system** — establish coherent foundations, capture design decisions, and optionally build out components, patterns, examples, and documentation.
2. **Upgrade a design system** — understand what already exists, audit it, prioritize improvements, modernize or fill gaps, and validate the changes.
3. **Maintain a design system** — review system health, govern changes, detect drift, validate implementation, preserve decisions, and plan the next iteration.

They are **three entry points based on the user's current situation**, not three mandatory steps that every user must complete in order. A team may start from scratch, enter through an audit, or come directly for ongoing maintenance.

Useful shorthand for the character of each journey:

- Start = **Construct**.
- Upgrade = **Transform**.
- Maintain = **Evolve**.

### 1.3 Creation, operation, and governance

This is a useful secondary framework for explaining the broader product:

- **Creation:** establish foundations and build the system.
- **Operation:** apply the system to real product work and build usable components/patterns.
- **Governance:** maintain quality, manage decisions and changes, and guide evolution.

Do not substitute these terms for the three user goals in the primary navigation. They describe the product's broader capability model; Start / Upgrade / Maintain are the clearest user-facing entry points.

### 1.4 What Sistema is not

Do not frame Sistema merely as a prompt library, a one-time design-system generator, or a collection of disconnected tools. Those are mechanisms/capabilities. The user-facing value is helping a team establish and operate a design system as an ongoing practice.

---

## 1A. Strategic context from the prior product review

This redesign is informed by a broader evaluation of Sistema as both a resource for product designers and a potential long-term product. Preserve the following strategic context, while verifying all current details against the live repository before making claims.

### The opportunity is broader than initial design-system creation

The strongest long-term product opportunity identified in the prior review was to make **design-system operation and governance** a first-class part of the proposition. A design system has an initial creation phase, but it also needs to be used, reviewed, maintained, and evolved as the product changes. This recurring work is a more compelling reason to return to Sistema than a one-time generation workflow.

The intended positioning therefore spans the lifecycle: **Start / Upgrade / Maintain**, supported by the broader capabilities of **Creation / Operation / Governance**. Governance should not be treated as a miscellaneous advanced feature set or a small footer message. It is a central part of the product's long-term value. At the same time, do not imply that every user needs the same depth of governance or a fully built component/pattern library.

### Existing product structure provides a starting point

A prior review of the site/repository found existing workflow concepts corresponding roughly to: Start, Audit, Build Patterns, and Update. Their conceptual mapping is:

- Start → primarily **Start**, with foundations as a useful independent outcome.
- Audit → a major entry route into **Upgrade**, and also a recurring activity within **Maintain**.
- Build Patterns → optional expansion from foundations into components, page examples, and documentation; relevant to Start and Upgrade.
- Update → the basis for **Maintain**, including recurring reviews, audits, additions, migrations, documentation, and iteration planning.

A prior homepage snapshot showed a substantial technical library (27 plays, 4 workflows, 18 guides, 33 opinions, 70 rules, and 7 tools). These counts are historical observations, not promises about the current site. Recheck current content and structure. The strategic point is that the existing technical depth is useful, but users should encounter it in the context of their goal rather than having to understand the whole catalog first.

### Prior competitive-context correction

Do not treat every related tool or integration as a direct competitor:

- **Figma MCP** was identified as an integration/dependency that Sistema can use, not a direct competitor to Sistema.
- **Impeccable** was considered a closer adjacent reference because it offers broadly applicable guidance intended to improve AI-generated design and implementation quality.
- **Carbon MCP** was understood as specific to an established design-system library, rather than a direct equivalent to a general-purpose system-creation and governance product.

This context is for strategic understanding; don't add competitor comparisons to the homepage unless there is a clear user need. Revalidate the landscape before publishing competitive claims.

### Trust, privacy, and technical claims matter to the audience

The prior technical review raised an important trust consideration: teams may be cautious about sending design-system inputs or project context to hosted services, even when repository source code is not transmitted. The previous code/policy inspection suggested that anonymous telemetry included some raw design inputs (such as palette seeds and foreground/background color pairs), along with pseudonymous project/session correlation and coarse location/user-agent data. That inspection also noted that the privacy disclosure and implementation should be compared carefully. These findings may have changed; **reinspect the current policy and code before repeating them or making any public claim**.

The prior review also distinguished documented API/MCP architecture from runtime verification. The architecture and schemas appeared thoughtfully documented, but a complete live MCP/API runtime test had not been performed in that review. Do not claim runtime reliability, security assurance, or enterprise readiness merely because the source looks well structured.

For this redesign, the practical implications are:

- Keep privacy and security information easy to find from technical/setup contexts.
- Avoid unsupported statements such as “your data never leaves your machine” unless verified for the relevant workflow.
- Make the repository-first and user-approval model clear, but don't confuse it with a guarantee that no data is transmitted.
- Treat privacy, security, and validation claims as evidence-backed product content, not generic trust slogans.

---

## 2. Decisions that should be treated as settled

These are the strongest decisions from the discussion. Preserve them unless repository evidence reveals a material contradiction; if so, report the conflict rather than silently changing direction.

### 2.1 Information architecture and navigation

Primary navigation should foreground the three goals:

- **Start**
- **Upgrade**
- **Maintain**
- **Library**

The Library is where the more technical reference material belongs: workflows, plays, rules, guides, opinions, and tools. The detailed technical content is valuable and should not be deleted or flattened. It should become easier to discover contextually from the goal-oriented experiences.

Supporting destinations can include How it works, MCP/agent setup, privacy, and security, but these should not compete with the three primary goals.

### 2.2 Hero: MCP first, prompt second

The homepage hero must remain immediately actionable. Do **not** replace the existing practical starter experience with a purely marketing-oriented set of cards.

The hero should:

- Lead with the positioning and the three goals.
- Let the user select **Start**, **Upgrade**, or **Maintain**.
- Keep the existing MCP starter/connection flow central and make **MCP the default selected method**.
- Put the structured starter prompt behind a secondary option/tab/toggle.
- Make the selected goal influence the relevant first action or starter instructions so that the user does not have to make the same choice twice.
- Preserve agent-specific setup guidance. A server URL alone is not necessarily a complete setup instruction for every client.

The previous default was prompt-first, with MCP behind a click. The intended change is explicitly to reverse that: **MCP first by default; structured prompt as secondary.**

Do not invent or hardcode a new MCP endpoint or agent configuration. Inspect and reuse the current connection flow, supported client instructions, and current server details from the repository.

### 2.3 Homepage should tell one concise story

Avoid splitting the same story into many adjacent sections that repeat the three goals, explain the lifecycle, list capabilities, enumerate artifacts, and describe how the product works. The preferred structure is concise:

1. **Action-oriented hero** — positioning, goal selector, MCP-first starter.
2. **Lifecycle experience** — the central visual narrative combining the task timeline and the evolving 3D system model. This should absorb much of what would otherwise be separate “how it works,” “what it does,” “what you get,” and “capabilities” sections.
3. **The system comes to life** — show the tangible result: foundations, tokens, components, representative interfaces, and documentation. This can be a culminating moment within or immediately after the lifecycle experience, not necessarily a large disconnected section.
4. **Ongoing practice** — reinforce that the system continues to be reviewed, validated, governed, and evolved. This should make ongoing value clear without becoming a long feature list.

A small supporting statement can communicate the shared mechanics: **Works in your repository · Guided by your agent · Reviewed by you · Validated with tools.**

### 2.4 Goal pages should be action-first

Each of the three goal pages should begin with an interactive getting-started module, not a long explanation. Reuse the same MCP-first pattern as the homepage, with the correct goal preselected and relevant setup/instructions immediately available.

Below that, use a consistent page structure:

1. User situation/problem.
2. Desired outcome.
3. Getting-started interaction (at or near the top; MCP default).
4. Journey/work sequence, including artifacts and validation.
5. What the user will have at the end.
6. Relevant examples and deeper technical references.

### 2.5 Foundations are a complete, valuable outcome

Do not imply that every user must build a full component library, page-pattern collection, or documentation site. Users may only need to establish or improve foundations.

Think of three levels of possible outcome:

- **Foundations:** design direction, decisions, standards, tokens, themes, and validated implementation foundations. This can be a standalone valuable outcome.
- **System:** reusable components, variants, and usage guidance. An optional expansion.
- **Product patterns:** composed workflows and representative interfaces built from the system. An advanced or context-dependent expansion.

### 2.6 Complex product patterns are valuable, but not mandatory

Real, complex UI patterns are a strong capability to explore, especially for maintenance/governance and for demonstrating the effect of stylistic changes across actual product interfaces. But do not make them sound mandatory for every user or imply that a foundations-only user has an incomplete result.

They are especially useful as:

- A testbed for seeing how changes to tokens, typography, density, color, etc. affect actual screens.
- A way to validate that components and foundations work together in realistic contexts.
- A recurring governance artifact for mature systems.

### 2.7 The visual experience must be brand-faithful

Use the current brand styling in the repository as the source of truth. The known high-level constraint is **mostly neutral tones with a handful of bright primary colors**. Do not invent a new palette, typography system, or brand language for the visualization. Inspect the actual tokens, CSS variables, fonts, and visual patterns before designing it.

Monument Valley is a reference for **spatial composition, progression, architectural transformation, and interconnected paths**—not a request to copy its art direction, colors, characters, or game UI. Duolingo is a reference for **clear progressive path navigation and visible advancement**—not a request to gamify the experience with points, streaks, badges, cartoon mascots, or rewards.

---

## 3. The core experience: two synchronized views of one evolving system

This is the most important design decision in the discussion.

> **The timeline shows how the system progresses. The environment shows what that progress means.**

The timeline is both:

- A **navigation layer** through the journey.
- A **sequence of tasks** that moves the design system forward one step at a time.

The WebGL environment is not a decorative background or an illustration of a generic workflow. It is a visual model of the design system itself: its foundations, artifacts, structures, dependencies, connections, and overall coherence.

They should be driven by one underlying model, not authored as two unrelated experiences.

### 3.1 Timeline responsibilities

The timeline must make the work and its progression understandable. It should expose, at the right level of detail:

- What task is being performed.
- Why it matters.
- What the agent/designer does.
- What concrete outputs are produced or changed.
- How those outputs are validated.
- Where human review or approval is needed.
- What the task depends on and what it unlocks.
- Whether the task is mandatory, optional, conditional, or skippable when the relevant work already exists.

Do not reduce the timeline to broad marketing phases like “Understand,” “Define,” “Build,” “Maintain.” These can be phase labels, but they are not sufficient as task content. The timeline must not understate the actual outputs. **Design tokens, compiled styles, documentation, components, reports, and validation results are first-class deliverables—not secondary decorations.**

### 3.2 A useful hierarchy

Use three nested levels:

- **Phase:** a major portion of the journey, e.g. Project context, Foundations, Components and patterns, Ongoing governance.
- **Task:** a concrete unit of work, e.g. Define the color system, Compile design tokens, Audit component usage.
- **Checkpoint:** a result or condition within a task, e.g. token files generated, contrast check passed, designer approved.

The timeline should show the phase and task sequence clearly. A selected task can expand to show its outputs, validations, decision points, and next steps. Avoid putting every low-level tool invocation on the main path.

### 3.3 Every meaningful task has four dimensions

Treat these as equally important parts of the task model:

1. **Work** — what the agent and designer do.
2. **Artifacts** — what is created, changed, or documented.
3. **Validation** — how the result is checked, reviewed, and approved.
4. **Progression** — dependencies, unlocks, and what can happen next.

Example: “Establish the color system” is not complete merely because a palette was generated. It may produce palette values, semantic color roles, DTCG tokens, theme definitions, and compiled CSS. It may require contrast checks, schema/role validation, compilation, visual review, and human approval. Only then should dependent work be represented as unlocked.

### 3.4 Do not conflate production, validation, and approval

These are different states:

- An artifact can be **produced** but not yet validated.
- A validation can **pass** while the artifact still awaits human review.
- A task can be **validated** but not yet **approved**.
- A task may be blocked or need attention even if some outputs already exist.

Model task progress, artifact status, validation status, and approval status separately where necessary. Do not compress all of these into a single vague “complete” badge.

Suggested conceptual state dimensions (adapt to actual workflow semantics):

- Task: locked / ready / in progress / completed / skipped / blocked.
- Artifact: planned / generated / updated / deprecated.
- Validation: not run / pending / passed / failed / not applicable.
- Approval: not required / awaiting review / approved / changes requested.

Only show states that can be grounded in the actual workflow or clearly label them as illustrative.

### 3.5 The timeline is not necessarily linear

The primary path should feel clear and progressive, but the underlying journey has:

- Optional activities (e.g. Figma setup, voice/tone, page examples, documentation depending on the goal and needs).
- Conditional work triggered by an audit or project assessment.
- Branches that allow a user to stop after a useful outcome.
- Existing artifacts that may be reused or cause tasks to be skipped.
- Approval gates.
- Repeatable loops, especially in Maintain.

Represent the main path cleanly and reveal branches contextually. Do not force every user through every play.

---

## 4. Goal-specific journey content

The following is a product-level journey model, not a claim that every listed step is currently implemented exactly this way. Map it against the actual workflows in the repository and distinguish implemented capability from proposed capability.

### 4.1 Start — Construct

**User intent:** “I have a product and need to establish a coherent design system.”

A plausible progression:

#### Phase A — Understand the project

**Task: Assess the project**

- Work: inspect the application, stack, existing UI, styling conventions, and constraints; ask only for important missing context.
- Artifacts: project assessment/state, recorded initial decisions, relevant agent guidance. Existing project-state files may include `sistema.json`, `DECISIONS.md`, and `AGENTS.md`; verify exact current behavior and naming.
- Validation/review: distinguish observed facts from inferred assumptions; get confirmation on material assumptions before treating them as decisions.
- Progression: establish context for visual direction.

#### Phase B — Define visual direction

**Task: Explore and approve a visual direction**

- Work: present a small number of meaningful, comparable visual approaches; establish the design character and principles.
- Artifacts: approved direction, visual reference/specimen, design rationale.
- Validation/review: show actual visual options; make clear which examples are generic specimens vs. actual product UI; obtain approval.
- Progression: use the accepted direction as the basis for foundations.

**Task: Capture design principles**

- Work: translate the direction and constraints into durable design guidance.
- Artifacts: `DESIGN.md` or current equivalent; optional voice/tone document where useful.
- Validation/review: review principles, provisional decisions, and unresolved areas.

#### Phase C — Establish and encode foundations

Do not hide all foundations behind one vague “create tokens” step. These are meaningful outputs and should be surfaced explicitly.

Potential tasks:

- Define the color system.
- Define typography and type scale.
- Define spacing and density.
- Define shape, borders, elevation, and other relevant foundations.
- Define theme/mode behavior where in scope.
- Compile design tokens and connect them to the application stack.

**Artifacts may include:**

- DTCG-compatible source token files.
- Semantic color roles and theme definitions.
- Typography, spacing, shape, and other token groups.
- Compiled CSS/custom properties or stack-specific output.
- Style Dictionary or equivalent build configuration where appropriate.
- Design documentation and decision records.
- Review artifacts such as a token/contrast report.

**Validation and approval may include:**

- Token format/schema validation.
- Required semantic-role coverage.
- Contrast checks and theme checks.
- Token compilation/build checks.
- Human review of the system and generated output.

Be precise about which checks are supported today. Do not advertise a validation that the implementation does not actually perform.

#### Phase D — Optional expansion: make the system tangible

**Task: Build core components**

- Artifacts: reusable component implementations, component showcase, API/variant definitions, usage notes.
- Validation: accessibility checks, visible focus, semantics/keyboard behavior, build validation, human review.

**Task: Build representative page examples/patterns** (optional)

- Artifacts: real examples assembled from the system; screenshots across relevant breakpoints/themes; reusable product patterns where justified.
- Validation: ensure examples actually use the components/tokens; inspect visual consistency and responsive behavior.

**Task: Create documentation** (optional)

- Artifacts: component/foundation docs, reference site or Storybook integration where appropriate.
- Validation: examples are real and current; guidance aligns with implementation.

**Key messaging:** Foundations are already a legitimate result. Components, patterns, examples, and docs are ways to extend the value, not mandatory prerequisites for calling the foundations useful.

### 4.2 Upgrade — Transform

**User intent:** “I have something already. Help me understand its condition and improve it without needlessly starting over.”

A plausible progression:

#### Phase A — Understand and audit

- Assess the project and existing design-system artifacts.
- Inspect tokens, themes, component usage, accessibility, documentation, implementation conventions, and relevant visual output where possible.
- Produce an audit report that distinguishes issues, risks, gaps, strengths, and uncertain findings.

**Artifacts:** assessment, audit report, findings grouped by impact/category, evidence/references, proposed priorities.

**Validation/review:** verify that findings are grounded in repository evidence; allow the user to review and choose what to address.

#### Phase B — Choose the upgrade path

The user should be able to:

- Stop after receiving the audit/report.
- Adopt or align an existing system with Sistema's state/structure where supported.
- Fix selected findings.
- Improve foundations without rebuilding the entire system.
- Expand missing components, patterns, themes, or documentation.

Do not force a full Start workflow on someone who only needs a focused improvement.

#### Phase C — Improve and validate

Possible work includes:

- Refine design direction or principles.
- Migrate or rationalize tokens and semantic roles.
- Improve typography, spacing, color, modes, or theme support.
- Add missing components/patterns.
- Correct accessibility or implementation drift.
- Improve documentation and decision records.
- Update Figma integration where relevant and explicitly approved.

**Artifacts:** updated tokens/source files, component changes, migration plan/report, revised docs/decisions, visual comparisons, validation results.

**Validation/review:** validate each affected layer and show exactly what changed, what passed, what did not, and what remains for review.

#### Phase D — Establish ongoing practice

Turn the audit and upgrade into a baseline for future health checks and iteration planning. Make the transition to Maintain feel natural, not like a separate product.

### 4.3 Maintain — Evolve

**User intent:** “We have a system. Help us keep it healthy, useful, consistent, and capable of evolving.”

This is strategically important because it makes Sistema's value recurring. Maintenance is not a miscellaneous collection of advanced tools; it is a core user goal and product proposition.

Use the governance loop:

1. **Observe** — inspect the repository and system for drift, gaps, regressions, and changes.
2. **Evaluate** — compare implementation and proposals with approved decisions and standards.
3. **Prioritize** — decide what matters and plan the next iteration.
4. **Change** — make approved changes to tokens, themes, components, patterns, docs, or integrations.
5. **Validate** — rerun relevant checks, review results, record decisions, and repeat.

Potential recurring tasks:

- Audit token usage and hard-coded values.
- Audit components and accessibility.
- Review a proposed component or pattern.
- Add a component or variant.
- Add/update a theme or mode.
- Migrate colors or tokens.
- Update Figma variables where relevant.
- Review and revise design decisions.
- Update component/foundation documentation.
- Build or refresh representative pages.
- Plan the next iteration.

**Artifacts:** health/audit reports, findings, approved change plans, diffs, revised tokens/components/docs, decision history, validation reports, next-iteration plan.

**Validation/review:** show changes and consequences, validate affected areas, record approvals and exceptions, preserve history.

Longer-term product possibilities (do not imply they exist unless verified): recurring scheduled audits, CI/PR checks, drift monitoring, change proposals, team-level ownership/approval workflows, longitudinal system health, and richer visual regression/evaluation.

---

## 5. The procedural 3D environment: “the living design system”

### 5.1 Core concept

The current leading hypothesis is a **modular architectural world** that represents the design system itself. It is progressively constructed, refined, connected, and maintained as work progresses. Treat this as a strong concept to develop and test—not a final art direction that has already been approved. Claude Code should explore alternative visual grammars that preserve the core idea and brand constraints, then compare them before settling the detailed visual system.

The intended feeling is to communicate:

> **The scale and interconnectedness of what you're creating.**

It should help users understand that a design system is not a flat list of tokens or a pile of components. It is a structured set of foundations and relationships that support increasingly complex product experiences.

The scene should be generated procedurally from a data model. It is not a set of hand-authored illustrations, a stock image collage, or a purely decorative animation.

### 5.2 Visual references and what to borrow

**Monument Valley** is the key visual/interaction reference for:

- Spatial composition.
- Architectural forms and modular structures.
- A traversable path through a world.
- Meaningful sequential transformations.
- Connecting previously separate elements.
- Discrete visual states that move the user forward.

**Duolingo's path experience** is the reference for:

- Clear progression.
- A legible sequence of tasks/milestones.
- Navigable nodes and visible next steps.
- The sense of moving forward through a structured journey.

Do not copy their literal art direction or gamification. No mascot, points, streaks, cartoon reward language, or generic game UI. Translate the principles into Sistema's existing neutral/bright-accent brand language.

### 5.3 Scene semantics: objects should mean something

Create a limited, coherent vocabulary of procedural primitives. Candidate mapping:

| Primitive | Semantic role | Possible visual expression |
|---|---|---|
| Plane / platform | Foundation or base layer | Flat structural surface |
| Grid | System structure / modularity | Repeated grid or aligned planes |
| Block / module | Token or individual value | Small geometric unit |
| Cluster | Token family or related values | Organized group of units |
| Assembly | Component | Several modules combined into a reusable unit |
| Structure | Pattern / composed workflow | Connected component assemblies |
| Environment | Page / product interface | Larger coherent composition |
| Path | Journey / dependency | Route through the environment |
| Gate / threshold | Validation checkpoint | Bridge, portal, threshold, or inspection point |
| Anchor | Approved decision / stable foundation | Fixed or integrated structural element |
| Branch | Optional/conditional work | Alternate route or extension |
| Link / connector | Dependency / relationship | Physical bridge, alignment, or connection |

This is a starting vocabulary, not a rigid prescription. Test whether the mappings communicate without requiring a long legend. Avoid arbitrary mappings that look attractive but cannot be understood.

### 5.4 Candidate representations of design-system concepts

Explore how the actual design-system concepts can be expressed geometrically:

- **Color:** tonal families, stacked swatches, or organized clusters of color modules.
- **Typography:** hierarchy, scale, rhythm, and type specimens represented through proportion, repetition, or integrated typographic plates. Do not reduce typography to arbitrary towers if the metaphor becomes unclear.
- **Spacing/density:** measurable gaps and intervals between modules/structures.
- **Shape:** geometry and edge language of the primitives themselves.
- **Elevation/surfaces:** layering and material relationships.
- **Tokens:** atomic units and organized families.
- **Components:** repeatable assemblies of modules.
- **Patterns:** larger connected systems of components.
- **Pages/interfaces:** complete environments composed from patterns.
- **Decisions:** anchors or stable structural relationships.
- **Validation:** gates/checkpoints that alter the state of a structure.

Not every concept needs an elaborate 3D metaphor. Spatial legibility and visual coherence are more important than literal representation of every token category.

### 5.5 Camera, grid, composition, and geometry

Initial direction to explore:

- Fixed isometric or near-isometric camera; orthographic projection is preferred as a starting point to avoid perspective distortion.
- Consistent modular coordinate grid.
- Consistent scale and recognizable object proportions.
- Limited number of vertical levels and geometric primitives.
- Controlled occlusion and clear spatial separation.
- Composition should support both overview and focused close-up states.
- Camera motion should be deliberate and tied to selected tasks, not continuously drifting.

The Monument Valley influence should come from carefully composed relationships, paths, and transformations—not a need to reproduce optical illusions. Use unusual spatial connections only where they improve the metaphor.

### 5.6 Material and color rules

The repo's current brand tokens are the source of truth. Inspect the actual values and roles first.

High-level treatment:

- Neutral tones do most of the structural work.
- Bright primary brand colors are restrained accents with semantic purpose.
- Semantic status colors should use existing product roles/tokens when available.
- Avoid a rainbow scene or arbitrary per-object colors.
- Avoid gradients, glows, textures, and shadows unless they are consistent with the current brand language.
- Provide sufficient contrast between adjacent structures while preserving a quiet overall composition.

Potential semantic uses (only after mapping to real repo tokens): active/selected, newly created, pending, validated/approved, and needs attention. Do not assume blue/yellow/green values; inspect the current token system and assign roles based on it.

### 5.7 The world must represent cumulative state

The environment should not reset and redraw an unrelated picture at every scroll step. It should retain the consequences of prior work.

Examples:

- A foundation platform is established.
- A token family is assembled on it.
- Validated token families become stable/connected.
- Component assemblies use the previously established modules.
- Patterns connect components.
- A page/environment uses the patterns.
- An audit highlights a drifted or disconnected part.
- An approved repair reconnects or restructures the affected area.

**The objective is not simply to make the world bigger. It is to make it more coherent.**

An Upgrade journey may consolidate or replace existing structures. A Maintain journey may inspect, repair, remove obsolete modules, or integrate new parts. The scene must support refinement and pruning, not only additive growth.

### 5.8 State changes and motion

Motion should communicate meaningful work and state changes, not provide ambient decoration.

Candidate event-to-motion mapping:

| Event | Possible transformation |
|---|---|
| Foundation created | Platform/grid emerges |
| Token family produced | Modules assemble into a cluster |
| Token validation passes | Cluster becomes integrated/stable |
| Validation fails | A structure remains unresolved or visibly flagged |
| Human approves | Structure becomes anchored/locked into the larger system |
| Component created | Modules assemble into reusable form |
| Pattern created | Multiple assemblies connect |
| Audit identifies drift | A component/connection is highlighted or visually offset |
| Change approved | Updated structure integrates into the environment |
| Obsolete token/component removed | Structure is removed or reconfigured, leaving a coherent result |

Do not make failed validation look like successful completion. Do not imply human approval when only automated checks have passed.

Use state-driven animation with deterministic start/end states. Avoid endless motion. Respect `prefers-reduced-motion`, pause expensive rendering when offscreen, and provide a non-WebGL fallback.

---

## 6. How the timeline and environment work together

### 6.1 Core interaction contract

They are synchronized views of the same journey and scene data:

- Selecting a timeline task focuses/highlights the corresponding world objects and, where useful, moves the camera to that area.
- Scrolling through the timeline advances the narrative and triggers the corresponding scene transformation/state.
- Selecting a world object reveals its related task, artifact, or decision.
- Completing work updates the corresponding scene objects.
- Validation changes object/checkpoint state.
- Approval changes the approved/stable state.
- Users can navigate in both directions: task → artifact/world object, or object → task/artifact.
- Previously constructed parts remain visible so the user can perceive cumulative structure and dependencies.

### 6.2 Preferred layout concept

Explore a hybrid composition:

- The **timeline is the precise, readable navigation/content layer**.
- The **3D environment is the large visual anchor**.
- As the user scrolls through task content, the scene remains visible/persistent where layout permits, and changes focus/state in sync.
- The selected task content explains the work, artifacts, validation, and progression.

A sticky scene alongside scrolling task content is a promising starting point, but verify it against the current site's layout, responsiveness, and performance. It is not yet a locked pixel-level layout.

Do not make the 3D world the only way to navigate or understand the content. The timeline and text must remain legible and usable without WebGL.

### 6.3 The scene and timeline should not compete

- Timeline = sequence, task, progress, outputs, validations, decisions, next step.
- Environment = relationships, scale, structure, cumulative state, transformation.

The timeline should not be hidden inside the 3D scene. The scene should not become a static thumbnail next to a generic checklist. Their different roles are what make the combination valuable.

---

## 7. Goal journeys as alternate paths through a shared world

Use the same procedural visual language for all three goals, but vary the starting state, selected task path, and transformations.

### Start — Construct

The world begins with little or no system structure. It gains foundations, tokens, then optional components, patterns, and interface examples.

### Upgrade — Transform

The world begins partially built. Existing structures are inspected. Some are preserved, some are repaired, some are reorganized, and missing structures are added. The visualization should show continuity with the existing system rather than imply a total rebuild.

### Maintain — Evolve

The world is already coherent and populated. The task path emphasizes observation, review, validation, prioritization, controlled changes, and repetition. The path is cyclical/iterative, not a one-time linear completion journey.

Do not build three independent scene systems. One procedural model and object vocabulary should support all three journeys.

---

## 8. Data and architecture implications

The visual experience should be driven from structured content/state rather than hand-coded one-off scenes.

### 8.1 Conceptual model

At minimum, consider these entities:

- **Journey:** selected goal and its applicable path.
- **Phase:** meaningful grouping of tasks.
- **Task:** unit of work and progression.
- **Artifact:** file/output created, changed, reviewed, or deprecated.
- **Validation:** check, result, and supporting details.
- **Approval:** human review/decision state.
- **Dependency/unlock:** what a task needs and what it enables.
- **World object:** visual object representing an artifact, relationship, foundation, or state.
- **World connection:** dependency or relationship between objects.

Use stable IDs to connect the narrative and the scene. For example, a task and its associated world objects should reference each other by ID, not by fragile text matching or scroll index.

### 8.2 Separation of concerns

Keep these layers distinct:

1. Journey/task definitions (content and dependencies).
2. Artifact/validation/approval state.
3. Spatial scene graph (objects, positions, relationships, material roles, state).
4. Renderer (WebGL implementation).
5. Timeline/navigation UI (accessible HTML controls and content).
6. Synchronization/controller logic (selection, scroll progress, focus, animation state).

Do not hardwire every scene detail into the timeline component or duplicate task copy in the renderer.

### 8.3 Procedural generation

Define a consistent set of primitives and layout/composition rules that can generate different states from structured data. A change in the journey data should update the scene without requiring a bespoke hand-authored animation for every milestone.

Start with a small set of representative scenes/tasks to prove the model before building all journeys.

### 8.4 Technology choice

Inspect the existing stack and dependencies before choosing a 3D library. Do not assume a specific WebGL framework. Prefer an approach that fits the current React/Next.js architecture, is maintainable, and supports good performance and accessibility. Avoid adding a substantial dependency without evaluating bundle size, mobile rendering, fallback behavior, and maintainability.

---

## 9. Homepage and page-level content direction

### 9.1 Homepage hero

Recommended content hierarchy:

**Headline:** “A design system isn't a project. It's a practice.”

**Supporting copy:** “Create, improve, and evolve your design system with an AI agent that works in your codebase.”

Then:

- Goal selector: Start / Upgrade / Maintain.
- MCP connection/configuration as the default visible method.
- Structured prompt as the secondary method.
- Agent-specific configuration/help.
- The selected goal should be reflected in the recommended starting interaction.

Do not allow the hero to become a static marketing banner. The actionable start is one of the main strengths to preserve.

### 9.2 Lifecycle section

This is the main visual centerpiece. It combines:

- Goal-specific task path.
- Concrete deliverables and artifacts.
- Validation and approval checkpoints.
- Optional branches.
- A synchronized procedural 3D model of the design system.

It should tell the story of what work happens, what is produced, how quality is verified, and how the result becomes a coherent system.

### 9.3 “See your design system come to life” moment

Make the tangible output legible and evocative. This can be a culmination within the lifecycle experience rather than a large separate marketing section.

Show how foundations become a working system:

- Design direction and documented decisions.
- Actual design tokens and themes.
- Components and variants, where relevant.
- Representative page examples and patterns, where relevant.
- Documentation and validation evidence.

Be clear that users can stop at foundations. Present components, patterns, and examples as meaningful optional extensions.

### 9.4 Ongoing practice close

Reinforce the enduring value:

- Audit and monitor.
- Review and validate.
- Manage decisions and changes.
- Plan the next iteration.

Keep this concise. The goal is to make ongoing use feel natural and valuable, not to list every maintenance play.

### 9.5 Technical library

Retain the depth of the current library, but make it contextual:

- Workflows.
- Plays.
- Rules.
- Guides.
- Opinions.
- Tools.

A user exploring Maintain should discover relevant audits, migrations, component reviews, decision updates, validation, and iteration planning in context. Do not require users to browse a dense technical catalog just to understand the main value proposition.

---

## 10. Truthfulness and scope boundaries

This brief contains both existing product capabilities observed in prior analysis and future-facing design opportunities. The current repository is the authority. Before representing a capability as available:

1. Verify it exists in the current source and workflow definitions.
2. Identify whether it is fully implemented, optional, partially supported, or only a concept.
3. Do not imply telemetry, recurring audits, team approvals, CI governance, visual regression, persistent dashboards, or other future capabilities exist unless verified.
4. If a visual milestone is illustrative rather than backed by a current workflow, make that clear in the design proposal and do not present it as a guaranteed product behavior.
5. Distinguish automated validation from human review/approval.

The timeline model may be richer than today's workflow engine. If so, identify the delta explicitly rather than quietly presenting aspirational states as current functionality.

---

## 11. Repository-first implementation approach

The immediate next step in Claude Code should be **discovery and mapping**, not an unreviewed wholesale redesign.

### Phase 0 — Inspect the current repository

Before editing, inspect:

- Current homepage and route structure.
- Primary navigation and all three current entry points/workflows.
- Existing hero starter interaction and how MCP vs. prompt is currently presented.
- MCP endpoint/configuration instructions and supported agent clients.
- Existing workflow definitions and task/step semantics.
- Existing content model for plays, artifacts, outputs, validations, approvals, and state.
- Existing visual tokens, CSS variables, typography, spacing, border, radius, surface, and semantic color roles.
- Current brand system and representative pages/components.
- Current animation/motion patterns and reduced-motion support.
- Existing WebGL/Canvas/3D libraries, if any; bundle/performance strategy.
- Responsive/mobile behavior and accessibility conventions.
- Existing tests, content checks, and smoke tests relevant to the pages/workflows.

Previous analysis of the public site/repository found a Next.js/React-based app, MCP integration, and existing Start, Audit, Build Patterns, and Update workflow concepts. The Start path has included project assessment, visual direction, design documentation, color, typography, shape, spacing, token compilation, and optional Figma setup. Build Patterns has included core components, optional page examples, and optional documentation. Audit has produced findings and choices about what to do next. Update has included audits, components, modes, migrations, Figma updates, review, documentation, and iteration planning. **Verify the current repository before relying on these details; they may have changed.**

### Phase 1 — Produce a repository-specific design/technical proposal

After inspection, report:

1. Existing structures/components/routes that can be reused.
2. Current brand tokens and visual constraints (quote exact token names/values from repo where useful).
3. Current workflow capabilities mapped to Start / Upgrade / Maintain.
4. Gaps between today's workflow model and the richer task/artifact/validation model in this brief.
5. Recommended information architecture and page/component changes.
6. Candidate WebGL implementation approach, dependency implications, accessibility and fallback plan.
7. A small proof-of-concept scope for the visual model.
8. Risks, unknowns, and decisions that need design validation.

Do not ask the user to repeat any of the decisions documented here. Only raise questions that cannot be resolved by repository inspection and materially affect implementation.

### Phase 2 — Conduct design exploration and prototype the visual system before scaling it

This is a collaborative design-exploration phase, not merely a technical spike. Claude Code should help develop the design direction with the user, using the repository itself as the source of visual truth. Do not jump directly from the audit to a single assumed 3D implementation. First compare a small number of viable visual concepts, explain their tradeoffs, and recommend one. Then create an isolated, reviewable prototype that demonstrates:

- A modular neutral architectural environment using the existing brand tokens.
- A small set of meaningful primitives and relationships.
- At least one foundation/token milestone and one validation checkpoint.
- A task timeline that selects/focuses the corresponding scene structure.
- A state transition that changes the world in response to progress/validation/approval.
- A reduced-motion/static fallback.

Use the prototype to test whether the model communicates interconnectedness and actual outputs. The prototype should be a real browser-rendered experience where practical, not only a written description or a static image. Keep it isolated from production routes/components until the direction is approved. Avoid building all three journeys or dozens of primitives before proving the visual grammar. Review it with the user, incorporate critique, and revise the visual grammar before proceeding.

### Phase 3 — Implement the information architecture and journey UI

- Update primary navigation to Start / Upgrade / Maintain / Library, preserving needed supporting destinations.
- Update the homepage hero to make MCP the default, with the prompt secondary and goal selection reflected in the starter flow.
- Build the timeline as a navigable task sequence with artifacts, validation, approval, dependencies, and optional branches.
- Connect it to the procedural world through stable IDs and shared data.
- Add goal pages with the same action-first starter pattern.
- Integrate the “system comes to life” proof point and the ongoing-practice message without making the homepage unnecessarily long.

### Phase 4 — Validate and refine

Test:

- Desktop, tablet, and mobile behavior.
- Keyboard navigation and focus.
- Screen-reader access to timeline/task/artifact/validation information.
- Reduced-motion behavior.
- No-WebGL/unsupported-device fallback.
- Performance, lazy loading, and offscreen pause behavior.
- Scene/timeline synchronization.
- Accuracy of claims against implemented workflows.
- Existing tests, build, content checks, and smoke tests.

### Implementation guardrails

- Preserve the existing brand. Do not introduce a new brand identity.
- Do not replace the functional hero with a passive illustration.
- Do not make prompt-first the default; MCP is the default.
- Do not present the timeline as broad abstract marketing steps only.
- Do not demote artifacts, validation, or approval to incidental details.
- Do not make foundations-only users feel they must build components and patterns.
- Do not imply that every workflow is a mandatory linear sequence.
- Do not make WebGL the sole means of navigation or comprehension.
- Do not make the 3D world decorative, arbitrary, or disconnected from task/artifact state.
- Do not add a large 3D dependency without assessing performance and fallback costs.
- Do not imitate Monument Valley or Duolingo literally.
- Do not invent product capabilities or validation results.
- Prefer incremental, testable changes over a speculative full rewrite.

---

## 12. Open design questions to explore (not settled decisions)

These are deliberately open. Claude Code should investigate/prototype rather than assume an answer.

1. **Sticky scene layout:** Is the best layout a persistent 3D viewport beside the scrolling timeline, a more integrated path through the world, or a hybrid? The current preference is a hybrid: timeline as precise navigation/content, environment as the visual anchor.
2. **Timeline density:** How much artifact and validation detail should be visible inline vs. revealed when a task is selected? The content model must preserve all details even if the default view is compact.
3. **Milestone/object mapping:** Which design-system concepts have an intuitive spatial representation? Test the metaphor; do not force every concept into a block/tower.
4. **Camera movement:** How much camera motion is useful before it becomes disorienting or theatrical? Prefer deliberate, restrained focus changes.
5. **World continuity:** How should Start, Upgrade, and Maintain show different initial states while reusing the same scene grammar?
6. **Actual state vs. illustrative homepage:** Which parts of the homepage can be backed by real live workflow state, and which should be clearly illustrative? Do not blur the two.
7. **Output examples:** Which real artifacts from the current product can be shown as visual objects or attached examples? Use actual outputs where possible rather than generic placeholder deliverables.
8. **Mobile experience:** Should mobile show a simplified 2D/isometric representation or a static scene plus fully functional timeline? Prioritize clarity, performance, and accessibility over feature parity in 3D.

---

## 13. How to continue the design exploration inside Claude Code

**Important: the user explicitly wants the design exploration itself to happen in the Claude Code session. This is not a handoff that asks Claude to implement a previously finalized design.** The conversation has established a strong product direction and several important interaction principles, but the detailed visual concept, visual grammar, timeline composition, and procedural WebGL specification still need to be explored collaboratively. Claude Code should act as a design partner, design-systems thinker, and prototyping partner—not just as an implementation agent.

### 13.1 What is already agreed vs. what remains open

Treat the following as agreed:

- The site should be organized around **Start / Upgrade / Maintain**, with Library as the technical reference destination.
- The hero remains immediately actionable, with **MCP as the default** and the structured prompt as the secondary path. The selected goal should influence the starter interaction.
- The positioning should make clear that a design system is an ongoing practice, not a one-off project.
- The homepage should be concise. The lifecycle experience should unify much of the explanation of process, capability, outputs, and value rather than repeating those messages in several separate sections.
- The timeline and the procedural 3D environment should both exist. They are complementary, synchronized views of one underlying design-system journey/state.
- The timeline is both a navigation layer and a sequence of tasks that moves the design system forward. It is not merely an infographic or marketing chronology.
- The timeline must give first-class visibility to concrete outputs (especially design tokens and their compiled/implemented forms), validation, review, approval, dependencies, and optional branches.
- The environment should make the scale and interconnectedness of what is being created tangible. It represents the design system itself, not a decorative animation beside the content.
- Monument Valley is an important reference for spatial composition, architectural relationships, sequencing, and meaningful transformation. Duolingo is a reference for legible progressive navigation and a satisfying task path. Borrow principles, not literal art direction or game mechanics.
- The existing repository's brand is authoritative: mostly neutral surfaces/tones and a restrained set of bright primary colors. The visual system must be derived from the actual brand tokens/styles in the repo.
- Foundations can be a complete outcome. Components, complex patterns, page examples, and documentation are optional expansions. They are especially compelling as a way to show foundations in use and to make system changes visible.
- The timeline and scene should share one underlying model and support navigation in both directions where useful.

The following remain open and should be explored rather than silently decided:

- The exact visual metaphor and primitive vocabulary for the WebGL environment. A modular architectural world is the leading hypothesis, but not yet an approved detailed art direction.
- The exact mapping between abstract design-system concepts (tokens, typography, spacing, components, patterns, validations, decisions) and spatial objects. Test the metaphor; don't force an unclear one-to-one mapping.
- The timeline's detailed visual composition, density, node treatment, and how task details/artifacts/validation are revealed.
- How the timeline and 3D environment share the viewport, including sticky scene, scroll-driven states, selected-task focus, and direct manipulation.
- How much of the environment is visible in overview vs. detail, and how camera movement should work.
- The best treatment for the three journeys using one shared world model.
- How the experience adapts to mobile, reduced motion, no-WebGL, and assistive technology.
- The best WebGL rendering approach and how much procedural complexity is justified.

Do not reopen agreed principles just to create activity. Concentrate exploration on the unresolved design decisions.

### 13.2 Work as a collaborative design process

Claude Code should:

1. **Inspect before inventing.** Study the actual repository, run the site if possible, inspect the hero/navigation and representative pages, identify the brand tokens and typography, and understand current workflow definitions and generated artifacts.
2. **Synthesize before proposing.** Explain what the current site already does well, what the new direction needs to preserve, and where the present architecture/content model does not yet support the intended experience.
3. **Develop alternatives.** Present two or three meaningfully different visual approaches for the timeline/environment relationship. They should all honor the agreed constraints, but explore different visual grammars or compositions. Avoid superficial variations that only change colors or camera angle.
4. **Make a recommendation.** Compare the alternatives against clarity, brand fit, semantic legibility, emotional impact, procedural feasibility, performance, responsiveness, accessibility, and maintainability. Recommend a direction and explain why.
5. **Prototype to answer design questions.** Build small browser-rendered experiments in an isolated route, scratch area, or other non-production surface, using the current stack where practical. A static moodboard can support the work but is not a substitute for testing the interaction and procedural construction.
6. **Review and iterate with the user.** Show the actual prototype and explain what it demonstrates and what remains unresolved. Incorporate critique. Do not treat the first concept as final.
7. **Specify the system.** Once a direction has been selected, create a detailed visual/interaction system specification before building out the whole homepage.
8. **Only then implement production experience.** Keep exploration/prototype work isolated until the user approves the direction. Do not replace production homepage components or alter core workflows just because a prototype is easier to build that way.

Do not stop after returning a list of recommendations. The purpose of the Claude Code session is to carry out the design exploration and produce prototypes that can be evaluated. At the same time, don't rush into a full production implementation before the visual direction is agreed.

### 13.3 Initial repository and brand audit deliverables

Before concepting, produce a concise working inventory of:

- Current homepage and navigation structure, with screenshots or local route references where possible.
- Hero states and how MCP, prompt, supported agents, and goal selection currently work.
- Current routes and content mapped to Start / Upgrade / Maintain / Library.
- Current workflow definitions and task sequence, including conditional/optional steps and existing approval gates.
- Existing output/artifact types and validation mechanisms. Distinguish actual implementation from documentation claims.
- Exact brand foundations: CSS variables/design tokens, neutral surfaces, bright primary colors, semantic colors, typography, spacing, radii, borders, shadows, illustration style, and motion conventions. Quote actual token names/values in the audit.
- Existing visual components and page patterns that should be retained.
- Existing rendering/animation/3D dependencies and the current build/performance constraints.
- Responsive, accessibility, and reduced-motion conventions.

Do not rely on old page counts, prior web snapshots, or assumptions where the current repo can answer the question.

### 13.4 Develop visual concept territories

Explore at least two or three genuinely different interpretations of the agreed idea. Possible territories to test include (these are prompts for exploration, not required solutions):

- **Architectural progression:** a modular isometric environment with platforms, structures, bridges, and connected systems. Strongly related to the Monument Valley reference.
- **System topology:** a more abstract but spatially rich network of token families, dependencies, components, and patterns, where the visual interest comes from relationships and organization rather than literal buildings.
- **Materialized design language:** an environment built from visual primitives that directly echo the design system's own shapes, surfaces, color roles, typographic hierarchy, and components.

For each territory, show:

- A concise concept statement and what it makes the viewer feel/understand.
- A visual vocabulary of primitives and their semantic roles.
- How a timeline task maps to the scene.
- How artifacts are represented without turning the scene into a floating file-icon diagram.
- How validation and approval materially change the environment.
- How Start, Upgrade, and Maintain differ while sharing the same grammar.
- A rough desktop composition and a mobile/reduced-motion fallback.
- The strengths, risks, and likely implementation complexity.

Use the existing brand system. Bright colors should be restrained and meaningful, not applied decoratively to every object.

### 13.5 Produce a detailed procedural visual-system specification

Once the direction is selected, document it with enough precision that the scene can be constructed consistently from data. The specification should include:

**A. Spatial foundations**
- Coordinate system, grid unit, axes, world scale, object scale, spacing increments, depth/height rules, and composition bounds.
- Camera projection (orthographic/isometric or justified alternative), camera angle, zoom range, framing, focal behavior, and rules for moving between overview and selected-task views.
- Layout rules for paths, islands/regions, structures, branches, gates, and connections.

**B. Geometry and primitives**
- Primitive inventory with names, semantics, dimensions/ratios, allowed variations, connection points, and composition constraints.
- Rules for assembling primitives into token families, component assemblies, patterns, and page/interface environments.
- Rules for reuse, repetition, clustering, alignment, and deliberate exceptions.
- How the same object vocabulary communicates constructed, transformed, and evolving states.

**C. Material and surface system**
- Mapping to actual repository brand tokens.
- Neutral surface hierarchy and restrained bright-accent usage.
- Edge, border, extrusion, depth, shadow, lighting, and opacity rules.
- Semantic material roles for active, pending, produced, validated, approved, needs-attention, obsolete, and selected states, based on real semantic colors where possible.
- Explicit prohibition on inventing a competing palette or ornamental style that overwhelms the brand.

**D. Semantic mapping**
- Which concepts are represented spatially (foundations, token families, component assemblies, patterns, pages, dependencies, decisions, validation checkpoints).
- What is represented by geometry vs. labels vs. attached artifact panels.
- How the model avoids implying false relationships or false completeness.
- Which concepts should remain in the timeline/details instead of being forced into the scene.

**E. Motion and state transitions**
- A state machine or transition table for task, artifact, validation, and approval states.
- Entry/exit/assembly/reconfiguration/connection/removal/focus motions.
- Deterministic start and end states; no unbounded decorative animation.
- Camera movement rules and limits to avoid disorientation.
- Reduced-motion equivalents that preserve state and meaning.

**F. Composition and responsive behavior**
- Relationship between scene viewport and timeline/task panel.
- Sticky/scroll behavior and selected milestone focus.
- Desktop, tablet, and mobile arrangements.
- No-WebGL fallback and accessible 2D representation.
- Rules for avoiding collisions, unreadable density, clipping, and excessive camera travel.

**G. Procedural generation rules**
- Inputs required to generate a scene from a journey/task/artifact model.
- Deterministic placement and layout rules.
- How optional branches, skipped tasks, existing artifacts, and audit findings change the scene.
- How to update the scene when task state changes without manually authoring a unique animation for every milestone.

The result should read like a real design-system specification, not a loose list of visual inspiration. It should be detailed enough to guide a reusable WebGL renderer and future additions to the journey.

### 13.6 Prototype the timeline and world as one interactive experience

The prototype should include at least one meaningful end-to-end slice, not just a pretty scene. A good initial slice is a section of the Start journey that includes:

1. A task to define a foundation (for example, the color system).
2. Concrete outputs (palette/semantic roles, DTCG tokens, theme definitions, compiled CSS or other actual stack output, and relevant documentation where supported).
3. Validation checkpoints (for example, token schema/role validation, contrast validation, compilation/build).
4. A distinct human review/approval state.
5. A next task that becomes available after the necessary completion conditions.
6. A world transformation showing the relevant structures becoming more coherent/connected after the outputs and validations are complete.

Also prototype at least one non-success state: a failed validation, a needs-attention result, or a change-requested approval. The user should be able to see that an artifact may exist while validation or approval is still unresolved.

The task path and scene must visibly synchronize. Selecting a task should reveal its world representation; selecting an object should take the user back to the relevant task/artifact.

### 13.7 The prototype should answer these design questions

- Can a first-time viewer understand the scene without reading a long legend?
- Does the scene make the interconnectedness of foundations, tokens, components, and patterns more understandable?
- Does it show the difference between a produced artifact, a validated artifact, and an approved result?
- Can the timeline be scanned quickly while still exposing the actual outputs and checks?
- Does the user understand what is next and why?
- Does scrolling feel purposeful and controlled, rather than like a forced cinematic animation?
- Can the scene remain visually rich without competing with the task content?
- Does the same grammar work for Start, Upgrade, and Maintain?
- Does the treatment feel native to Sistema's brand?
- Is the experience still understandable and usable with no WebGL or reduced motion?

### 13.8 Interaction style for Claude Code

- Be proactive and opinionated. Offer a recommendation, not just a menu of possibilities.
- Preserve nuance. Explain tradeoffs and identify which decisions are settled vs. proposed.
- Ask only focused questions when a decision genuinely requires the user's taste or product judgment. Do not ask the user to repeat anything in this document.
- When asking for feedback, show the concept/prototype and ask about the most consequential design choice rather than presenting a long questionnaire.
- Prefer working prototypes and concrete comparisons over abstract discussion alone.
- Keep a short decision log as the exploration proceeds: decision, rationale, alternatives considered, and remaining uncertainty.
- Keep prototype code, production code, and speculative future product capabilities clearly separated.
- Do not claim that the live product supports a workflow or validation unless you have verified it in the repository/runtime.

---

## 14. What success looks like

The redesign/prototype is successful when:

- A first-time visitor quickly understands that Sistema helps **Start, Upgrade, and Maintain** a design system.
- The homepage still lets a user take action immediately.
- MCP is clearly the default getting-started method; the structured prompt is available but secondary.
- The timeline feels like a sequence of meaningful tasks, not a generic marketing diagram.
- Actual artifacts—especially design tokens, documentation, components, reports, and examples—are explicit and important.
- Validation and human approval are visible, correctly sequenced, and distinguished from merely generating outputs.
- Optional paths and partial outcomes are clear; users can stop at foundations or continue deeper.
- The 3D environment makes the scale and interconnectedness of the design system tangible.
- Timeline and environment behave as two synchronized views of one underlying model.
- The environment uses the existing brand language and has a coherent procedural grammar.
- The experience communicates that a design system is an ongoing practice, not a one-off project.
- Performance, responsive behavior, accessibility, and reduced-motion support are treated as core requirements.
- All product claims are truthful to the actual implementation.

---

## 15. Kickoff instruction for Claude Code

Use the complete brief above, Appendix A's visual deliberation archive, and the companion `sistema-visual-reference-board.html` as shared context. The board contains source-linked example images; the appendix records the role of the images and the original visual-search directions. Do not treat these images as final direction. The following is the first message to send after attaching/pasting the document and board:

> Read this entire handoff carefully, including Appendices A–D. Also open and inspect `sistema-visual-reference-board.html` in a browser if possible. It contains source-linked visual examples from the deliberation; Appendix A preserves the earlier image-query directions and explains what each image was meant to communicate. The original query-generated thumbnails from the previous chat were not saved as local binaries, so the board is a curated visual reconstruction/supplement, not a pixel-identical archive. Preserve the distinctions between settled decisions, working hypotheses, historical references, and open design questions. Do not ask me to repeat anything already captured here.
>
> I want to continue the **design exploration in this Claude Code session**, not jump straight into implementation. Act as my product design partner, design-systems designer, and technical prototyping partner.
>
> **First: inspect the current repository and running site.** Audit the homepage, hero, navigation, goal/workflow routes, MCP setup, agent configuration, current task/workflow definitions, artifact and validation model, brand tokens/styles, responsive and accessibility conventions, and any existing 3D/animation technology. Verify all prior observations against the current code. Quote the real brand token names/values and identify what is implemented, partial, aspirational, or no longer current. Do not edit production files yet.
>
> **Then: synthesize and explore.** Map the current product to Start / Upgrade / Maintain / Library. Explain what should be preserved and what needs to evolve. Develop 2–3 genuinely different visual concepts for the synchronized timeline + procedural design-system environment. Monument Valley is an inspiration for spatial composition, meaningful sequence, and transformation; Duolingo is an inspiration for clear task progression. Do not copy either product's literal visual style or game mechanics. All directions must be rooted in the brand styles currently in the repository—mostly neutral tones with a restrained set of bright primary colors.
>
> For each concept, show how the timeline navigates a sequence of real tasks and how the 3D world represents the cumulative design-system state. Make artifacts (especially design tokens and compiled outputs), validation, human review/approval, dependencies, optional branches, and non-success states first-class. The timeline is both the navigation layer and the sequence of work that advances the system. The environment exists to make the scale and interconnectedness of the system tangible. They are two synchronized views of one underlying model.
>
> **Do not stop at a written recommendation.** After presenting the repository audit, concept alternatives, and a proposed exploration plan, continue into isolated, browser-rendered prototypes that let us evaluate the interaction and procedural visual language. Keep experiments separate from production routes/components. Prototype a representative slice with concrete artifacts, validation, approval, and at least one failure/needs-attention state. Iterate with me on the design. Do not build out all three journeys or replace the production homepage until the visual direction and detailed design system are agreed.
>
> Once we select a direction, define a detailed procedural visual system: coordinate/grid rules, camera, primitives, geometry, object relationships, materials and brand-token mapping, semantic state mapping, composition, deterministic motion, responsive behavior, reduced-motion/no-WebGL fallback, and rules for generating scenes from structured journey/task/artifact data. This should be a reusable design system for constructing the design-system world procedurally in WebGL—not an ad hoc animation.
>
> Keep the hero actionable and MCP-first by default, with the structured prompt secondary. Preserve the user's ability to stop at foundations; components, complex patterns, examples, and documentation are optional expansions. Make the ongoing-practice/governance value clear. Be proactive and opinionated, show concrete work, keep a decision log, and ask only focused questions where my judgment is actually needed.
>
> Start with the repository audit and the first set of visual concept directions. Do not make production changes until we've reviewed the concepts and agreed on the prototype direction.

---

## 16. Final reminder

The distinctive idea is not “a website with an animated 3D timeline.” It is a product experience in which:

- The user chooses a goal.
- The timeline guides a sequence of meaningful tasks.
- Those tasks produce real artifacts.
- Validation and approval determine whether the work is ready to advance.
- The procedural world makes the resulting system and its relationships visible.
- The system can continue to be operated and governed over time.

**The timeline shows how the system progresses. The environment shows what that progress means. A design system isn't a project. It's a practice.**

---

# Appendix A — Visual deliberation archive: references, examples, and what they contributed

**This appendix is essential context, not an approved visual specification.** During the original discussion, visual examples were shown alongside the written ideas to make the possibilities concrete. The earlier assistant-generated image-query thumbnails were not saved as local image files in the project workspace. This appendix therefore preserves (1) the visual categories and search descriptions that were used in that discussion, and (2) a small set of accessible external reference images/pages that communicate similar aspects of the exploration. The external references are supplemental retrievals, not claims that they are the exact thumbnails shown earlier.

Claude Code should review the companion `sistema-visual-reference-board.html` as well as this appendix. Treat every image as evidence of a direction that was considered—not as a direct asset to copy, a chosen style, or an instruction to reproduce the image. The user's repo brand remains the source of truth.

## A.1 Monument Valley: the original spatial and transformational inspiration

**What was shown / discussed:** Isometric game environments made from connected architectural structures: platforms, stairs, bridges, towers, openings, paths, and apparently disconnected structures that become connected when the level changes. The key thought was that each level moves through a sequence of state changes that progressively makes a route possible. That felt relevant to a design-system journey because tasks can alter the system's structure and unlock what comes next.

**What to take from it:**
- Strong spatial composition and a legible architectural world.
- A traversable path that communicates progression.
- Meaningful transformations, not merely objects appearing one after another.
- Connection and re-connection: bridges, platforms, paths, and structures can become related through a purposeful change.
- A world that feels coherent and explorable, but whose important states can still be read at a glance.
- The possibility of revealing more complexity gradually, rather than presenting the entire system at once.

**What not to take:** Monument Valley's pastel palette, fantasy/temple styling, characters, storybook tone, game UI, or literal impossible-geometry puzzles. The current Sistema brand should remain predominantly neutral with a restrained use of its existing bright primary colors. Optical illusions are optional only if they help explain a real system relationship; they are not a goal.

Representative reference: [Monument Valley architectural scene shown on Unity's mobile-solutions page](https://unity.com/solutions/mobile) (the scene image is hosted by Unity). Also useful as an index of game screenshots and transformations: [MobyGames — Monument Valley screenshots](https://www.mobygames.com/game/69816/monument-valley/screenshots/). A separate academic example describes the interaction between rotating the architecture and creating a previously unavailable path: [Monument Valley level-rotation example (PDF)](https://pure.rug.nl/ws/portalfiles/portal/171104466/1_s2.0_S1875952120300793_main.pdf#page=5).

## A.2 Duolingo: the original progression and navigation inspiration

**What was shown / discussed:** The Duolingo lesson path: a clearly visible sequence of nodes, completed/current/locked states, and a path that makes the next task obvious. The useful quality was not the reward system; it was the way progression is spatialized and made navigable.

**What to take from it:**
- A visible route through a sequence of discrete tasks.
- Clear completed, current, upcoming, and unavailable states.
- A sense of forward movement and a clearly signaled next action.
- The ability to scan the overall path while focusing on one step.
- A path that supports navigation, not just storytelling.

**What not to take:** Mascots, cartoon illustration, streaks, hearts, gems, treasure chests, XP, celebratory gamification, or Duolingo's literal node styling. Sistema should feel like a serious, technically grounded product. Borrow the information architecture and progression clarity, not the game's reward mechanics or visual identity.

Representative reference: [Duolingo — Frontend prediction and the learning path](https://blog.duolingo.com/frontend-prediction/) (includes a labeled path screenshot). Another path screenshot surfaced during the image search: [Duolingo learning-path image](https://socialbeta.com/article/109508), a third-party article; it is useful only to inspect the node progression structure.

## A.3 Modular, isometric, and primary-color geometry

**What was shown / discussed:** Several image groups explored abstract modular architecture: neutral geometric platforms, stacked blocks, bridges and connected paths, low-poly/isometric arrangements, and architectural compositions with restrained bright-color accents. One reference had a more explicit primary-color / De Stijl / Mondrian-like vocabulary. These examples helped move the idea away from a conventional flat process diagram toward a constructed spatial model.

**What to take:**
- A small, repeatable set of geometric primitives.
- A strong grid and deliberate alignment.
- Repetition and modular relationships.
- Interlocking forms, voids, paths, cantilevers, stacked planes, and connections.
- A neutral structural field with a few high-signal color accents.
- The possibility of combining a precise system diagram with an evocative architectural composition.

**What not to take:** A literal Mondrian composition, an arbitrary primary-color palette, a heavy brutalist look, or an aesthetic that overwhelms the site's actual brand. Primary-color references are particularly useful as examples of how small amounts of bright color can punctuate neutral geometry; use the repo's real palette and color roles, not the reference's exact hues.

Representative references:
- [MON3DRIAN by Oleg Frolov on Behance](https://www.behance.net/gallery/117778197/MON3DRIAN) — interlocking 3D planes and blocks with strong spatial structure and primary-color accents.
- [Theo van Doesburg isometric architecture reference](https://www.pinterest.com/pin/537335799260457364/) — intersecting architectural volumes and planes; secondary source, use as composition inspiration only.
- [Casa 3x3 by Crux Arquitectos](https://architizer.com/projects/casa-3x3/) — stacked modular volumes and a visible organizing grid.

## A.4 Design-system models: showing layers and relationships

**What was shown / discussed:** A layered design-system illustration and a staged design-system workflow graphic using separate geometric objects for design language, components/patterns, documentation, and collaboration. These references helped connect the architectural metaphor to actual design-system content. They also surfaced a useful point: governance/collaboration is not merely the last step after documentation; it is the ongoing context in which the system is used and evolves.

**What to take:**
- The relationship between design language, tokens/foundations, components/patterns, documentation, and ongoing collaboration.
- A way to communicate a system as layers or related structures rather than a flat inventory.
- A visual bridge between foundational values and the interfaces that use them.
- A reminder that documentation and governance are part of the system's operation, not decorative afterthoughts.

**What not to take:** A generic four-box lifecycle diagram or an overly linear “design → components → documentation → community” funnel. The Sistema timeline must include concrete production, validation, human review/approval, and dependencies at task level. The system's ongoing loop must remain visible.

Representative references:
- [Figma customer story — HP Dev Mode](https://www.figma.com/de-de/customers/dev-mode-helps-hp/) — an isometric four-stage design-system graphic surfaced in image search; useful for the idea of distinct stages connected into a larger whole.
- [Jannik Noe — Design systems for small teams](https://janniknoe.de/blog/design-systems-fuer-kleine-teams) — a layered design-system illustration that relates tokens, components, and example interfaces.

## A.5 Actual product interfaces as the “system in use” reference

**What was shown / discussed:** Example images of enterprise analytics dashboards, data tables with filters and sortable columns, settings/configuration forms, and detail drawers. These were introduced to make the “components and patterns” stage tangible and to explore why examples matter: seeing a real interface makes it easier to recognize that a design system has become usable. They are not proposed as a visual style for Sistema's website.

**What to take:**
- Use complex, realistic UI as evidence that foundations and components work together.
- Show representative product contexts rather than only isolated buttons and color swatches.
- Use screens as testbeds for how system changes affect density, hierarchy, typography, color, and component behavior.
- Treat examples as optional depth: a user who only wants foundations should still have a valuable outcome.
- For Maintain, real patterns/screens can help expose drift and show the impact of proposed changes.

**What not to take:** The visual style of a random dashboard template or marketplace mockup. Do not let generic stock screens stand in for actual Sistema outputs or imply they came from a user's repository. Label illustrative specimens clearly. Where possible, use real examples built from the design system being discussed.

Representative references:
- [Amenitiz components/dashboard example](https://amenitiz.com/en/components) — a conventional SaaS dashboard with KPI cards and a data table.
- [Metricly products-page dashboard example on Dribbble](https://dribbble.com/shots/27401202-Products-Page-Sales-Analytics-Dashboard) — table density, filtering, selection, and product-navigation context.

## A.6 Earlier image explorations that should be preserved as search/visual briefs

The original conversation showed generated image-query groups. The exact source thumbnails were not saved, but these descriptions capture the image directions and the role they played. Claude Code may use them to retrieve a fresh moodboard or to create original procedural studies, but should not treat a result as approved direction.

### Monument Valley / spatial progression
- “Monument Valley game isometric architectural level, impossible architecture, stairs, bridges, connected platforms, paths, multiple levels.”
- “Monument Valley game architectural structures, impossible perspective, elevated pathways, rotating / changing level geometry.”

### Modular world / geometric primitives
- “Isometric modular architectural landscape, geometric blocks, platforms, grid, bright primary-color accents, neutral background.”
- “Minimal isometric foundation platform, geometric square grid, neutral monochrome 3D render.”
- “Minimal isometric stacked cube blocks / modular tower, neutral background.”
- “Isometric geometric architecture with connected stairs, bridges, platforms, and reusable block assemblies.”
- “Isometric miniature modular city / architectural environment built from repeating geometric structures.”
- “Abstract editorial 3D geometric architecture with interlocking primary-color planes, black/white/gray structure, crisp edges.”

### Timeline / progression map
- “Minimal editorial vertical progression map, connected path, milestone nodes, clear completed/current/upcoming states, neutral background with restrained accent nodes.”
- “Product onboarding journey map with a navigable sequence of nodes, visible path, optional branches, clear state changes; sophisticated rather than gamified.”

### Design-system artifacts and component examples
- “Professional SaaS design-system component library showcase: buttons, cards, tables, typography, color tokens, neutral surfaces.”
- “Layered design-system illustration connecting foundations, design tokens, reusable components, patterns, documentation, and product interfaces.”
- “Design-system color, typography, spacing, and token documentation presented as a structured visual reference.”

### Real product interfaces / pattern testbeds
- “Modern enterprise analytics dashboard UI with KPI cards, charts, dense but legible data table.”
- “Enterprise SaaS analytics data table interface with filters, sortable columns, row selection, and pagination.”
- “B2B SaaS settings/configuration interface with form controls and clear hierarchy.”
- “Enterprise analytics detail drawer / side panel interface.”

## A.7 More concept territories to compare, not just one architectural answer

The architectural-world hypothesis is strong, but the next exploration should compare different visual grammars that can all express the same underlying data and task journey:

1. **Architectural progression / Monument Valley-inspired:** a constructed world of platforms, modules, bridges, gates, and structures. Emphasis: spatial transformation, sequential movement, and tangible interconnectedness.
2. **System topology / dependency landscape:** a spatial network of token families, components, patterns, dependencies, and validation relationships. Emphasis: structure, connection, lineage, and system health. It might be less building-like and more diagrammatic, but should still have depth and memorable composition.
3. **Exploded / layered system model:** a carefully composed stack or set of planes showing foundations, token layers, component assemblies, examples, and governance across levels. Emphasis: hierarchy, traceability, source-to-output relationships, and the ability to inspect how a visible UI is constructed.
4. **Hybrid map + environment:** the task path is a precise navigational map; the scene is an architectural or topological world that the map traverses. This may be the clearest way to balance task legibility with spatial impact.

Do not make alternatives superficial by changing only color or camera. They should differ in how they encode relationships, task progression, validation, and cumulative system state.

## A.8 Visual reference principles and guardrails

- The images are **deliberation material**, not a chosen art direction. Preserve what each reference was meant to illustrate.
- The repo is the authority for Sistema's brand colors, typography, spacing, borders, radii, shadows, and motion.
- Most of the 3D environment should be neutral. Existing bright primary colors should be used intentionally for active, selected, new, validated, or attention states only where those roles align with the actual token system.
- Do not use the pastel palette from Monument Valley merely because the architecture is inspired by it.
- Do not use Duolingo's rewards, mascots, badges, playful illustration, or gamified language.
- Do not use generic stock dashboard imagery as a substitute for real artifacts or real system examples.
- Prefer a coherent visual grammar that can be generated from structured data over individually art-directed one-off scenes.
- Make the relationship between a task, its output, its validation, and its spatial representation understandable without an exhaustive legend.

---

# Appendix B — Deliberation history: how the direction evolved

This record is intended to preserve the reasoning and the user's corrections so Claude Code doesn't repeat earlier proposals that were explicitly refined or rejected.

## B.1 Reframing the product around goals

The initial strategy discussion proposed making Start / Upgrade / Maintain the primary user-facing framing. The user liked the primary navigation because it makes the dense, technical product easier to understand through user goals rather than product internals. The three goals are entry points, not mandatory sequential stages. The lifecycle explains how they connect, but a user can enter wherever their need begins.

The broader product-language framing that resonated was **design-system creation, operation, and governance**. The positioning line that resonated was **“A design system isn't a project. It's a practice.”** The user also liked the line of thought that this sells Sistema as useful beyond initial setup.

## B.2 Homepage structure was deliberately simplified

An earlier proposal suggested a hero followed by a second three-way section. The user pointed out that the three goal choices already appear at the top, so a second section repeating the same split would be redundant. The hero should keep the existing immediately actionable starter experience at its center; it should not turn into three generic marketing cards.

A lifecycle message was considered the natural next section, but the user felt text alone would not sell it. The lifecycle and much of the previously proposed “what it does / how it works / outputs / capabilities” content should be brought together into a single concise, visually expressive experience rather than many repetitive sections.

The user suggested that the lifecycle could become a visually interesting scrolling timeline—possibly inspired by Duolingo's lesson path—with work and supporting content represented on or beside the timeline. A three-tab version with one timeline per goal was also considered. Keep both possibilities open while prototyping; the current leading hypothesis is one shared visual language with goal-specific paths.

## B.3 The hero's primary getting-started method was changed

The previously discussed hero was prompt-first, with MCP behind a click. The user explicitly changed this: **MCP should be the default, and the structured prompt should be secondary.** Carry this correction forward. Do not revert to prompt-first just because a text prompt is easy to demonstrate.

## B.4 The timeline was corrected to represent real work and real outputs

The user objected that the earlier timelines underrepresented both validation and the outputs being produced. Design tokens, compiled outputs, and other concrete deliverables are not minor supporting details. Validation is not a final decorative checkmark. A task sequence needs to expose the real outputs and the quality/approval conditions that make progress legitimate.

The user then clarified the conceptual role: **the timeline is both a navigation layer and a sequence of tasks moving the design system forward one step at a time.**

The complementary 3D environment should **make the user feel the scale and interconnectedness of what they're creating.** This is the current clearest articulation of the relationship:

> The timeline shows how the system progresses. The environment shows what that progress means.

## B.5 The visual world should be a model of the system, not a decoration

An earlier suggestion described an evolving environment built as the user scrolls. The user was interested in taking this much further: define a detailed design system in its own right for procedurally constructing a design-system visual model in WebGL. The visual language should define primitives, composition, geometry, motion, and semantics, rather than rely on a one-off animation.

The user's Monument Valley observation sharpened the idea: levels progress through a sequence of changes, and each change moves the user forward. The important design logic is meaningful state transformation and spatial connection—not copying the game's art direction.

The user also explicitly asked whether the Duolingo-like timeline and the complex build-as-you-scroll visual environment could coexist. Current answer: yes, as two synchronized views of one underlying journey/state model, provided they have distinct responsibilities and do not duplicate each other.

## B.6 The “system comes to life” moment matters

The user emphasized that the moment when generated design examples and documentation appear may be when many people recognize that Sistema has created a design system. This is an evocative milestone and should be signaled up front as a possible result. At the same time, not everyone wants to go as far as components, complex patterns, page examples, or docs. Foundations alone can be the intended stopping point. Present examples and documentation as a meaningful optional expansion—not a universal requirement.

Complex real product patterns are particularly compelling for the Maintain story and for demonstrating how stylistic adjustments to the system affect real interfaces. This is a good capability to elevate where it helps, without making it mandatory in Start.

## B.7 Brand constraints apply to all visual exploration

The user explicitly said that all exploration must stay within the brand styles already in the repository: predominantly neutral tones with a handful of bright primary colors. This is a hard constraint for the visual exploration, not merely a preference to consider late in implementation. Inspect the actual repo styles before choosing exact values.

## B.8 Current combined direction

The accumulated direction is:

- Main navigation: Start / Upgrade / Maintain / Library.
- Hero: action-first, goal selector, MCP as default; structured prompt as secondary.
- Homepage narrative: concise, with the timeline/world experience doing much of the explanatory work.
- Timeline: navigable task sequence, showing work, artifacts, validation, review/approval, dependencies, branches, and progress.
- Environment: a procedural visual model of the cumulative system, designed to communicate scale, structure, and interconnectedness.
- Relationship: synchronized views of one underlying model; the timeline is not just a progress infographic, and the world is not decorative animation.
- Optionality: foundations are a valid standalone outcome; components, patterns, examples, and docs are optional ways to deepen the system.
- Long-term value: operation and governance make the system an ongoing practice.

---

# Appendix C — Important distinctions and anti-patterns

These guardrails came from the iterative critique and should remain visible during exploration.

### Do not repeat the following earlier missteps

- Do not replace the hero's actionable starter experience with large goal marketing cards.
- Do not repeat the three goals in a second, redundant section immediately below the hero.
- Do not make the lifecycle text-only or reduce it to broad labels without tasks, outputs, checks, and transitions.
- Do not make tokens, compiled output, validation, or documentation look like tertiary details.
- Do not show validation as a generic checkmark after the “real” work; it affects whether the task can progress.
- Do not assume every user wants a full component library or complex UI pattern catalog.
- Do not bury the “system comes to life” outcome; examples and docs can be a powerful, visible milestone.
- Do not turn the 3D world into a decorative scrollytelling animation with no relationship to artifacts or state.
- Do not force every task or artifact into a literal building metaphor if the relationship is unclear.
- Do not make the world merely grow larger; it must also support refinement, pruning, repair, consolidation, and governance.
- Do not treat the three journeys as three disconnected illustrations.
- Do not copy the pastel Monument Valley aesthetic or Duolingo's playful reward UI.
- Do not invent a replacement brand palette rather than inspect the repository.
- Do not start production implementation before co-designing and testing the visual concept with the user.

### Open questions that should remain open

- Is the best arrangement a sticky world beside a scrolling task sequence, a timeline physically embedded in the world, or a hybrid?
- Is one shared path with goal-specific entry and branches clearer than three separate goal tabs/timelines?
- How much of the task's outputs and validation should be visible directly on the path versus in an expanded detail view?
- Which design-system concepts have a convincing spatial metaphor, and which should instead be shown as labeled artifacts or data overlays?
- How can the scene represent not only additive construction but also consolidation, migration, removal, drift, and repair?
- What is the right amount of camera movement and user control?
- Which aspects of the journey can reflect real product capability/state and which are illustrative marketing demonstrations?
- How can the environment be meaningful on mobile, with reduced motion, and without WebGL?
- Which exact geometry, materials, lighting, and color/state mapping feel native to the existing brand?

---

# Appendix D — Reference provenance and handling

The reference board uses externally hosted example images and links back to their source pages. Network access is required for the image thumbnails to load. The original assistant image-query thumbnails from the prior chat were not preserved as local files, so the board is a curated visual reconstruction/supplement rather than a pixel-identical archive. The image-query descriptions in Appendix A.6 preserve the intent of the earlier searches.

These references are for private design exploration. Respect their creators and source pages. Do not copy screenshots, game art, or third-party illustrations into the production website. Use them to extract design principles, then create original procedural geometry and interface examples aligned to Sistema's own brand.
