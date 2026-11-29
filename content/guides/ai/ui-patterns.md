---
title: "AI interface patterns"
description: "Patterns for interfaces that show AI output: who said what, streaming, uncertainty, input, errors, and feedback."
topic: ai
sources:
  - { source: carbon, url: "https://carbondesignsystem.com/guidelines/carbon-for-ai/" }
  - { source: apple-hig, url: "https://developer.apple.com/design/human-interface-guidelines/generative-ai" }
  - { source: google-pair, url: "https://pair.withgoogle.com/chapter/explainability-trust/" }
related:
  - guide.components.architecture
  - guide.content.ui-copy-patterns
last_reviewed: 2026-11-29
---

# AI interface patterns

## Where Sistema stands

Interfaces that show AI output are still settling. A few systems now publish guidance, among them Carbon for AI, Apple's guidelines on generative AI, and Google's People + AI Guidebook, and they agree on the basics: say where AI is at work, keep people in control of what it produces, and explain without getting in the way. The finer patterns, such as how a streaming response behaves, haven't converged. Where this guide goes beyond the published guidance, it gives Sistema's default and the reason.

The patterns apply to chat, to generated drafts inside a document or form, and to AI features in a data tool. Where your product works differently, keep the reason and change the pattern.

Four of them are rules, because each protects trust or control: people can tell who said what, AI-generated content is marked, a response can be stopped, and a failure can be retried without retyping.

## Who said what

**Make the person's messages and the AI's distinct at a glance** (`ai.ui.sources-distinct`). Use at least two signals, so the difference doesn't rest on color alone: alignment or position, a different surface role, and a name or icon where position isn't enough (narrow screens, dense layouts, screen readers, which need the sender in text).

**Group a run of messages from one sender.** Show the name or icon once per run, and again when the sender changes or after a long pause.

**Mark AI-generated content wherever it sits beside human writing** (`ai.ui.generated-content-marked`): a summary in a ticket, a suggested reply, a drafted paragraph. Apple's guidelines put it plainly: never let people believe content is a person's when AI wrote it. A text label ("Generated", "Draft") is the minimum. Carbon goes further, with one recognizable AI label on every AI-generated value, which also opens a short explanation of what the AI did ([Carbon for AI](https://carbondesignsystem.com/guidelines/carbon-for-ai/)).

**Show when a person has taken it over.** Once someone edits a generated value, it's theirs: Carbon drops the AI marking at that point and offers a way back to the generated version. Where a person reviews a draft, show when it has been accepted or edited, so readers know a person stands behind it.

## Streaming

**Show that a response has started** before the first words arrive, in the place the response will appear. A pause with nothing on screen reads as a failure. If the wait is long, say what's happening: Apple suggests a specific message ("Summarizing your notes") over a generic "Processing" ([Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)).

**Let text arrive as it streams,** and replace the waiting indicator with the text, not alongside it. Don't use a skeleton: it promises a size, and generated content has none.

**Render formatting as it arrives.** AI responses often contain lists, code, and tables. Render them, and make sure half-finished formatting (an open code block, a table missing rows) doesn't break the page. Code gets the monospace face on its own surface; links look like links; wide tables scroll inside their container rather than being cut off. Show the person's own input as they typed it.

**Keep the page still while it grows.** If the person is at the bottom, follow the new text. If they scroll up to read, stop following and offer a way back to the latest. Never move messages above the one being written.

**Show actions when they work.** Copy, retry, and feedback appear when the response is complete, not while it streams.

## Uncertainty

**Say that AI content can be wrong** where people rely on it for facts. Apple's guidelines warn that models produce plausible details that are made up, such as dates and facts about people, and ask products to say so and to keep AI away from facts it can't check.

**Signal uncertainty only when it matters,** or people learn to ignore it: claims about recent events, answers drawn from conflicting sources, or when the person asks whether something is right. Rewriting, summarizing, and formatting don't need it. Google's People + AI Guidebook frames the goal as trust that matches how reliable the system is, no more and no less ([Explainability + Trust](https://pair.withgoogle.com/chapter/explainability-trust/)).

**Say it in words and show sources.** A link to where a claim came from helps more than any indicator. Avoid warning colors for ordinary uncertainty, which alarm more than they inform. Be wary of percentages: the guidebook notes that confidence scores are hard for people to read, that a high one can lead people to accept a result without checking, and that a few categories (high, medium, low) or the main alternatives often serve better. Show confidence only where it changes what people do.

## Input

**Make the input easy to find and always in reach.** A text area that grows with the message up to a limit, then scrolls; a visible send button, since Enter alone fails people who need it for new lines; Enter to send and Shift+Enter for a new line, or whatever the product documents.

**Let people stop a response** (`ai.ui.stop-generation`). While it generates, the send button becomes a labeled Stop, next to the input, not in a menu. Keep the partial response on screen after stopping.

**Show context the AI will use.** Attached files appear in the input before sending; where history or context runs out, say so before it's cut, not after.

## Errors

AI features fail in their own ways. Name the kind in plain words, following the content guide's error pattern.

| What happened | What to say |
|---|---|
| No response, or it timed out | Something went wrong, and a retry |
| A usage limit | The limit, and when it resets |
| The request was declined | That it can't help with this, without internal detail, and how to ask differently where that would work |
| The AI feature is unavailable | What still works without it |
| The response stopped partway | Keep what arrived, marked as incomplete |

Apple's guidelines ask for both of the last kinds: coach people toward a request that will work, and keep the product usable when AI isn't, with a way to do the task without it where possible.

**Retry in place** (`ai.ui.retry`). A failed response offers retry on the message itself, resending what the person wrote, with the same waiting state as the first try. If retries keep failing, offer another way forward.

## Feedback

**Give each response a quick rating** where the product learns from it, shown after the response completes, with a selected state that confirms it was recorded. Apple's guidelines describe the same: feedback that is always voluntary, placed where it doesn't interrupt, a quick positive or negative choice, and room for detail when something went badly wrong. A short follow-up on a poor rating is optional and skippable.

**Keep correcting close to the content.** Edit, undo, and retry sit next to what was generated, and a change shows that it took effect, as Apple recommends. Offering two or three different results to choose from is another way to keep the person in charge, where the feature suits it.

**Copy and regenerate** belong on the response's action row. Copy takes the text as written, with its formatting marks, and confirms. Regenerate replaces the response; on earlier messages, make clear which version the conversation continues from.

## Failure modes

- **Color as the only difference** between the person's messages and the AI's.
- **Generated text passed off as human,** with no label beside human writing.
- **No way to stop** a long or wrong response.
- **Retry that clears the input,** so the person types it all again.
- **The page jumping** while someone reads earlier messages.
- **Confidence everywhere,** so it means nothing where it matters.

## Checking the work

- Turn off color (grayscale): who said what is still clear.
- Start a response and stop it: the stop control is labeled and the partial text stays.
- Make a request fail: retry is on the message and keeps what was written.
- Scroll up while a response streams: the page stays put.
- AI-generated content beside human writing carries a label.
