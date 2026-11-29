---
title: "AI interface patterns"
description: "Patterns for interfaces that show AI output: who said what, streaming, uncertainty, input, errors, and feedback."
topic: ai
sources: []
related:
  - guide.components.architecture
  - guide.content.ui-copy-patterns
last_reviewed: 2026-11-28
---

# AI interface patterns

## Where Sistema stands

Interfaces that show AI output are still settling. Design systems haven't converged on these patterns, so what follows are Sistema's defaults, each with its reason. They apply to chat, to generated drafts inside a document or form, and to AI features in a data tool. Where your product works differently, keep the reason and change the pattern.

Four of them are rules, because each protects trust or control: people can tell who said what, AI-generated content is marked, a response can be stopped, and a failure can be retried without retyping.

## Who said what

**Make the person's messages and the AI's distinct at a glance** (`ai.ui.sources-distinct`). Use at least two signals, so the difference doesn't rest on color alone: alignment or position, a different surface role, and a name or icon where position isn't enough (narrow screens, dense layouts, screen readers, which need the sender in text).

**Group a run of messages from one sender.** Show the name or icon once per run, and again when the sender changes or after a long pause.

**Mark AI-generated content wherever it sits beside human writing** (`ai.ui.generated-content-marked`): a summary in a ticket, a suggested reply, a drafted paragraph. A text label ("Generated", "Draft") is the minimum. Where a person reviews the draft, show when it has been accepted or edited, so readers know a person stands behind it.

## Streaming

**Show that a response has started** before the first words arrive, in the place the response will appear. A pause with nothing on screen reads as a failure.

**Let text arrive as it streams,** and replace the waiting indicator with the text, not alongside it. Don't use a skeleton: it promises a size, and generated content has none.

**Render formatting as it arrives.** AI responses often contain lists, code, and tables. Render them, and make sure half-finished formatting (an open code block, a table missing rows) doesn't break the page. Code gets the monospace face on its own surface; links look like links; wide tables scroll inside their container rather than being cut off. Show the person's own input as they typed it.

**Keep the page still while it grows.** If the person is at the bottom, follow the new text. If they scroll up to read, stop following and offer a way back to the latest. Never move messages above the one being written.

**Show actions when they work.** Copy, retry, and feedback appear when the response is complete, not while it streams.

## Uncertainty

**Signal uncertainty only when it matters,** or people learn to ignore it: claims about recent events, answers drawn from conflicting sources, or when the person asks whether something is right. Rewriting, summarizing, and formatting don't need it.

**Say it in words and show sources.** A link to where a claim came from helps more than any indicator. Avoid warning colors for ordinary uncertainty, which alarm more than they inform, and percentages, which look precise without being calibrated.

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
| The request was declined | That it can't help with this, without internal detail |
| The AI feature is unavailable | What still works without it |
| The response stopped partway | Keep what arrived, marked as incomplete |

**Retry in place** (`ai.ui.retry`). A failed response offers retry on the message itself, resending what the person wrote, with the same waiting state as the first try. If retries keep failing, offer another way forward.

## Feedback

**Give each response a quick rating** where the product learns from it, shown after the response completes, with a selected state that confirms it was recorded. A short follow-up on a poor rating is optional and skippable.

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
