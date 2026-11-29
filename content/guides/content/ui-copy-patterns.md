---
title: "UI copy patterns"
description: "Patterns for interface copy: buttons, navigation, forms, errors, empty states, confirmations, and progressive disclosure."
topic: content
sources:
  - { source: polaris, url: "https://polaris.shopify.com/content/actionable-language" }
  - { source: polaris, url: "https://polaris.shopify.com/content/error-messages" }
  - { source: carbon, url: "https://carbondesignsystem.com/guidelines/content/writing-style/" }
  - { source: atlassian, url: "https://atlassian.design/foundations/content/language-and-grammar" }
  - { source: mailchimp, url: "https://styleguide.mailchimp.com/voice-and-tone/" }
related:
  - guide.content.voice-and-tone
  - guide.content.writing-mechanics
last_reviewed: 2026-11-28
---

# UI copy patterns

## Where Sistema stands

Each kind of interface text has its own job, so each has its own pattern. Polaris, Carbon, Atlassian, and Mailchimp agree on most of them: buttons say what happens, navigation names places, errors say what went wrong and how to fix it, and confirmations name the consequence. Sistema adopts that shared practice. Where the systems differ, this guide says so.

The examples come from three kinds of product: a project tool, a shop, and a mobile fitness app.

## Buttons and actions

**Start with a verb, and name the thing when the context doesn't.** Polaris and Atlassian both ask for verbs that read as instructions, and Atlassian for the plain form of the verb, not "-ing".

| Do | Don't |
|---|---|
| Save changes | OK |
| Add product | Submit |
| Invite teammate | Proceed |
| Log workout | Go |
| Export report | Click here |

**Drop the noun when the context already names it.** "Delete" in a dialog titled "Delete this project?" is clear; "Delete" alone in a list of projects isn't.

**Use the verb, not a phrase around it.** "Select" for "Make a selection", "Request" for "Submit a request". Atlassian also leaves out articles in labels: "Create password", not "Create a password".

**Name destructive actions for what they do.** "Delete account" or "Cancel subscription", never a softer word such as "Update" or "Manage". A person about to lose something should see that in the button.

## Navigation

**Name places with nouns.** Navigation goes somewhere; buttons do something. Polaris draws this line explicitly.

| Do | Don't |
|---|---|
| Settings | Manage settings |
| Orders | View orders |
| Workouts | See your workouts |

Keep labels to one or two words, so they scan and fit on a phone.

## Forms

**Labels are short nouns:** "Full name", "Email address", "Company (optional)". Not instructions ("Enter your full name").

**Helper text answers what the person needs to know first,** or isn't there. Don't repeat the label.

| Do | Don't |
|---|---|
| At least 8 characters | Enter your password |
| Changes start with the next billing period | Subscription plan |
| Used to estimate calories burned | Weight |

**Placeholders show a format, at most.** They disappear when typing starts, so they never hold anything the person needs, and never replace a label.

## Error messages

All four systems ask the same of an error message:

1. **Say what went wrong,** specifically. "Invalid" tells the person nothing, as Polaris notes.
2. **Say how to fix it.**
3. **Use the details you have:** the field, the number, the date, what the person entered.
4. **Don't over-apologize.** Mailchimp, Polaris, and Atlassian all warn against it. "Something went wrong" says as much as "Sorry, something went wrong" in fewer words.
5. **Stay calm.** No exclamation marks and no jokes (`content.errors.no-exclamation`); Carbon also asks for as few words as will do.

A heading, if there is one, states the effect, never just "Error", a code, or "Oops". The body says what happened, then what to do. Add a button when recovery needs one, named for the action.

| Do | Don't |
|---|---|
| Your session expired. Sign in to continue. | An error occurred. Please try again. |
| That email is already in use. | Invalid email. |
| To publish, fix 2 fields: price and title. | There are 2 errors on this page. |
| Couldn't sync this workout. It's saved on your phone and will sync when you're online. | Sync failed! |

## Empty states

Say what will appear here, why it's empty now, and what to do first.

| Situation | Empty state |
|---|---|
| A new project board | No tasks yet. Add one, or import from a spreadsheet. |
| A date range with no data | No sales in this range. Try a longer range. |
| A fitness app's first day | Your workouts will show here. Log one to see your week. |
| A search with no results | No results for "widget". Check the spelling or search all categories. |

"Nothing here" with no next step, and "No data available", leave the person stuck.

## Confirmations

A confirmation before a consequential action says what will happen, whether it can be undone, and what to press.

- **Title:** the action, not a question. "Delete this project", not "Are you sure?"
- **Body:** the consequence, specifically. "This deletes the project and its 48 tasks for everyone. You can't undo this."
- **Buttons:** the action, named exactly, and a way out. Never "Yes" and "No".

| Do | Don't |
|---|---|
| Delete project / Cancel | Yes / No |
| Archive campaign / Keep active | Proceed / Go back |

Polaris puts it the same way: describe the effect of the change, not only ask for permission.

## Please and thank you

Use them when the person is genuinely being asked to wait or put out, not as filler. Carbon advises leaving them out of interface text by default, since in some cultures they can read as inappropriate.

| Fits | Filler |
|---|---|
| Importing 2,000 contacts. This can take a few minutes. | Please choose a plan to continue. |

## Progressive disclosure

Show what the person needs for this step, and keep the rest a click away. Polaris recommends focusing on the one thing to know or do next and splitting long tasks into steps.

Use it for options most people never need, settings that apply only in some cases, and detail for experienced users. Never use it to hide something the person must know before acting, such as a fee or a permanent consequence.

## Failure modes

- **Generic buttons** ("OK", "Submit") that don't say what happens.
- **Soft words on destructive actions,** so people delete what they meant to keep.
- **Errors that blame or joke,** or say only "Invalid".
- **Empty states with no next step.**
- **"Are you sure?"** with no consequence named.

## Checking the work

- Every button starts with a verb and says what happens.
- Every error names the problem and the fix, with no exclamation mark.
- Every empty state has a next step.
- Every destructive confirmation names the action and whether it can be undone.
