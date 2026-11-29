---
title: "Writing mechanics"
description: "Capitalization, punctuation, numbers, grammar, and inclusive language for interface copy."
topic: content
sources:
  - { source: polaris, url: "https://polaris.shopify.com/content/grammar-and-mechanics" }
  - { source: mailchimp, url: "https://styleguide.mailchimp.com/grammar-and-mechanics/" }
  - { source: carbon, url: "https://carbondesignsystem.com/guidelines/content/writing-style/" }
  - { source: atlassian, url: "https://atlassian.design/foundations/content/language-and-grammar" }
  - { source: mailchimp, url: "https://styleguide.mailchimp.com/writing-for-accessibility/" }
related:
  - guide.content.voice-and-tone
  - guide.content.ui-copy-patterns
last_reviewed: 2026-11-28
---

# Writing mechanics

## Where Sistema stands

Mechanics are the small choices that make a product read as one: capitals, punctuation, numbers, and grammar. Polaris, Mailchimp, Carbon, and Atlassian agree on most of them, and Sistema uses that shared practice as its default. Where they differ, the guide says so and the product picks one. A product's own style guide can override any of these, with the reason recorded.

## Capitalization

**Sentence case for all interface text:** buttons, labels, headings, navigation, dialog titles, tabs, and tooltips. Capitalize the first word and proper nouns only. All four systems use it. Carbon gives the reason: sentence case keeps proper nouns recognizable, which title case blurs.

| Do | Don't |
|---|---|
| Add new product | Add New Product |
| Billing settings | Billing Settings |
| Export as CSV | Export As CSV |

**Proper nouns keep their capitals:** product and company names, people, places.

**Don't capitalize for emphasis.** Carbon declines to mark "important" words with capitals, since importance is a judgment each writer makes differently. Use bold, sparingly, when emphasis is needed.

**Don't write words in capitals.** Text in capitals reads more slowly, because letter shapes are less distinct, as Carbon notes. Two exceptions: abbreviations (CSV, API, PDF), and a short label of a few words that a type role sets in capitals with `text-transform` and extra letter spacing. The text itself stays in sentence case, so screen readers and translation handle it normally. Whether to use such labels at all is a product's choice.

## Punctuation

**One-sentence labels take no period:** buttons, labels, navigation, headings, titles. **Text of two or more sentences takes normal punctuation:** helper text, error bodies, descriptions. Polaris and Atlassian state this; Mailchimp and Carbon follow it.

| No period | Periods |
|---|---|
| Button: Save changes | Error: Payment failed. Update your card. |
| Heading: Order details | Help: This applies to everyone. It takes effect now. |

**Use the serial comma** ("tasks, files, and comments"). All four systems do. It removes ambiguity in lists and is the safer default for translation.

### Exclamation marks

**Rarely, and never in errors, warnings, or failures** (`content.errors.no-exclamation`). Carbon and Mailchimp allow one for good news at most; Polaris keeps them for real enthusiasm; Atlassian avoids them in interface text altogether. A first milestone can earn one. Routine confirmations and loading messages can't.

**Use contractions.** All four recommend them for a natural tone: "don't", "it's", "you're". Legal text and other formal writing can follow their own conventions.

**Write "and", not "&",** except in a name that contains it. Atlassian notes that "&" translates poorly.

**Hyphens join compound modifiers** before a noun ("high-risk order"). **Dashes:** prefer rewriting the sentence; interface text rarely needs one. If you use them, pick one style for the product.

## Numbers

All four systems prefer numerals in interface text.

- Numerals throughout: "3 items", not "three items".
- Separators in large numbers, following the locale: 12,000 in US English.
- The % sign, not "percent".
- Ranges: Atlassian writes "to", Polaris an en dash. Choose one per product.
- Times follow the product's locale and audience, in one format throughout: "7 am" and "7:30 pm" in US English, "07:00" and "19:30" where the 24-hour clock is usual. Record the choice in VOICE_AND_TONE.md.

## Grammar

**Active voice.** "Admins control access", not "Access is controlled by admins". All four prefer it. Carbon accepts the passive when the system acts and the person is beside the point.

**Address the person as "you".** All four use the second person: "your account", "you have 3 items". Atlassian avoids "my" in labels ("my projects"), since in a shared product it's unclear whose. Never write "the user" in interface text.

**Write for the reader's level.** Polaris aims for a low reading level; Carbon and Mailchimp ask for the simplest words that suit the audience. Define a technical term the first time it appears, and keep internal team words out.

**Skip "simply", "easily", "just", and "obviously".** They add nothing, and they tell someone who finds the task hard that they shouldn't.

## Inclusive and accessible writing

**Don't rely on position.** "The button on the left" and "see above" fail when the layout changes, on a phone, or with a screen reader. Name the thing instead. Mailchimp's accessibility guide covers this.

**Link text says where it goes,** because screen reader users often move from link to link. "Read the accessibility guide", not "Click here"; "View your orders", not "Learn more" on its own.

**Alt text:** describe what an informative image tells the reader; give a decorative one empty alt text (`alt=""`); summarize what a chart shows, not how it looks.

**Gender-neutral language.** "They" for a person whose gender isn't known. Mailchimp, Atlassian, and Carbon all ask for it.

## Keeping it lean

Every word earns its place. Before shipping copy, ask whether it can say the same in fewer words, and whether each word helps the person act. Carbon, Polaris, and Atlassian each make this point in their own way.

Common cuts:

- "In order to" becomes "to".
- "At this time" goes.
- "We wanted to let you know that…" goes; start with the news.
- "You can" before an action goes; state the action.
- "Please" before an instruction in a label goes.

Lean isn't cold. Warmth comes from the right word at the right moment, not from extra ones.

## Failure modes

- **Title Case Buttons** beside sentence-case headings.
- **Exclamation marks in errors.**
- **Three formats for the same time or range** across screens.
- **"Click here" links,** meaningless out of context.
- **Instructions by position** that break on a phone.

## Checking the work

- Every label, button, and heading is in sentence case, without a final period.
- No error, warning, or failure has an exclamation mark.
- Numbers, ranges, and times use one format, recorded in VOICE_AND_TONE.md.
- Every link names its destination.
