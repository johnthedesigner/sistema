# v2 Decisions

A record of owner decisions for the v2 overhaul, with dates and reasons. Earlier decisions (single merge, capability model, gates, Start scope) are in `SESSION_LOG.md` and `logs/v2-phase-0.md`.

## 2026-11-14 — Phase 0 gate

Approved by the owner. Evidence: `logs/v2-phase-0.md` (V0.7) and `docs/v2/retro-phase-0.md`.

## 2026-11-14 — V1.0 decision session (`decision-brief-v1.md`)

The owner accepted every recommendation.

| # | Decision | Detail |
|---|---|---|
| D1 | Public names | Steps are **plays**. Ordered sequences are **workflows** (replacing "campaign"). |
| D2 | Milestones and practice | Milestones: **Direction, Foundations, Patterns**. One practice: **Maintain and grow**. Schema enum: `direction`, `foundations`, `patterns`, `maintain`. |
| D3 | Default stack | Web, React, Tailwind is the documented default. Foundations stays stack-neutral (DTCG to Style Dictionary to CSS custom properties). Only Patterns plays assume the stack. Other stacks are "loosely supported." |
| D4 | Content location | New top-level `content/`: `plays/<topic>/<name>.md`, `workflows/<id>.md`, `rules/<topic>.yaml`, `opinions/<id>.md`, and `guides/<topic>.md` (moved from `kb/principles/` in V1.12). Reference material moves to internal `reference/` in V1.16. Sistema-authored content drops the stub and versioning system, since git provides history. |
| D5 | Play format | Markdown with YAML frontmatter: contract in frontmatter, procedure in body. |
| D6a | DESIGN.md sections | Exactly the spec's 8 sections: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts. Outputs are named `design-md#<section>`. |
| D6b | DESIGN.md tokens | `tokens.pipeline` regenerates DESIGN.md front matter from the DTCG files on each compile. DTCG is the only place values are written. |
| D7 | `sistema.json` and the accessibility choice | Start from capability-model Section 5. `project.assess` asks for the accessibility standard and density. `visual-language.direction` reads them. |
| D8 | Rules schema | Plan 8.3, plus `parameters` (values keyed by standard and level) and `checked_by` (required for blocking rules). One YAML file per topic. IDs are `topic.name`. |
| D9 | Public URL for slice runs | Push `v2` when the slice is ready to run (V1.4), and use the Vercel preview branch URL with protection off or a bypass token. Until then, `v2` stays local. |
| D10 | Who runs the slice | The owner runs the Start starter in a fresh Claude Code session on each scratch project. Claude reviews outputs and may run extra passes. |

Also accepted, as listed under "Assumed unless you object":
- `kb/principles/` becomes the guide type.
- `kb/reference/skills/` is treated as reference material.
- The registry's first worked case is display line height, with the value decided in V2.
- Plays keep `overrides` for standalone use on the site.

## 2026-11-14 — Clarification during V1.1

- **Guide IDs** are `guide.<topic>.<name>#<anchor>`, because several topics have more than one guide (color has three). D4's `content/guides/<topic>.md` becomes `content/guides/<topic>/<name>.md`. Anchors are GitHub-style heading slugs.
- **Optional items:** a `?` suffix marks an optional output (in `produces`) or an optional play (in a workflow sequence). An optional play's outputs cannot satisfy a required play's `requires`.
- **Shared outputs:** a `change` play may write a file that a `create` play also produces (for example `color.map-existing` and `color.scheme`). Two `create` plays may not.

## 2026-11-17 — V2.0 tool API outline (`tool-apis.md`)

Approved by the owner, with:

| # | Decision | Detail |
|---|---|---|
| D11 | Contrast default | With no standard given, contrast checks against WCAG 2.2 AA and says so in the response (`"defaulted": true`). Plays always pass the project's standard. |
| D12 | Small type sizes | The type scale defaults to a major third ratio with two steps down (10px and 13px under a 16px base). Sizes under 12px get an advisory note. There is no minimum-size rule. |

## 2026-11-17 — Usage analytics (owner request)

| # | Decision | Detail |
|---|---|---|
| D13 | Usage analytics | Capture detailed usage that can be attributed to one person through an anonymous ID (a UUID, no personal data). Follow that person across the acquisition funnel on the site and into later use: copied prompts, agent fetches of plays and workflows, tool calls, and the MCP server. Built in V2 (site, prompts, tools), extended in V4 (MCP), with test traffic excluded in V5. The outline (`docs/v2/analytics.md`, task V2.7) settles the event list, how the ID travels, privacy, and opt-out. **No tracking across visits** (owner, 2026-11-18): nothing is stored on the visitor's device (no cookies or browser storage), so a site visit isn't linked to earlier or later visits. This is meant to avoid the EU consent banner obligation. Design approved 2026-11-18 (`docs/v2/analytics.md`): keep all location data, no opt-out for projects or browsers, and tool inputs (colors, roles) may be recorded. |

## 2026-11-18 — V3.0 decision brief (`decision-brief-v3.md`)

| # | Decision | Detail |
|---|---|---|
| D14 | Reference project | A B2B operations dashboard: "Relay", a dispatch dashboard for a small field-service company (5 to 20 desktop users, all day, dense, WCAG 2.2 AA). |
| D15 | Where it lives | `examples/relay/` in this repo, kept out of the site's build, type check, lint, tests, file tracing, and content checker. |
| D16 | Its stack | Sistema's default: Next.js with React, Tailwind CSS v4, and shadcn/ui as the component foundation. |
| D17 | Who runs it | Claude runs it through a subagent; the owner approves at each gate. To keep the run honest, the subagent starts with only the paste-in prompt, works in a directory outside this repo, and is told not to read the Sistema source. Every question it asks, and every place it hesitates or works around a play, is logged. The result is copied into `examples/relay/`. |
| D18 | Guide template | Sistema's position; the options and how to choose; rules (from the registry); worked example (reference project); failure modes; checking the work. Guides end with links to their plays and contain no procedure. |
| D19 | Components guide scope | How to build components on the system: foundation choice, anatomy, states and variants, token use, the accessibility baseline per component family, naming and API conventions, and documentation. No per-component specs. |

## 2026-11-18 — V3.1 `tokens.add-mode` outline (`add-mode-outline.md`)

| # | Decision | Detail |
|---|---|---|
| D20 | Modes model | Three independent kinds of mode (theme, density, motion). Each mode is a file of only the changed tokens, compiled to `[data-theme]` (with the OS fallback), `[data-density]`, and the `prefers-reduced-motion` media query plus `[data-motion]`. Precedent: Radix Themes (`appearance` apart from `scaling`), Ant Design (dark and compact algorithms combine), Atlassian (`colorMode`). |
| D21 | Plays and state | `color.add-theme` retires into `tokens.add-mode`, and the session route becomes "Add a mode". `sistema.json` keeps `project.theme` and `theme_primary` and adds `project.modes` for density and motion. When a project has no motion tokens, the play creates the motion guide's minimal set before adding reduced motion. |
| D22 | Ending a workflow | Modes aren't offered inside Start. At the end of a workflow, the agent lands the finish first: what the project now has and where to see it, with every step done. `continue` moves to "Work on the system", and follow-ups (the next workflow, the session routes) are mentioned briefly as options for any time, not as next steps. The agent doesn't ask whether to start one. |

## 2026-11-20 — Aesthetic baseline (`aesthetic-baseline.md`)

| # | Decision | Detail |
|---|---|---|
| D23 | Craft and taste | Visual decisions split into **craft**, a contemporary baseline Sistema sets by default as overridable opinions with advisory review rules, and **taste** (color presence, warmth, roundness, type voice, density, how quiet levels separate), which the direction play asks the person about with two or three options rendered on the product's own content, described in plain words. "Functional" means no purely decorative styling, not bare-bones. Design traditions explain options; they are never what the person approves. `opinion.look-is-yours` is rewritten to match. |
| D24 | Emphasis and separation | Every foundation includes emphasis surfaces (subtle, featured, inverse, brand, with their text roles) and a set of separation and lift treatments (space, tone, hairline, shadow, inset, color block; quiet and strong). They are opinionated parts of the foundation, not questions for the person. Pages choose a treatment by the role of the content. The direction play records an emphasis map, and review pages show a small composition. |
| D25 | Specimen tool and order | A fourth tool renders a fixed specimen and composition from a few parameters, for review pages and comparisons. This work becomes V3.4, before the guide rewrites: source intake (every BACKLOG candidate that meets the criteria), the tool, the content, a Relay re-run from Direction as the test, and a variety test added to V5. The current Relay revision is not approved; the re-run replaces it. |

## 2026-11-20 — Palette rules (`palette-next.md`)

| # | Decision | Detail |
|---|---|---|
| D26 | Three fixed palette rules | The palette tool places stops on an eased contrast curve (finer steps near white and black, stop 500 unchanged), gives every hue the same chroma at the same lightness (the seed sets the strength; a soft limit keeps chroma under the on-screen maximum), and turns yellows toward orange as they darken. Each rule is one named constant; no stop is adjusted on its own. Stop meanings shift: tints and containers move from 100 to 150, and darker roles move one stop lighter. Approved by the owner as proposed. |

## 2026-11-20 — Relay direction review

| # | Decision | Detail |
|---|---|---|
| D27 | Accent seeds from the library | When a project has no brand color, the direction play proposes the accent from Sistema's palette library: a colorful palette at one of its bright middle stops (400 to 600), with two or three such stops as the options. A brand color the project already has is still a fixed point. Owner's call after rejecting petrol in the Relay re-run. |
| D28 | No count on featured items | `quality.craft.emphasis-scarce` keeps strong emphasis rarer than the quiet levels and follows the emphasis map, but sets no number of featured items per screen. "One featured item" stays only in the specimen tool's example compositions. |
| D29 | Dark surfaces step one stop | In a dark theme, text and fills start at the mirrored stop (1000 − n), which gives near-equal contrast on Sistema's ramps, and surfaces are chosen by step size: page 950, panels 900, featured 850, menus and dialogs 800, hover one stop lighter (`color.dark.surface-steps`). Mirrored surface stops (950 to 850) made the dark quiet step about seven times the light one. The owner chose one stop (option B in `comparisons/dark-steps.html`) over a new dark end value or mixed values, keeping the palette unchanged. |
| D30 | One decision for both themes | Each visual treatment is decided once and translated to dark, not tuned per theme (`opinion.both-themes`, `quality.craft.both-themes`); components are reviewed in light and dark side by side. Selection is a neutral step past hover with an accent detail, not an accent fill (`quality.craft.quiet-states`). Messages and banners sit on a neutral surface with status color in the icon, title, or edge (`opinion.status-as-detail`). From the owner's review of Relay's foundations, where the accent selected row and the status-filled messages were fine in light and far too heavy in dark. |
| D31 | The system reference is the person's choice | `components.docs-site` presents Storybook and a page in the app with what each gives and costs, recommends one for the project, and lets the person choose; it no longer says "not Storybook". Both read token values from the compiled CSS and import the real components. Relay uses Storybook, as the example that shows what Sistema produces. Owner's call. |

## 2026-11-22 — MCP server (V4.0)

| # | Decision | Detail |
|---|---|---|
| D32 | MCP packages | `mcp-handler` 2.x with `@modelcontextprotocol/server` 2.x (the MCP TypeScript SDK v2, which replaces `@modelcontextprotocol/sdk`) and `zod` 4, on Node 20 or later. It serves the 2026-07-28 MCP spec natively and falls back to stateless Streamable HTTP for older clients, from one Next.js route; no sessions, no Redis. Tools are registered with `registerTool` and full Zod schemas; prompts with `registerPrompt`. OpenTelemetry peers are optional and left out for now. The plan's `@modelcontextprotocol/sdk` 1.x line is not used. |
| D33 | Specimen joins the MCP tools | The fixed tool surface (capability model section 6) gains `specimen`, since the direction play depends on it: `search`, `read`, `next_step`, `palette`, `contrast`, `type_scale`, `specimen`. |


## 2026-11-22 — MCP clients and Agent Skills (V4.2 to V4.4)

| # | Decision | Detail |
|---|---|---|
| D34 | The copied MCP prompt calls a tool | Clients don't let the model call an MCP prompt (in Claude Code the person types `/mcp__sistema__start`), so the prompt box's MCP option says "call next_step for the "start" workflow". The server's prompts stay, for clients that list them. `next_step` leads a first call with how the workflow runs. From the V4.3 client tests. |
| D35 | One text, three channels | Workflow and play text renders for the channel it's delivered through (`RenderContext.channel`): paste-in names URLs to fetch, MCP names `next_step` and `read`, and a skill names its own `references/` files. The content files stay the same. |
| D36 | Agent Skills | One skill per workflow, `sistema-<workflow>`, built at build time and downloaded from `/skills/<name>.zip`. `SKILL.md` holds the run loop; the workflow's plays, and any play they name, are reference files; tools and guides stay hosted. Front matter uses only `name` and `description`, the fields every client reads. A downloaded skill carries no visit ID, so skill runs are counted only by their tool calls. |
| D37 | Agent pointers out of the page | The agent line at the top of every page is replaced by a "For agents" corner button whose panel stays in the HTML (fetch tools read it), and a `<link rel="alternate" type="text/markdown">` to the page's plain text. "For agents" leaves the main navigation. Owner's call. |

## 2026-11-23 — No paid test runs before launch

| # | Decision | Detail |
|---|---|---|
| D38 | Plan the harness, don't run it | Owner: Sistema is a side project, and the spend isn't worth the risk yet. v2 goes to launch without tests that cost money to run (behavior tests, the three-way comparison, tool evaluations by agent runs). Phase 5 leaves the harness designed and ready to run, and revisits it if Sistema draws enough attention or usage. The plan's Phase 5 gate (pass rates recorded, tool decisions from evidence) changes accordingly; the revised gate is in `tasks/v2/phase-5.md`. |

## 2026-11-23 — Phase 5 decisions

| # | Decision | Detail |
|---|---|---|
| D39 | Harness plan approved | `docs/v2/harness-plan.md` is the plan to pick up when usage justifies the spend (D38). Not built, not run. |
| D40 | Build the validator and dark mode mapping | Owner's call, without the evaluation runs plan 10.5 asked for (D38). Both reuse what exists: the rules registry for every required value, the color guide's dark stops (D29) as the specimen already applies them, and the contrast tool's checks. Built as tools with APIs (GET and POST), MCP tools, and pages, named in the plays that need them. |
| D41 | Web first, said plainly | "Sistema is built for web products first, with React and Tailwind as the default path. Other web stacks work with more of your agent's judgment. For native apps, the direction, foundations, and tokens apply. Components and checks are web-only for now." On how-it-works, and in `project.assess`. Broadening (a phone specimen, native token outputs, an Expo reference project) stays in the backlog. |

## 2026-11-28 — From the critical review (`docs/v2/review-critical.md`)

| # | Decision | Detail |
|---|---|---|
| D42 | Start, audit, update | The home page's choices become start, audit, and update. Audit is a new workflow for an established UI or design system: it reads and reports (what exists, what's consistent, what fails, what's missing) before changing anything, then offers to bring the system into Sistema or to fix specific findings. Owner's call. |
| D43 | Update routes | Update's routes are a radio group with one always selected. New routes: "Not sure yet" (describe it, or ask for a review and a suggestion), build a page or screen, and document the system. "Document the system" is the default selection (owner's suggestion): a concrete, low-risk result any system benefits from. |
| D44 | Tool capabilities before launch | The validator and dark mode detect token shapes they don't read and say what they can check, read DTCG object colors, and handle ramps with missing stops; the specimen gets a phone layout; the direction and existing-colors plays can preview options in the person's own app; the palette can keep a seed exactly (anchor); contrast checks translucent colors over their background. The type scale's list-of-sizes input goes to the backlog. |
| D45 | Plays top-level, topic groups | Plays becomes a top-level page (nav: Get started, Plays, Guides, Reference, Tools). Lists longer than about a dozen items whose topics mean something to the reader (guides, plays, rules) are grouped by topic, with an icon per topic and alphabetical order within each group; short lists stay flat and alphabetical. Reference uses two page patterns: a documentation page with a sticky table of contents, and an index of nested pages. |
| D46 | Tool page principles | Each tool page says first how Sistema uses the tool; the controls are a demonstration that shows the reasoning; inputs start from a good example (palette swatches); limits are stated plainly; one shared layout (full-width header, sticky inputs left, output right); results look like the rest of Sistema; the API is a footnote with the real request. Review section 6. |

## 2026-11-28 — Figma export route (V6.0)

| # | Decision | Detail |
|---|---|---|
| D47 | Figma export through native DTCG import | Sistema writes files that Figma's own variable import reads: no account token, no plugin, Professional plan and up. One file per mode per collection: a primitives collection (the ramps), and a roles collection with one file per theme whose roles alias the primitives through Figma's `com.figma.aliasData` extension. Colors as DTCG objects (sRGB, with `hex`); dimensions converted to px; durations to seconds; font families as a single name; numbers as numbers. Composite tokens (typography, shadow) have no variable type: typography splits into size, line height, and weight variables, and what can't be carried (shadows) is listed in a report, never dropped silently. The REST API is ruled out (writing needs an Enterprise full seat), and a plugin is kept as a later option if native import proves too limited. Unconfirmed until an import is tried: the exact spelling of the alias keys (the help article names them two ways) and how Figma names a mode from a file. The V6.3 gate is that import. |

**D47 follow-up (2026-11-28, V6.1):** the owner's imports settled two of the open points.
- Figma names each mode from its file name, and orders modes as the files were selected.
- Cross-collection links work by name once the target collection carries the name the link gives (Primitives).

Still open: which spelling of the alias keys Figma reads (both are written), and whether it reads descriptions.

## 2026-11-29 — Figma setup through Figma's MCP server (V7.1)

| # | Decision | Detail |
|---|---|---|
| D48 | Direct Figma setup is its own play, and Sistema ships the setup code | When Figma's MCP server is connected, a new play sets up the person's Figma file directly; the import files (D47) stay the path without it. The token pipeline's Figma step hands off to the play, and the play can be rerun alone after token changes. Figma's server writes through `use_figma`, which runs Plugin API code in the file; Sistema generates that code from the same `toFigma` result as the import files, tested like the other tools, and the agent sends it in steps. Collections and modes are named directly, links between collections use the variables themselves (`createVariableAlias`), so the "name it Primitives" step goes away. Reruns match variables by name and update them; what Sistema created is marked (shared plugin data), so it never changes or deletes anyone else's variables. `sistema.json` records the Figma file link. To confirm in V7.2: the calls work through `use_figma`, marks persist, descriptions, scopes, and code syntax are set, and a rerun adds nothing. Owner, 2026-11-29. |

| D49 | Figma setup: scopes, code syntax, styles, and where the code comes from | `/api/figma` gains `output: "setup"` (one conversion for both routes). Roles are scoped by what they're for (text roles to text and shape fills, borders to strokes, other colors to frame and shape fills, radius, spacing, and type parts to their fields). How primitives appear is the project's choice, not a default: `primitives: "scoped"` (where the roles that use them appear; the API default) or `"hidden"`; the play asks and records it in DECISIONS.md. WEB code syntax only, as the compiled custom property; palette primitives and split typography parts get none. Shadows are offered as effect styles, per theme when they differ. Owner, 2026-11-29 (V7.3 outline). Amended in V7.4: color primitives get every fill, stroke, and effect picker (per-variable use left gaps in a ramp), and non-background color roles such as status colors get all fills and strokes (fill-only kept them out of the text picker). |

| D50 | Prompts state intent; the session workflow is `update` | Copied prompts lead with what the person wants: "Use the Sistema MCP server to update my design system." and "Use Sistema to update my design system: fetch <url> and follow it." The `session` workflow is renamed `update`, matching the home page's choice and the `/update` page, so workflow IDs are the words people use (`start`, `audit`, `patterns`, `update`). The MCP server sends `instructions` at connection, and `next_step`'s description says to call it first, so a plain request starts the right workflow without the prompt naming a tool. Owner's call (2026-11-29), after the MCP prompt read as a mouthful. No outside users, so no redirect from `/raw/workflows/session`. |

| D51 | The owner's own browser visits are marked internal on request | Opening the site with `?internal` saves `sistema-internal` in localStorage, so later visits on that device get `internal-` visit IDs (and prompts copied there carry them); `?internal=off` removes it. A setting with no ID, written only for someone who asks for it, so visits stay unlinked and the D13 constraint holds for everyone else. It's for the owner's own test use and isn't published: the privacy page doesn't mention it (owner). Owner's call (2026-11-30), with the owner's MCP config moved to an `internal-` ID and the smoke test sending `test-` IDs. |

| D52 | Share-ready pages | Every page builds its metadata through `pageMetadata` (`src/lib/metadata.ts`): its title and description in the share tags, the share image, and a canonical URL. Next.js replaces a parent's `openGraph` and `twitter` wholesale when a page sets its own, which is how the home page lost its image. Tool pages, hidden from search since v1 with no recorded reason, are indexed and listed in the sitemap; `/api/` stays disallowed. A `favicon.ico` joins the SVG and PNG icons. The 404 page is a collage of tool and specimen pieces whose colors, type size, and spacing follow three controls on the page (owner's design, 2026-11-30). The share image's design is chosen from a comparison page. Share cards (owner chose C, light, without the address): every page gets its own 1200 by 630 card at /og/<path>/card.png, drawn at build time with next/og (src/lib/share) from its title, description, and a badge in its section color with the site's icon for its topic, tool, or kind. A share image is fetched once by each platform and shown to every viewer, so it can't follow light or dark; the platform prints the domain under it, so the card has no address. |
| D53 | The palette demo is a list of ramps | The palette tool's demonstration leaves the shared two-column layout (owner): the ramps run the full content width, each a compact row of inputs over its 19 stops with no gaps between them, so the gradation reads at a glance. The seed is a swatch that opens the browser's color picker with the starter swatches offered in it (a datalist; Firefox shows its plain picker), the hex typed beside it; it starts with one ramp; keeping the seed exactly is a switch with a tooltip; several ramps can be made at once (up to the API's seed limit) and export together through a split button, Tailwind by default. One request makes every ramp, anchoring by name. |
| D54 | The specimen is presented as a sample | The specimen's layouts are generic and the same for every project; only the words change. Sistema had framed them as "a screen like yours, with your words" and the review page said "{project}'s own screen", which a person working in their own repository would take to mean their product (owner). Everywhere it now says a sample screen that shows what each choice does, never the person's design or code: the play, the guides, the opinion, the review template (intro and under every rendering), the site pages, the tool descriptions for agents, and a standing note at the top of every specimen response. A blocking rule, `visual-language.specimen.presented-as-sample`, checked at the direction gate. |

## 2026-12-11 — V8.0 brief review (`docs/v2/v8-brief/review.md`)

| # | Decision | Detail |
|---|---|---|
| D55 | The headline states the practice idea positively | The brief's "A design system isn't a project. It's a practice." is the contrast-first construction `VOICE_AND_TONE.md` bans. The idea stays (a design system is ongoing work, and Sistema supports all of it); the line says what is true. The wording is chosen from a comparison page with the hero (V8.4); candidates are in the review, section 3.1. Owner, 2026-12-11. |
| D56 | Goal names on the site, request verbs unchanged | The nav and goal pages are Start, Upgrade, and Maintain, at `/start`, `/upgrade`, and `/maintain` (from today's `/start`, `/audit`, `/update`), with Library holding Plays, Guides, Reference, and Tools. Copied requests keep the verbs that describe the action ("audit my design system" begins Upgrade, "update my design system" begins Maintain), and workflow IDs don't change, so D50 holds. No redirects (no outside users). Owner, 2026-12-11. |
| D57 | The system model is drawn in SVG first | The procedural model of the design system starts as an orthographic isometric SVG renderer over a renderer-neutral scene graph: no new dependency, rendered on the server (so the no-WebGL view is the same picture), colors from CSS custom properties (light and dark for free), and each structure a focusable link to its task. WebGL is adopted only if the prototype shows a need SVG can't meet, and the swap is a renderer change. Owner, 2026-12-11. |
| D58 | Two tracks in V8 | Track A (navigation, the MCP-first starter, goal pages, the timeline built from play contracts) ships at the V8 gate. Track B (the model's concepts, prototype at `/lab`, and visual system specification) ships in production only if its specification is approved before the gate; otherwise that work opens V9 and the timeline ships alone. Owner, 2026-12-11. |

## 2026-12-12 — Refining the terraces direction (V8.5 follow-up)

| # | Decision | Detail |
|---|---|---|
| D59 | The system model renders in WebGL (replaces D57) | The refined direction (a walkway through arches, stairs against walls, structures carrying later stretches, haze with distance) needs real depth, which SVG's back-to-front drawing can only fake; the V8.5 comparison already showed layering errors. three.js, loaded only when the scene comes into view, orthographic camera. The scene description stays renderer-neutral (built from the journey model, D58 unchanged). Still images of each state, rendered at build time, serve no WebGL, first paint, and share images; the timeline stays the accessible layer. Owner, 2026-12-12. |
| D60 | Logo shapes mark approvals | When the person approves a gate, a logo shape (circle, rounded square, rounded triangle, in their brand colors) fades in above the gate's arch, rises slightly, and spins into place. The shapes mean "approved by you" and nothing else; status keeps to small success, warning, and error marks. DESIGN.md's brand-marks rule gains this one use. Owner, 2026-12-12. |
| D61 | Completion is mechanical, and a marker shows where you are | Each kind of work shows its completion through a mechanism in the path itself, taking the game only as inspiration for structures, never copying its forms or puzzles. Owner's example: color tokens are a row of raised neutral columns between two levels of path that slide down one after another, each taking a stop of the ramp, until they form a colored stairway. A single marker (a glowing orb in the primary color) shows the current position along the path. Owner, 2026-12-12. |

## 2026-12-14 — V8.4 home page

| # | Decision | Detail |
|---|---|---|
| D62 | The headline | "Build a design system. Make it better. Keep it healthy." One sentence per line, in the order of the three goals. It settles D55: it states the practice idea positively. Headings take no periods in `VOICE_AND_TONE.md`; this one keeps them, because the three sentences are the point. Owner, 2026-12-14. |
| D63 | The hero's starter is today's prompt box, MCP first | The prompt box stays as it is (three choices, Maintain's routes, the editable text, Copy). The MCP request becomes the default, and the segmented switch to a paste-in prompt moves under the box, smaller (first drawn as a link; the owner kept the segmented control). The copy event records the mode before the default changes. Owner, 2026-12-14. |

## 2026-12-14 — V8.7 world spec

| # | Decision | Detail |
|---|---|---|
| D64 | The world's visual system | `docs/v2/world-spec.md` is approved as the rules for the scene and its illustrations: grid, camera, parts, color, the orb, mechanisms, motion, composition, and how to add a step. Open there: Upgrade and Maintain scenes, Monument Valley, which illustrations. Owner, 2026-12-14. |
