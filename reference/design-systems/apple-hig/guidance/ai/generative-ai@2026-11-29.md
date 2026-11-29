---
system: apple-hig
category: design-systems
topic: generative-ai
content_type: guidance
status: latest
version_label: "HIG Generative AI, change log June 8, 2026"
retrieved: 2026-11-29
source_url: https://developer.apple.com/design/human-interface-guidelines/generative-ai
license: public documentation, no open licence stated (tier 2)
tags: [apple, hig, generative-ai, transparency, feedback]
---

# Generative AI (Human Interface Guidelines)

Notes from Apple's HIG page on generative AI (new June 2025; updated June 2026 with refining results and feedback during generation).

## Best practices

- Design responsibly; consider direct and indirect effects.
- Keep people in control: they stay in charge of decisions; honor requests in scope; handle sensitive content carefully.
- Inclusive: models favor the most common data, so watch for bias and stereotypes.
- Offer generative features only where they bring clear value (time saved, better communication, creativity).
- The experience should still work when AI isn't available or the person doesn't use it; offer a non-AI fallback where possible.

## Transparency

- Say where the app uses AI, so people can choose knowingly. Never let people think they're dealing with content or a person that is human when it's AI. Follow disclosure rules in each region.
- Set expectations about what the feature can and can't do (a short introduction; for open-ended features, example uses).

## Privacy

Choose on-device or server models for the feature's needs; ask permission before using personal data, use the minimum, and say how it's used and stored.

## Inputs

- Guide people with example inputs that show what's possible.
- Hallucinations: models can produce plausible but made-up content, often with details such as dates or facts about people. Say clearly that AI content may contain errors; scope requests narrowly; avoid asking for facts the model can't verify; avoid AI content where an error could harm someone.
- Get permission before irreversible or risky actions; don't automate destructive ones.

## Outputs

- Make generated results easy to refine or revert, and confirm when a correction takes effect. Edit, Undo, Retry, or Adjust controls sit near the generated content.
- When a request is blocked or the result is poor, coach the person toward a better request (Image Playground's example says it can't use that description); offer example requests.
- Reduce harmful outcomes through design and testing; avoid reproducing copyrighted content.
- Latency: generative models are slow, so design a loading experience or generate in the background.
- During generation, specific status messages ("Summarizing key themes from your notes") help more than a vague "Processing…".
- Consider offering several meaningfully different results to choose from.

## Continuous improvement

- Let people give feedback on outputs, always voluntary, placed where it doesn't interrupt; a quick positive and negative choice (thumbs up and down), with a way to give detail for complex issues.
- Keep the feature adaptable as models change.
