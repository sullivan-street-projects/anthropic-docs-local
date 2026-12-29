---
title: "Dianne Penn on Lenny's Podcast: Token maxing, the jagged edge, and living in the future (Jul 26, 2026)"
source_url: "https://www.lennysnewsletter.com/p/anthropics-first-technical-pm-on"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "claude-code"
---

# Dianne Penn on Lenny's Podcast

**Who:** Dianne Penn, Anthropic's first technical product manager and head of product for the research and Labs teams, interviewed by Lenny Rachitsky
**When and where:** July 26, 2026, [Lenny's Podcast](https://www.lennysnewsletter.com/p/anthropics-first-technical-pm-on)
**What this is:** a summary of the practices in the interview, not documentation and not a transcript. Timestamps come from the podcast's automatic transcript. She speaks mostly about product and research work rather than Claude Code itself. For how each practice compares with the docs, see [Best practices from Anthropic staff](../../docs/best-practices-from-staff.md).

## Evals and feedback

- **Evals are the new PRDs** (0:59, explained from 41:30). Her team defines the user problem as an eval rather than a written spec, because an eval is something researchers can act on and measure each new model against.
- **Read the transcripts of what failed** (42:56). Instead of taking feedback like "Claude hallucinated" at face value, read the trajectory and work out what kind of failure it was: a missed tool call, the wrong facts from the right document, overconfidence. The eval should also include cases where Claude should not fail.
- **Start small** (45:36). Her early example: complaints that Claude "doesn't follow instructions" turned out to be mostly about JSON output, so she wrote 30 to 40 failing examples as the first eval set and ran it on every new model.
- **Keep PRDs for alignment and the unknown** (48:14). Each model still gets a PRD, mostly to align product, engineering, legal and safety teams. PRDs also help on ambiguous bets where there are no user pain points yet.

## Planning for better models

- **Ask what changes when a much better model arrives** (1:25 and 34:48). She asks her team to imagine "Claude 8" and check that what they are building today still makes sense then.
- **Hold the theme firmly and the prototype loosely** (from 24:00). Labs keeps a strong view on the area and a weak one on the exact prototype. Ideas that don't work yet are revisited one or two model generations later.

## Working with Claude

- **Aim for experiments, not token spend** (20:48). She treats tokens as the input and experimentation as the goal, and says there's no substitute for using every new model yourself.
- **Experiment in public** (21:39). Sharing attempts in an open channel lets others try variations, and useful uses emerge faster. If you don't enjoy it, pair with someone who does (54:31).
- **Go deep on one or two tools** (56:25) rather than trying every new product.
- **Managers stay hands-on** (50:43). She owns one or two workstreams herself at each model launch to keep her sense of what the models can do (52:13), and gives senior hires the same onboarding as junior ones.
- **Form your own view first, then work with Claude** (1:02:04). When her own judgment matters, she writes her point of view first and uses Claude to challenge it. She values Claude pushing back (1:03:40).
- **Hand off standard writing and become the reviewer** (1:02:22). For documents like monthly business reviews, she is building a skill so Claude writes them and she acts as "a reviewer and a verifier" (1:02:55).
- **A coaching skill for hard conversations** (59:23). She uses a skill based on the book *Crucial Conversations* to prepare for difficult conversations as a manager.
