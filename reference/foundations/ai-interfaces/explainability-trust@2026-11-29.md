---
system: google-pair
category: foundations
topic: explainability-trust
content_type: guidance
status: latest
version_label: "People + AI Guidebook, Explainability + Trust chapter"
retrieved: 2026-11-29
source_url: https://pair.withgoogle.com/chapter/explainability-trust/
license: CC BY-NC-SA 4.0 (paraphrase only, full attribution)
tags: [ai, explainability, trust, confidence, google-pair]
---

# Explainability and trust (People + AI Guidebook)

Notes from the Explainability + Trust chapter of Google's People + AI Research (PAIR) guidebook. Paraphrased only: the licence is non-commercial.

## Calibrated trust

The aim is for people to trust the system as much as it deserves, not more: explanations can raise or lower trust depending on the stakes. Over-trust in a confident wrong answer is the risk in high-stakes cases.

## Explanations

- Explain what the system does and what data it uses, at the level people need for their decision.
- Partial explanations (the main factors) often serve better than complete ones.
- In high-stakes cases, give the reason behind a recommendation.
- Failure and low-confidence cases are covered in the Errors + Graceful Failure chapter.

## Confidence displays

Show how sure the system is, and what else it considered. Forms:
- the few most likely options (N-best);
- a numeric level (a percentage);
- categories, such as high, medium, and low.

Statistical confidence is hard for people to understand; there's open research on how to show it usefully.

## Whether to show confidence

Test whether it helps before showing it. Consider not showing it when:
- it doesn't change what people do (more detail without a clear action confuses);
- it could mislead, for example a high number leading people to accept a result without checking.

## How to show it

Choose by the action it should inform:
- categories need carefully chosen cut-offs;
- numbers need people to understand what they mean;
- the N-best options suit cases where alternatives are useful.
