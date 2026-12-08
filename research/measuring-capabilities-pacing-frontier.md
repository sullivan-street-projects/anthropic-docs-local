---
title: "Measuring model capabilities for pacing the frontier"
source_url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier"
source_type: "web-extracted"
fetched_at: "2026-12-06T00:00:00Z"
category: "research"
---

# Measuring model capabilities for pacing the frontier

- **Author:** Jared Kaplan, Co-founder and Chief Science Officer, Anthropic
- **Published:** December 4, 2026

Kaplan responds to a proposal by OpenAI Chief Scientist Jakub Pachocki (published the prior month) that uses pretraining loss as a basis for pacing limits on frontier development. Anthropic shares its own pretraining loss curve and argues loss has three drawbacks as a sole limit:

1. **It misses gains from RL.** For example, GPT-4.5 has lower loss than o3 (≈0.876 vs 0.902) yet a lower AECI score (137 vs 149).
2. **It can be gamed** through training choices.
3. **A loss-only limit would push labs toward more RL**, which the post argues may be riskier.

The post cites automated audit misalignment scores that improve with pretrained model size: Haiku 5.5 at 3.19, Sonnet 5.5 at 3.10, Opus 5.5 at 2.79, and Fable 5.2 at 2.67. It proposes tracking several measures together — overall capability (ECI), ability to evade monitors, and how much AI speeds up AI research — with embedded evaluators. The evidence is described as preliminary.
