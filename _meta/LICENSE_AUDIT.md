# LICENSE_AUDIT.md
# Design System Knowledge Base — License Compliance Audit

**Audit date:** 2026-05-13
**Auditor:** LLM-assisted
**Scope:** All Tier 3 sources identified in KB content. Triggered by Task 6.10.

---

## Audit methodology

For each Tier 3 source:
1. Fetched the source URL and checked for license/copyright statements on the main page and any linked license/legal/about pages
2. Assessed whether KB content is synthesis (references mathematical/scientific facts, describes concepts, does not reproduce prose verbatim) or substantial reproduction (copies text, tables, or analysis from the source)
3. Documented tier classification and a compliance verdict in the relevant `_index.md` Source Map

---

## Sources audited

### 1. bottosson.github.io/posts/oklab/

**Used in:** `kb/reference/foundations/color/perceptual-models@2026-05-12.md`

**License findings:**
- Code (C++ implementation): MIT License + public domain option. License text at `bottosson.github.io/misc/License.txt`. Explicitly: "Permission is hereby granted, free of charge, to any person obtaining a copy..."
- Article prose: No copyright notice for the prose. No license statement for the article text. No "all rights reserved" claim.

**KB content assessment:**
The KB file synthesizes the mathematical properties of the OKLab color space: what it optimizes for, how it compares to HSL and CIELAB, and its practical implications for design systems. It does not reproduce Spencer Mortensen's prose or analysis verbatim. The OKLab formula and perceptual uniformity properties are scientific facts and mathematical relationships — not copyrightable expression.

**Verdict: Cleared.** Tier 3 synthesis with attribution. Code is MIT. Prose has no copyright claim. No replacement needed.

---

### 2. spencermortensen.com/articles/typographic-scale/

**Used in:** `kb/reference/foundations/typography/type-scales@2026-05-13.md`

**License findings:**
- Footer: "Copyright © 2011. All rights reserved."
- No license granted. No Creative Commons. No fair use statement. No contact for permissions noted.

**KB content assessment:**
The KB file covers modular type scale mathematics: the concept of geometric sequences, the ratio table (1.067 through 1.618), the musical interval naming convention (major second, minor third, etc.), how optical size affects ratio selection, and how design systems apply these concepts. The mathematical ratios themselves (1.125, 1.333, 1.414, etc.) are mathematical constants — not copyrightable. The musical interval naming for type scale ratios is a convention documented across the field (Bringhurst, Brown, and others). Our synthesis describes the mathematical structure of modular scales without reproducing Spencer's specific written analysis.

**Verdict: Acceptable as synthesis.** "All rights reserved" applies to the creative expression of the article (word choice, analysis, examples), not to mathematical facts. Ratios are not copyrightable. The concept of modular scales and their mathematical properties are documented in many places. **However:** to reduce reliance on this source and strengthen the citation base, supplement with modularscale.com (Tim Brown & Scott Kellum, Apache-licensed tool) as an additional citation in the type-scales file. This is tracked as a plan item, not a blocking issue.

**Action required:** Non-blocking. Add modularscale.com reference to type-scales `_index.md` Source Map when that source is evaluated.

---

### 3. practicaltypography.com

**Used in:**
- `kb/reference/foundations/typography/type-scales@2026-05-13.md`
- `kb/reference/foundations/typography/legibility@2026-05-13.md`

**License findings:**
- Legal page (`practicaltypography.com/legal.html`): "© 2010–26 Matthew Butterick. No part of this book may be reproduced without written permission from me. Reproductions that qualify as fair use under U.S. copyright law do not require permission."

**KB content assessment:**
The KB files reference Practical Typography as a source for established legibility principles:
- Line height minimum of 1.5× for body text
- Optimal measure of 45–90 characters per line
- 16px minimum for body text
- Letter-spacing behavior at different size ranges

None of these are Matthew Butterick's original inventions. These principles are:
- **Line height 1.5×**: Also stated in WCAG 1.4.8 (AAA success criterion), and in Bringhurst's *Elements of Typographic Style* (widely considered the canonical typographic reference)
- **45–90 character measure**: From Bringhurst, widely cited in web typography literature for decades
- **16px body minimum**: A practical web convention documented across W3C CSS specs, browser defaults, and accessibility research
- **Letter-spacing**: Well-documented in type design literature

Our KB content synthesizes these established principles as established standards, citing Practical Typography as one of multiple sources documenting them. This qualifies under fair use: the synthesis is educational, transformative, and does not substitute for the book.

**Verdict: Acceptable under fair use.** The specific typographic principles cited are established canon, not Butterick's original contributions. Fair use applies to educational synthesis of established facts. **Plan:** Supplement with webtypography.net (*The Elements of Typographic Style Applied to the Web*) and Google Fonts Knowledge, both already in `_meta/PENDING_SOURCES.md`. These will provide additional, more permissively-licensed citations for the same content once crawled and vetted.

**Action required:** Non-blocking. Add webtypography.net and Google Fonts Knowledge citations once those pending sources are evaluated (see `_meta/PENDING_SOURCES.md`).

---

## Summary

| Source | Tier | Verdict | Action |
|---|---|---|---|
| bottosson.github.io/posts/oklab/ | 3 | **Cleared** — code is MIT; prose has no copyright claim; content is mathematical synthesis | None |
| spencermortensen.com/articles/typographic-scale/ | 3 | **Acceptable** — mathematical ratios not copyrightable; synthesis does not reproduce analysis | Non-blocking: add modularscale.com as supplementary citation |
| practicaltypography.com | 3 | **Acceptable under fair use** — principles are established typographic canon; fair use applies to educational synthesis | Non-blocking: supplement with webtypography.net + Google Fonts Knowledge (pending in PENDING_SOURCES.md) |
| linear.app/now (interface redesign, 2026-11-20) | 3 | **Flagged, pending audit**: company blog, no licence; used for principles (restrained chrome, generated themes) | Synthesis with attribution only; audit before VF |
| stripe.com/blog/accessible-color-systems (2026-11-20) | 3 | **Flagged, pending audit**: company blog, no licence | Synthesis with attribution only; audit before VF |
| nngroup.com visual hierarchy (2026-11-20) | 3 | **Flagged, pending audit**: all rights reserved; research findings and established principles | Synthesis with attribution only; audit before VF |
| joshwcomeau.com designing shadows (2026-11-20) | 3 | **Flagged, pending audit**: technique article, no licence; techniques are not copyrightable, wording is | Synthesis with attribution only; no code or wording reproduced |
| rauno.me interaction design (2026-11-20) | 3 | **Flagged, pending audit**: essay, no licence | Synthesis with attribution only |
| emilkowal.ski great animations (2026-11-20) | 3 | **Flagged, pending audit**: essay, no licence | Synthesis with attribution only |

**Blocking violations:** None.

**Non-blocking actions outstanding:**
1. Evaluate modularscale.com (Tim Brown & Scott Kellum) and add as supplementary citation in type-scales
2. Crawl and evaluate webtypography.net (in PENDING_SOURCES.md)
3. Crawl and evaluate Google Fonts Knowledge — Foundations of Web Typography (in PENDING_SOURCES.md)

---

## Scope note — design system and standards sources

This audit covers only the three Tier 3 sources identified prior to this audit. All other KB sources are:
- **Tier 1** (W3C specs, WCAG): Explicitly licensed under W3C Document License
- **Tier 2** (design system official doc sites, official GitHub repos, official npm packages): Official public documentation from system maintainers — synthesis-acceptable per AGENTS.md policy

No Tier 1 or Tier 2 compliance issues were identified. Full source map documentation has been added to the two `_index.md` files covering foundations content.

---

## Source-closeness audit: color, tokens, typography, visual quality, voice (V3.5, 2026-11-20)

The standard is the backlog's "Originality and attribution" item: each guide's structure and decision guidance are Sistema's own; close reference to one source is marked where it appears; no passage reproduces a source's wording, structure, or examples closely enough to be recognized, unless quoted and credited.

**Method.** Each guide was rewritten in Sistema's own template (where Sistema stands; options and how to choose; rules; worked example from Sistema's reference project; failure modes; checking). During the rewrite, each passage that leaned on one source was checked against that source's reference notes in `reference/`, and the two fit-review flags were resolved. This was done by the drafting agent, not by an independent reviewer; a reader comparison against the original pages before VF remains worthwhile.

| Guide | Findings | Resolution |
|---|---|---|
| Color | Material's tonal-shift table presented as general practice; the four models described in single-system terms | Tonal shift attributed to Material where it appears, and replaced by Sistema's own stop mirroring; the models are a comparison table naming the systems that use each; Stripe credited for contrast-targeted color where the idea first appears; Radix credited for accent-matched grays |
| Palette generation | Contrast-targeting is Stripe's approach, credited only in the source list | Marked as following Stripe where it first appears; the three rules are Sistema's own (D26) |
| Tokens | Tier model common to several systems | Named as shared by Atlassian, Material, and Spectrum, not one system's framework; examples are Relay's own |
| Typography | Fit review 2: Material's five-role set presented as general practice | Already removed in an earlier pass; naming approaches each name the systems that use them; the worked example is Relay's |
| Visual quality | Built on impeccable's "AI slop" framing, first-order and second-order categories, and some of its deterministic bans (Apache 2.0) | Retitled and restructured around Sistema's craft baseline; the reflex and family framing and the bans credited to impeccable where they appear; the commitment levels moved into the color guide as chroma by color presence |
| Voice and tone | Fit review 2: "plainspoken" and "genuine" are Mailchimp's named voice traits; verbatim Mailchimp quotes under a CC BY-NC 4.0 licence | Licence confirmed and recorded (tier 1, non-commercial: paraphrase only); the traits credited to Mailchimp in the guide, the rule, and the play; the quotes in the voice and writing guides paraphrased |

**Still to audit:** the other guides (done in V5.9, below), and the plays, opinions, and rules, as the backlog item describes.

## Source-closeness audit: the remaining guides (V5.9, 2026-11-28)

Same standard and method as V3.5: each passage that leaned on one source was checked against the reference notes in `reference/`, and the guides due for review were rewritten in Sistema's template. Done by the drafting agent; a reader comparison against the original pages before VF remains worthwhile.

| Guide | Findings | Resolution |
|---|---|---|
| LLM compatibility | Credited only to the DESIGN.md format, though most of it is Sistema's own advice; naming examples contradicted Sistema's roles; line-count targets stated as fact | Rewritten as Sistema's defaults with reasons; the DESIGN.md section credits the format where used; numbers presented as starting points |
| AI interface patterns | Credited to the DESIGN.md format, which has nothing on the subject; specifics (timings, row counts, retry counts) with no source | Credits removed: the guide now says the field is unsettled and states Sistema's defaults with reasons, unsourced; invented specifics removed. Sourcing it is a backlog item |
| Voice and tone | Verbatim quotes from Carbon, Polaris, and Atlassian (tier 2: synthesis only) | Paraphrased, each credited by name where used; Mailchimp traits still credited (V3.5) |
| UI copy patterns | Verbatim quotes from tier 2 sources; a Carbon sentence about "importance" quoted out of context; examples that echoed Polaris and Carbon | Paraphrased with credit; the out-of-context quote removed; all examples rewritten across three kinds of product |
| Writing mechanics | Verbatim tier 2 quotes; Mailchimp's own examples (CC BY-NC, paraphrase only) and Atlassian's product list reused | Paraphrased with credit; the borrowed examples replaced with Sistema's own |
| Depth | Material's tonal-elevation model and tone values presented as general practice; a short Fluent quote | Material credited where the tonal model is described, with Sistema's own stops as the example; Fluent paraphrased |
| Motion | Material's standard easing curves given uncredited; Carbon's productive and expressive split presented as general; only two sources, neither used in the text | Carbon's motion page fetched (from its website source; Firecrawl returned nothing) into a reference note; productive and expressive credited to Carbon, its curves given as a credited example, Material's curves removed; Emil Kowalski credited for ease-out, short durations, interruptibility, and reduced motion keeping fades |
| Shape | Material and Atlassian listed but unused; Radix credited | Material's and Atlassian's named scales and Material's full-radius buttons credited where described |
| Spacing and layout | Base-unit claims about Material and Carbon with no support in the notes; a verbatim Fluent quote | Unsupported claims removed; Radix and Atlassian scales stated from the notes and credited; Fluent paraphrased |
| Accessibility floor | Built on WCAG's success criteria (W3C Document License) | No change: following the standard's structure is expected, and it's credited |
| Components | Each approach named with the systems that use it | No change |
| Visual language overview | Practices credited to three or more systems each | No change |
| Visual direction page format | Sistema's own template | No change |

**Still to audit:** the plays, opinions, and rules.

## Source-closeness audit: plays, opinions, and rules (VF.0, 2026-11-29)

Same standard as V3.5 and V5.9. Method: every mention of a named system in the 45 plays, 33 opinions, and 12 rule files was checked against the reference notes; every long quoted passage was read for borrowed wording; the opinion bodies and rule statements were read for frameworks taken from one source. Done by the drafting agent.

| Item | Findings | Resolution |
|---|---|---|
| Plays | Systems named only as things to work with (a Tailwind config, shadcn/ui setup, Base UI, Radix, React Aria); Mailchimp credited for the baseline voice traits in `content.voice-and-tone`; quoted strings are Sistema's own prompts and examples | No change |
| `opinion.status-as-detail` | Says Atlassian, Polaris, and Material use tinted message backgrounds; the notes support Atlassian (danger background tokens) and Material (`error-container` for banners), not Polaris | Polaris removed from the claim |
| `opinion.short-motion` | The point about keyboard-driven menus is Emil Kowalski's, uncredited (the motion guide credits him elsewhere, not on its matching line) | Credited in the opinion and on the guide's line |
| `opinion.elevation-by-role`, `radius-by-size`, `consistent-rhythm`, `text-tones` | Credit Geist, Radix, Linear, and Apple by name; each claim checked against the notes | No change |
| Other opinions | Sistema's own reasoning; defaults stated as Sistema's | No change |
| Rules | Sistema's own requirements. Accessibility values come from WCAG through the registry's parameters. `content.voice.baseline` credits Mailchimp. The quality bans use Impeccable's terms (first-order reflexes, opacity-derived containers; Apache 2.0) and cite the visual quality guide, which credits it | No change |

## AI interface guide sourced (VF.0, 2026-11-29)

`guide.ai.ui-patterns` had no sources (V5.9). Three were brought in through the intake process:

| Source | Licence | Used for |
|---|---|---|
| Carbon for AI (website source on GitHub; Firecrawl returned nothing) | Tier 2, synthesis only | Marking AI content with one recognizable label that opens an explanation; dropping the AI marking once a person edits, with a way back |
| Apple HIG, Generative AI (Firecrawl) | Tier 2, synthesis only | Never presenting AI content as a person's; warning that content can be wrong; specific progress messages; coaching after a declined request; a non-AI fallback; voluntary, unobtrusive feedback; edit, undo, and retry near the content; alternative results |
| Google People + AI Guidebook, Explainability + Trust (Firecrawl) | CC BY-NC-SA 4.0, paraphrase only | Trust matched to reliability; confidence scores hard to read and possibly misleading; categories or alternatives instead; showing confidence only where it changes decisions |

Each is credited by name where used. Streaming behavior, layout, and input details remain Sistema's defaults with reasons, and the guide says so.

