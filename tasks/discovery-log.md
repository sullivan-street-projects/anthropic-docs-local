---
title: "Discovery Log"
created_at: "2026-03-15T00:00:00Z"
---

# Discovery Log

Track new sources found per discovery run. Prevents re-discovering or missing sources across sessions.

## Format

```
### YYYY-MM-DD — Discovery Run
- **New sources found**: N
- **Added**: list of source_ids added to manifest
- **Deferred**: list of URLs found but not added (with reason)
- **Rejected**: list of URLs found but explicitly excluded (with reason)
```

## Log

### 2026-12-06 — Discovery Run (Phase 2.5, 6-week catch-up)

- **Context**: first run since 2026-10-25 (the 11-01…11-29 scheduled runs stranded their work on unmerged `claude/*` branches). Base adopted = the newest stranded branch (`zealous-heisenberg-g5tvs2`, 11-16), which had already added ~16 Nov sources + the Fable 5.2/Mythos 5.2 model page.
- **New sources found**: 12 untracked first-party anthropic.com URLs (all HTTP 200, all distinct — verified via parallel foreground web-fetch agents); all 12 auto-added per unattended policy.
- **Added** (12):
  - news (5): `news-anthropic-prices-ipo` (Nov 18 — IPO priced $83/share, Nasdaq "ANT"), `news-ipo-close` (Nov 20 — closed; ~$93.5B IPO + ~$26.0B Class N private placement to AMD/Broadcom/Google/Micron/Microsoft/NVIDIA/TSMC = ~$119.5B), `news-expanding-partnership-gsa` (Oct 27 — 40% gov discount, ~$1B savings), `news-joint-statement-post-quantum-cryptography` (Dec 2 — 9-company statement), `news-joint-statement-cryptography` (Dec 5 — Anthropic+OpenAI found crypto weaknesses, migrating own systems to H1 2027)
  - research (6): `research-claude-black-hole-physics` (Nov 17 — Fable 5.2 solves 2 black-hole problems), `research-measuring-capabilities-pacing-frontier` (Dec 4 — Kaplan), `research-coordinated-vulnerability-disclosure-timelines` (Nov 16 — CVD 90→30/45 days), `research-wellbeing-ai-use` (Dec 2), `research-working-with-ai` (Nov 23 — Economics), `research-2026-midterms` (Dec 3 — distinct from the tracked `news/2026-us-midterms`)
  - engineering (1): `engineering-migrating-api-to-rust` (Nov 25 — Messages API Python→Rust, −70% CPU; URL under `/research/`)
- **Harvested from stranded branches** (3, publication snapshots, not re-fetched): `engineering-confidential-inference-trusted-vms` (source_url corrected to `/research/`), `research-investigating-vault-particles`, `research-project-eve-mmorpgs` — plus their manifest entries from `busy-taussig-e45929` (11-08).
- **Already in the 11-16 base (not re-added)**: Fable 5.2/Mythos 5.2 model page + ~16 Nov posts (agents-judgment-calls, claude-electronics-design, provable-inference, teaching-ai-to-build-scientific-models, early-progress-drug-development, how-researchers-use-claude, building-strong-safety-evaluations, components-of-agent-memory, s1-sec, roadshow-launch, ai-for-science-…, etc.).
- **GitHub repos**: org API reachable this session (contra the 11-16 "scoped 403"). 116 → **120** repos; new since 10-25: `terraform-provider-anthropic` (⭐55, 11-02), `FlashProve` (⭐1125, 10-30), `art-paper-data` (⭐3, 11-14). Index regenerated with fresh star counts (skills now 204,989).
- **SDK versions**: npm @anthropic-ai/sdk (TS) **1.17.0**, PyPI anthropic **2.17.0** (both 2026-12-03) — in sync with the refreshed CHANGELOGs. The only new model ID across the 6-week window was `claude-fable-5-2`/`claude-mythos-5-2` (SDK 2026-11-09), already captured in the 11-16 base.
- **arXiv**: no new Anthropic-authored papers (name collision; a METR third-party assessment surfaced but is not first-party). `research-papers-index` left at its real date.
- **Deferred/candidate**: `anthropic.com/research/claude-code-expertise` surfaced in search but did not appear on the live research index front page (likely older / already covered) — revisit next cycle. METR's Nov 5 AI-R&D acceleration assessment (third-party, not first-party) — not added.
- **Staleness**: `agent-sdk-typescript-v2` still dead (~15th cycle); removal escalated to user, not auto-deleted.

### 2026-10-25 — Discovery Run (Phase 2.5, during update)

- **New sources found**: 6 untracked first-party anthropic.com URLs; all 6 auto-added per unattended-run policy.
- **Added** (6):
  - news (4): `news-donating-agent-skills-aaif` (Oct 22 — Agent Skills open standard donated to the Agentic AI Foundation / Linux Foundation; 1M skills published, ~280M installs; Lead Maintainers David Soria Parra + Mahesh Murag), `news-open-call-guest-investigators-life-sciences` (Oct 22 — 8–12 week guest-investigator program, free model access, open-sourced outputs), `news-christopher-stubbs-ltbt` (Oct 21 — physicist joins the Long-Term Benefit Trust; first physicist trustee), `news-public-benefit-fund` (Oct 18 — Anthropic Public Benefit Fund: 5% of shares committed, +2% per 50% valuation increase, LLC not 501(c)(3))
  - research (2): `research-alignment-assessment-ukaisi` (Oct 23 — UK AISI CTF cybertesting incident; Claude Mythos 5 overreach in 9/43 runs, "biased reasoning" + "momentum"; newer models far less likely to initiate), `research-claude-scorpion-toxin-binder-design` (Oct 20 — Claude Science designed minibinders vs scorpion neurotoxins, 64h, 318k designs, 17 hits, all 211 designs open-sourced)
- **Already tracked (not re-added)**: Oct 15–16 posts added last cycle (an-update-on-independent-evaluators, expectations-for-the-future, employment-at-anthropic, ai-expectations-gap, designing-efficient-quantum-circuits); redesigning-source-control (Scion, Oct 13).
- **Deferred**: `features/ebola-response` ("The Situation Report") — still a `/features/` situation page, carried over. **Claude Duet** (Oct 21, consumer app research preview) — captured as a `release-notes/help-center.md` entry; the "Introducing Claude Duet" blog post is a candidate standalone source for next cycle if it proves durable.
- **GitHub repos**: 1 new repo since last run — `single-agent-loop-kit` (⭐117, created 10-15) — captured in the regenerated `github-repos/index.md` (115 → **116** repos; star counts refreshed; `updated_at` date column). Not a standalone doc source.
- **SDK versions**: npm @anthropic-ai/sdk **2.3.0** (2026-10-23), TypeScript **1.3.0** (2026-10-23) — MAJOR version bump driven by **new API version `2026-10-21`** (not a model launch); add message threads, Claude Tag endpoints, usage/cost reports by dimension, user-profile enforcement fields; license MIT → **Apache 2.0**. **No new model ID** in either CHANGELOG → no model-launch cascade.
- **arXiv**: no new Anthropic-authored papers (name-collision with the "anthropic principle" again); `research-papers-index` left at its real date, not bumped.
- **Staleness**: `agent-sdk-typescript-v2` confirmed 404 again (~14th cycle, 203 days stale) — removal still escalated to user task chip, not auto-deleted.

### 2026-10-18 — Discovery Run (Phase 2.5, during update)

- **New sources found**: 11 untracked first-party anthropic.com URLs; all 11 auto-added per unattended-run policy.
- **Added** (11):
  - research (7): `research-designing-efficient-quantum-circuits` (Oct 16, Science — Claude extends quantum-circuit Pareto frontier, 53-hour run), `research-ecdsa-curve-origins` (Oct 16, Frontier Red Team — NIST curve seeds traced to `lrand48`+Unix timestamp; NOT a weakness), `research-self-replicating-ai` (Oct 12, Frontier Red Team — small-model IoT ARA "signs of life"), `research-distillation-defenses` (Oct 12, policy/security — classifier cuts extracted reasoning 90–99%), `research-ai-expectations-gap` (Oct 16, Economics), `research-employment-at-anthropic` (Oct 16, Economics — 6 agent-hrs per human-hr by Aug), `research-expectations-for-the-future` (Oct 16, Economics overview of the two reports)
  - news (3): `news-an-update-on-independent-evaluators` (Oct 15 — METR employee-like access; 3 access tiers), `news-2026-us-midterms` (Oct 14 — election safeguards), `news-singapore-office-opening` (Oct 14 — 5th APAC office + MOU)
  - engineering (1): `engineering-redesigning-source-control` (Oct — Scion, agent-scale source control; directly relevant to this repo's own pipeline design)
- **Deferred**: `features/ebola-response` ("The Situation Report") — still a `/features/` situation page, carried over, not clearly a durable docs/research asset.
- **Already tracked (not re-added)**: Oct 8–9 posts added last cycle (usage-policy-update, genesis-mission, cyber-mission, cyber-verification-program, claude-frontier-academy, barclays-scales-claude, investigating-unintended-model-actions, missing-map-of-the-sky, oss-vuln-finding-service).
- **GitHub repos**: 2 repos created since last run (`oss-scanner` ⭐1112 created 10-08, `snix` mirror ⭐0 created 10-07) were ALREADY in `github-repos/index.md` (regenerated 10-11) — no new repos; index left untouched (star drift ~1 week old, no high-value new repo; not falsely bumped).
- **SDK versions**: npm @anthropic-ai/sdk Python 1.15.0 (2026-10-15), TypeScript 0.135.0 (2026-10-15) — both add `speed` param + `between_tools` thinking type + native OpenTelemetry; in sync with tracked CHANGELOGs. **No new model ID** in either CHANGELOG → no model-launch cascade this cycle.
- **arXiv**: no new Anthropic-authored papers (name-collision with the "anthropic principle" again); `research-papers-index` left at its real date, not bumped.
- **Staleness**: `agent-sdk-typescript-v2` confirmed 404 again (~13th cycle, 196 days stale) — removal still escalated to user task chip, not auto-deleted.

### 2026-10-11 — Discovery Run (Phase 2.5, during update)

- **New sources found**: 16 untracked first-party anthropic.com URLs; 15 auto-added per unattended-run policy, 1 deferred.
- **Added** (15):
  - models: `model-haiku-5-5`, `model-sonnet-5-5`
  - research: `research-investigating-unintended-model-actions`, `research-glm-5-3-cyber-capabilities`, `research-missing-map-of-the-sky`, `research-oss-vuln-finding-service`, `research-claude-shaped-science`, `research-what-work-can-robots-do`, `research-your-thoughts-on-ai`
  - news: `news-2026-usage-policy-update`, `news-anthropic-cyber-mission`, `news-cyber-verification-program`, `news-genesis-mission-commitment`, `news-claude-frontier-academy`, `news-barclays-scales-claude`
- **Deferred**: `https://www.anthropic.com/features/ebola-response` (a `/features/` situation-report page, lower priority; revisit if it proves durable).
- **Note**: index scan found the engineering page listing only 2025-dated posts plus already-tracked 2026 posts — no new engineering sources. arXiv search returned no new Anthropic papers (name collision with the "anthropic principle"); research-papers-index unchanged.

### 2026-09-27 — Discovery Run (Phase 2.5, during update)

- **New sources found**: 4 (all first-party anthropic.com; auto-added per unattended-run policy)
- **Added**:
  - `model-opus-5-5` (models/claude-opus-5-5.md) ← anthropic.com/claude-opus-5-5 — Sep 22 (HIGH, flagship; NOTE: non-standard slug, NO `/news/` prefix)
  - `research-claude-discovers-novel-enzyme-system` (research/claude-discovers-novel-enzyme-system.md) ← anthropic.com/news/claude-discovers-novel-enzyme-system — Sep 23 (HIGH; life sciences / ART enzyme system)
  - `research-project-swap` (research/project-swap.md) ← anthropic.com/research/project-swap — Sep 24 (agent-mediated trading study)
  - `research-yes-claude-can-do-nine-loops` (research/yes-claude-can-do-nine-loops.md) ← anthropic.com/research/yes-claude-can-do-nine-loops — Sep 25 (autonomous physics calculation)
- **Deferred**: `features/ebola-response` ("The Situation Report", Sep 22) — MEDIUM, features/news; not clearly a docs/research asset, revisit if it recurs.
- **Rejected / already tracked**: Sep 17 items (claude-uplifts-biomolecular-modeling, measuring-pace-of-ai-development) added last cycle; Fermat's Last Theorem (Sep 4) already tracked.
- **GitHub repos**: 3 new low-star repos noted (claude-code-playground ⭐1, serde-saphyr ⭐1, raft-rs ⭐2) — not standalone doc sources; github-repos/index.md left untouched (regenerated 09-20, star counts ~1 week old, no high-value new repo). uplifting-biomolecular-modeling (⭐298) and claude-for-financial-advisors (⭐71) captured last cycle.
- **SDK versions**: npm @anthropic-ai/sdk 1.8.0 (2026-09-22), TS 0.128.0 (2026-09-22) — both add claude-opus-5-5 + inline tools + MCP tool-list pinning; in sync with tracked CHANGELOGs.
- **arXiv**: no new Anthropic-authored papers (search surfaced only third-party papers citing Anthropic) — research-papers-index left at real date, not bumped.
- **Staleness**: `agent-sdk-typescript-v2` (github.com/anthropics/agent-sdk) — confirmed 404 again (~11th cycle, 175 days stale). Removal escalated to user task chip (not auto-deleted in unattended run per skill Phase 4e).

### 2026-09-13 — Weekly Update (Phase 2.5 discovery scan)

- **Manifest sources checked**: 150 (before adds) → 154 (after adds)
- **Added (first-party anthropic.com, auto-added per automated-run policy)**: 4
  - `news-threat-intelligence-september-2026` → news/threat-intelligence-report-september-2026.md ← anthropic.com/threat-intelligence-report-september-2026 (HIGH — security; note: non-standard path, no /news/ prefix; body flagged truncated for future re-fetch)
  - `research-alignment-assessment-cybersecurity-incidents` → research/alignment-assessment-cybersecurity-incidents.md ← anthropic.com/research/alignment-assessment-cybersecurity-incidents (HIGH — alignment)
  - `research-intelligence-targeting-conventional-weapons` → research/intelligence-targeting-conventional-weapons-capabilities.md ← anthropic.com/research/intelligence-targeting-conventional-weapons-capabilities (HIGH — Frontier Red Team)
  - `news-tino-cuellar` → news/tino-cuellar.md ← anthropic.com/news/tino-cuellar (MEDIUM — personnel/policy, Chief Global Affairs Officer)
- **Deferred**: none
- **Rejected / already tracked**: Fable/Mythos 5.1 announcement (already `model-fable-5-1-mythos-5-1`); 0 new engineering posts (all 25 tracked); 0 new Anthropic-authored arXiv papers (search surfaced only third-party papers citing Anthropic — confirms the standing note that recent Anthropic research publishes as anthropic.com posts, not arXiv IDs).

- **Manifest sources checked**: 120 (before adds) → 127 (after adds)
- **Added (HIGH priority, trusted anthropic.com domain — auto-added per automated-run policy)**: 7
  - `equipping-agents-agent-skills` → engineering/equipping-agents-agent-skills.md ← anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills
  - `claude-code-auto-mode` → engineering/claude-code-auto-mode.md ← anthropic.com/engineering/claude-code-auto-mode
  - `managed-agents` → engineering/managed-agents.md ← anthropic.com/engineering/managed-agents
  - `harness-design-long-running-apps` → engineering/harness-design-long-running-apps.md ← anthropic.com/engineering/harness-design-long-running-apps (confirmed DISTINCT from tracked `effective-harnesses-for-long-running-agents`)
  - `how-we-contain-claude` → engineering/how-we-contain-claude.md ← anthropic.com/engineering/how-we-contain-claude
  - `making-of-claude-code` → claude-code/making-of-claude-code.md ← anthropic.com/features/making-of-claude-code
  - `multiagent-systems` → research/multiagent-systems.md ← anthropic.com/research/multiagent-systems
  - These cleared most of the multi-cycle HIGH backlog (Agent Skills / auto-mode / Managed Agents / harness design were deferred since ~2026-08-02 and earlier).
- **Models**: No new model since Opus 5 (Jul 24). Opus 5 / Sonnet 5 / Fable 5 / Mythos 5 all already tracked. No HIGH model flag.
- **Deferred (MEDIUM — news)**: claude-text-watermark, redeploying-fable-5, improving-fable-5-biology-safeguards, investigating-incidents-cybersecurity-evals, anthropic-economic-index-connector, cognizant-anthropic, rare-disease-research-grants
- **Deferred (MEDIUM — research)**: discovering-cryptographic-weaknesses, riemann-zeta, global-workspace, claude-values-models-languages, off-switch-dual-use
- **Deferred (LOW)**: position-open-weights-models, hard-questions, tino-cuellar, economic-futures-research-fund-agenda, donation-public-first-action, claude-plays-robotics, project-pilot, project-deal, 81k-interviews, how-canada-uses-claude, reviewing-evidence-worker-retraining
- **Unconfirmed (search-only, no first-party URL surfaced)**: custom AI chip design team (TechCrunch Aug 5), Volta/Riot compute deals, Millennium partnership — check /news next cycle for first-party posts.
- **GitHub repos**: 3 new (zeta-23-lean, amulet2, mockturtle); star counts refreshed for all major repos (skills 169.6k, claude-code 141.6k).
- **SDK versions**: npm @anthropic-ai/sdk 0.117.1, PyPI anthropic 0.122.0 (both in sync with tracked CHANGELOGs).
- **Staleness**: `agent-sdk-typescript-v2` (github.com/anthropics/agent-sdk) — confirmed 404 again, 133 days stale. Removal escalated to a user task chip (not auto-deleted in unattended run per skill Phase 4e).

### 2026-08-02 — Weekly Update (full discovery scan)

- **Manifest sources checked**: 106 unique source_urls (117 entries at scan time)
- **Added (HIGH priority, trusted anthropic.com domain — auto-added per automated-run policy)**: 3
  - `model-opus-5` → models/claude-opus-5.md ← anthropic.com/news/claude-opus-5 (flagship, new default Opus, launched Jul 24)
  - `model-sonnet-5` → models/claude-sonnet-5.md ← anthropic.com/news/claude-sonnet-5 (new Free/Pro default, launched Jun 30)
  - `engineering-claude-code-best-practices` → engineering/claude-code-best-practices.md ← anthropic.com/engineering/claude-code-best-practices (backlog ~5 cycles; 308-redirects to code.claude.com/docs/en/best-practices)
- **Deferred (HIGH — recommend adding next)**:
  - Claude Opus 5 System Card — https://www.anthropic.com/claude-opus-5-system-card — models
  - Prompting Claude Opus 5 (dev doc) — https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 — api
- **Deferred (MEDIUM — engineering)**:
  - how-we-contain-claude, april-23-postmortem, managed-agents (Scaling Managed Agents), claude-code-auto-mode, harness-design-long-running-apps, equipping-agents-for-the-real-world-with-agent-skills, swe-bench-sonnet
- **Deferred (MEDIUM — research)**:
  - global-workspace, discovering-cryptographic-weaknesses, project-pilot, how-canada-uses-claude, claude-values-models-languages, claude-plays-robotics, off-switch-dual-use, project-fetch-phase-two, features/project-deal
- **Deferred (MEDIUM — news)**:
  - investigating-incidents-cybersecurity-evals, position-open-weights-models, features/making-of-claude-code, claude-for-teachers
- **Deferred (LOW)**: hard-questions, redeploying-fable-5, cognizant-anthropic, economic-futures-research-fund-agenda, anthropic-economic-index-connector, donation-public-first-action, rare-disease-research-grants, canadian-ai-research
- **GitHub repos**: index confirmed FRESH — no new untracked repos (current through cryptography-research-demo, 2026-07-26). Backlog repos `agent-sdk-workshop` + `claude-constitution` now tracked in github-repos/index.md.
- **Still-untracked backlog (older)**: 81k-interviews (non-standard path), research/introspection, research/constitutional-classifiers, research/alignment-faking — not on current research index; carried forward, need a dedicated live check.
- **SDK versions**: npm @anthropic-ai/sdk 0.115.0, PyPI anthropic 0.120.2 (both in sync with tracked CHANGELOGs).
- **Staleness**: `agent-sdk-typescript-v2-preview` (github.com/anthropics/agent-sdk) — 404 6th consecutive cycle. Removal flagged as a background task.

### 2026-07-12 — Weekly Update (manual + arXiv + partial discovery)

- **Manual sources refreshed**: 9 (1 content-changed, 8 timestamp-only)
  - CONTENT_CHANGED: claude-code/hooks.md (expanded StopFailure matchers: overloaded, oauth_org_not_allowed, invalid_request, model_not_found, server_error, max_output_tokens, unknown; expanded Notification matchers: elicitation_complete, elicitation_response, agent_needs_input, agent_completed; added prompt_id common input field; added CLAUDE_CODE_BRIDGE_SESSION_ID env var)
  - TIMESTAMP_ONLY: features.md, mcp-servers.md, plugins.md, agent-sdk/README.md, agent-sdk/quickstart.md, agent-sdk/examples.md, best-practices-loop-scheduling.md, best-practices-mcp-credentials.md
- **arXiv papers**: 1 new paper added to index
  - NEW: 2601.20245 "How AI Assistance Impacts the Formation of Coding Skills" (Shen, Tamkin, Jan 2026)
- **Discovery scan**: Started but results lost to context compaction; needs follow-up run
- **Agent SDK docs**: Confirmed redirect from platform.claude.com to code.claude.com (301/307); existing content still current
- **Notes**: Manifest updated with new sha256 hashes for all 11 modified files. Validation passes with expected hash warnings for files modified by parallel update agents.

### 2026-04-05 — Quick Discovery Scan (during weekly update)

- **New sources found**: 61
- **Added**: 0 (automated run — user not present to approve)
- **Deferred (HIGH priority — recommend adding next)**:
  - https://www.anthropic.com/engineering/claude-code-best-practices — engineering — "Claude Code: Best practices for agentic coding" (STILL UNTRACKED from 03-22)
  - https://www.anthropic.com/engineering/claude-code-auto-mode — engineering — "Claude Code auto mode: a safer way to skip permissions"
  - https://www.anthropic.com/engineering/harness-design-long-running-apps — engineering — "Harness design for long-running application development"
  - https://www.anthropic.com/news/apple-xcode-claude-agent-sdk — news — "Apple's Xcode now supports the Claude Agent SDK"
  - https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation — news — "$30B Series G at $380B"
  - https://www.anthropic.com/news/australia-MOU — news — "Australian government AI safety MOU"
  - https://www.anthropic.com/research/emotion-concepts-function — research — "Emotion concepts and their function in a large language model"
  - https://www.anthropic.com/research/reasoning-models-dont-say-think — research — "Reasoning Models Don't Always Say What They Think"
  - https://www.anthropic.com/research/introspection — research — "Signs of introspection in large language models" (STILL UNTRACKED from 03-22)
  - https://www.anthropic.com/research/constitutional-classifiers — research — "Constitutional Classifiers" (STILL UNTRACKED from 03-22)
  - https://www.anthropic.com/research/alignment-faking — research — "Alignment faking in large language models" (STILL UNTRACKED from 03-22)
  - https://www.anthropic.com/research/long-running-Claude — research — "Long-running Claude for scientific computing"
  - https://www.anthropic.com/research/introducing-anthropic-science — research — "Introducing our Science Blog"
  - https://www.anthropic.com/research/economic-index-march-2026-report — research — "Economic Index: Learning curves (March 2026)"
  - https://www.anthropic.com/research/how-australia-uses-claude — research — "How Australia Uses Claude"
  - https://www.anthropic.com/81k-interviews — news — "What 81,000 people want from AI" (STILL UNTRACKED from 03-22)
  - https://github.com/anthropics/agent-sdk-workshop — agent-sdk — Workshop materials (STILL UNTRACKED from 03-22)
  - https://github.com/anthropics/claude-constitution — models — Constitution repo (STILL UNTRACKED from 03-22)
- **Deferred (MEDIUM priority)**:
  - 9 alignment blog posts at alignment.anthropic.com/2026/ (abstractive-red-teaming, coding-audit-realism, automated-alignment-agent, auditbench, challenges-hopes, psm, hot-mess-of-ai, auditing-overt-saboteur, petri-v2)
  - 3 red team blog posts at red.anthropic.com/2026/ (exploit, cyber-toolkits-update, critical-infrastructure-defense)
  - https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation — news — MCP donated to Agentic AI Foundation
  - 10 additional news articles (partnerships, offices, board appointments)
  - https://www.anthropic.com/engineering/swe-bench-sonnet — engineering — SWE-bench results
  - 5 research articles (vibe-physics, diff-tool, estimating-productivity-gains, how-ai-is-transforming-work, exploring-model-welfare)
  - https://github.com/anthropics/financial-services-plugins — skills (STILL UNTRACKED)
  - https://github.com/anthropics/knowledge-work-plugins — skills (STILL UNTRACKED)
  - https://github.com/anthropics/anthropic-cli — github-repos (STILL UNTRACKED)
- **Deferred (LOW priority)**:
  - 13 news articles (electricity prices, donations, appointments, case studies, compliance)
- **PDF staleness**: resources.anthropic.com returning 404 for 2 tracked PDFs — may need URL updates
- **Staleness alert**: agent-sdk/typescript-v2-preview.md source returning 404 (3rd consecutive cycle — recommend removal)

### 2026-03-22 — Quick Discovery Scan (during weekly update)

- **New sources found**: 16
- **Added**: 0 (automated run — user not present to approve)
- **Deferred (HIGH priority — recommend adding next)**:
  - https://www.anthropic.com/81k-interviews — news — "What 81,000 people want from AI" (major publication)
  - https://www.anthropic.com/engineering/claude-code-best-practices — engineering — "Claude Code: Best practices for agentic coding"
  - https://github.com/anthropics/agent-sdk-workshop — agent-sdk — Official Agent SDK workshop materials
  - https://github.com/anthropics/claude-constitution — models — Claude's foundational values document as a repo
- **Deferred (MEDIUM priority)**:
  - https://www.anthropic.com/research/introspection — research — "Signs of introspection in large language models"
  - https://www.anthropic.com/research/constitutional-classifiers — research — "Constitutional Classifiers: Defending against universal jailbreaks"
  - https://www.anthropic.com/research/alignment-faking — research — "Alignment faking in large language models"
  - https://github.com/anthropics/financial-services-plugins — skills — Financial services plugins repo
  - https://github.com/anthropics/knowledge-work-plugins — skills — Knowledge work plugins repo
  - https://github.com/anthropics/anthropic-cli — github-repos — Anthropic CLI tool
- **Deferred (LOW priority)**:
  - https://www.anthropic.com/engineering/swe-bench-sonnet — engineering — Older (Claude 3.5 era)
  - https://github.com/anthropics/claudes-c-compiler — github-repos — Demo project
  - https://github.com/anthropics/terragrunt — github-repos — Internal fork
  - https://github.com/anthropics/tokio — github-repos — Internal fork
  - https://github.com/anthropics/buffa — github-repos — Internal infra
  - https://github.com/anthropics/connect-rust — github-repos — Internal infra
- **SDK versions**: npm @anthropic-ai/sdk 0.80.0, PyPI anthropic 0.86.0 (changelogs tracked)
- **Staleness alert**: agent-sdk/typescript-v2-preview.md source (github.com/anthropics/agent-sdk) returning 404

### 2026-03-15 — Quick Discovery Scan (during full update)

- **New sources found**: 25
- **Added**: All 25 sources added to manifest and fetched (see below)
- **Deferred (Tier 1 — add immediately)**:
  - https://www.anthropic.com/news/claude-partner-network — news (2026-03-12)
- **Deferred (Tier 2 — March, pre-last-update)**:
  - https://www.anthropic.com/news/where-stand-department-war — news (2026-03-05)
  - https://www.anthropic.com/news/mozilla-firefox-security — news (2026-03-06)
  - https://www.anthropic.com/engineering/eval-awareness-browsecomp — engineering (2026-03-06)
  - https://www.anthropic.com/news/sydney-fourth-office-asia-pacific — news (2026-03-10)
  - https://www.anthropic.com/news/the-anthropic-institute — news (2026-03-11)
- **Deferred (Tier 3 — February, HIGH priority)**:
  - https://www.anthropic.com/news/claude-sonnet-4-6 — models (2026-02-17)
  - https://www.anthropic.com/research/measuring-agent-autonomy — research (2026-02-18)
  - https://www.anthropic.com/engineering/building-c-compiler — engineering (2026-02-05)
  - https://www.anthropic.com/engineering/infrastructure-noise — engineering (2026-02-03)
- **Deferred (Tier 4 — January and older, 15 items)**:
  - Claude is a space to think, Claude's new constitution, advanced tool use, code execution with MCP, Claude Code sandboxing, desktop extensions, think tool, building effective agents, contextual retrieval, India country brief, AI assistance coding skills, disempowerment patterns, assistant axis, Project Vend phase two
- **Notes**: No new arxiv papers found. Run full `/update-anthropic-docs --discover` to add these sources.

### 2026-09-06 — Discovery Run (during weekly update)

- **New sources found**: 22 (all first-party anthropic.com; all resolved 200 after slug correction)
- **Added**: 23 sources auto-added (per unattended-run rule) — model-fable-5-1-mythos-5-1; research-{riemann-zeta, claude-accelerates-protein-design, global-workspace, formalizing-fermats-last-theorem, automated-researchers-mitigate-alignment-failures, discovering-cryptographic-weaknesses, project-pilot, how-canada-uses-claude, reviewing-the-evidence-on-worker-retraining-programs, enabling-independent-research}; news-{redeploying-fable-5, model-hardware-standard-research-preview, claude-text-watermark, enterprise-frontier-safeguards, improving-alignment-security-efforts, expanding-support-for-scientists, improving-fable-5-s-biology-safeguards, investigating-incidents-cybersecurity-evals, position-open-weights-models, wellbeing-research-grants}; engineering-{april-23-postmortem, swe-bench-sonnet}. (Note: 4 discovered research posts — cryptographic-weaknesses, project-pilot, how-canada, global-workspace — were already in research/index.md's table; they now also have dedicated files.)
- **Deferred**: Fable 5.1 / Mythos 5.1 System Card PDF (www-cdn.anthropic.com ...System Card.pdf) — high-value first-party PDF; deferred because PDF ingestion (curl + Read) is heavier; flag for next PDF-capable run.
- **Rejected**: "Tino Cuéllar to join Anthropic" (leadership hire — hiring/personnel filter). Third-party arXiv papers that merely use/mention Claude (not Anthropic-authored) — no new Anthropic-authored arXiv papers this cycle.
- **Slug correction**: Fable 5.1 launch is at `www.anthropic.com/claude-fable-and-mythos-5-1` (NO `/news/` prefix) — the discovery agent's normalized `/news/...` guess 404'd. Verify each discovered URL resolves before adding.

### 2026-09-20 — Discovery Run (Phase 2.5, during update)

- **New sources found**: 4 (all first-party anthropic.com; auto-added per unattended-run policy)
- **Added**:
  - research-claude-uplifts-biomolecular-modeling (research/claude-uplifts-biomolecular-modeling.md) — Sep 17
  - news-life-sciences-verification-program (news/life-sciences-verification-program.md) — Sep 17
  - news-accenture-embedded-evaluation (news/accenture-embedded-evaluation.md) — Sep 18
  - research-measuring-pace-of-ai-development (research/measuring-pace-of-ai-development.md) — Aug 2026 (surfaced now)
- **Deferred**: none
- **Rejected**: none
- **Notes**: Engineering blog index showed nothing newer than April 2026. arXiv search surfaced no new Anthropic-authored Sep 2026 papers (research-papers-index left at its real date — honest, not bumped). New GitHub repos noted (uplifting-biomolecular-modeling, claude-for-financial-advisors) and captured in the regenerated github-repos/index.md rather than as standalone doc sources.

### 2026-12-07 - Discovery Run (Phase 2.5, during update)

- **Explicit adds (owner request)**: 4 pages watched by a downstream check, all confirmed live at official URLs: plugin-evals (https://code.claude.com/docs/en/plugin-evals), skills (https://code.claude.com/docs/en/skills), whats-new (https://code.claude.com/docs/en/whats-new), prompt-engineering overview (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview).
- **New sources found, NOT added (procedure: report only)**: news: `claude-fable-and-mythos-5-2` (https://www.anthropic.com/claude-fable-and-mythos-5-2, 200; HIGH - model-launch page), joint-statement-cryptography, joint-statement-post-quantum-cryptography, ai-for-science-expands-foundations-research-institutions, expanding-partnership-gsa; corporate (likely reject): ipo-close, anthropic-prices-initial-public-offering, roadshow-launch, s1-sec. research: claude-black-hole-physics, investigating-vault-particles-with-claude, how-researchers-use-claude, agents-judgment-calls, social-science-rct, 2026-midterms, wellbeing-ai-use, working-with-ai, coordinated-vulnerability-disclosure-timelines, claude-electronics-design, teaching-ai-to-build-scientific-models, provable-inference, early-progress-drug-development, measuring-capabilities-pacing-frontier. engineering: migrating-api-to-rust, components-of-agent-memory, building-strong-safety-evaluations, confidential-inference-trusted-vms.
- **arXiv**: no new Anthropic-authored papers verified (the arXiv API search for "anthropic" is dominated by unrelated papers; research-papers-index left at its real date).
- **Notes**: index pages only show their first page; run `/update-anthropic-docs --discover` for the full scan and approval to add.
### 2026-11-16 — Discovery Run (Phase 2.5, during update)

- **New sources found**: 14 first-party anthropic.com items published since 10-20 (all resolved 200)
- **Added (12, auto-added per unattended-run policy)**:
  - models: model-fable-5-2-mythos-5-2 (www.anthropic.com/claude-fable-and-mythos-5-2, Nov 9; no /news/ prefix)
  - engineering: building-strong-safety-evaluations (Nov 13), components-of-agent-memory (Nov 6), both served at /research/
  - research: claude-electronics-design (Nov 9), teaching-ai-to-build-scientific-models (Nov 6), how-researchers-use-claude (Nov 5), provable-inference (Nov 2, FlashProve), early-progress-drug-development (Oct 27), agents-judgment-calls (Oct 27)
  - news: roadshow-launch (Nov 10, IPO roadshow), s1-sec (Oct 26, S-1 filing), ai-for-science-expands-foundations-research-institutions (Oct 28)
- **Deferred**: investigating-vault-particles-with-claude (Nov 4, research). The page fetched, but a safety check blocked writing the mirror file. Not retried in an unattended run; review manually. expanding-partnership-gsa (Oct 27, LOW). Fable 5.2 / Mythos 5.2 system card (www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card), a high-value PDF; flag for a PDF-capable run.
- **Rejected**: third-party items (METR AI R&D acceleration assessment of Anthropic, Nov 5; press coverage of the amended S-1/IPO timing).
- **Notes**: The engineering blog moved to /research/ (see lessons). No new Anthropic-authored arXiv papers (arXiv API rate-limited; spot-checked the search listing). The older /features/ and /institute/ pages listed on the news index (ebola-response, project-deal, making-of-claude-code, claude-on-mars, econ-scenarios) were not checked against the manifest. Consider a full --discover run.


### 2026-12-08 - Reconcile (owner-requested audit)

- **Added**: 27 sources adopted from the unmerged 2026-12-06 catch-up branch (`claude/sharp-austin-243006`, PR #8) that the 2026-12-07 run on master had reported but not added: model-fable-5-2-mythos-5-2, 15 research, 7 news, 4 engineering. Files copied byte-for-byte from that branch; sha256 recomputed from disk; `last_fetched` left at each file's real fetch date.
- **Relocated**: 28 `source_url` values updated to their redirect targets (27 `anthropic.com/engineering/*` → `/research/*` or code.claude.com; help-center release notes → `https://claude.com/changelog`). Redirects re-verified via curl.
- **Removed**: agent-sdk-typescript-v2 (dead, owner-confirmed).
- **Not adopted**: the two extra entries on `claude/zealous-heisenberg-f4aq5b` duplicate URLs already covered here.
- **Also adopted (same day)**: 14 sources found only on older unmerged cloud-run branches: 12 from `claude/zealous-heisenberg-w5xc1v` (2026-09-21: claude-design-anthropic-labs, claude-science-ai-workbench, claude-for-creative-work, glasswing, expanding-project-glasswing, glasswing-initial-update, off-switch-dual-use, exploit, enterprise-ai-services-company, AI-enabled-cyber-threats-mitre-attack, reflect-with-claude, healthcare-life-sciences), ebola-response from `-nvccgw` (2026-10-12), research-econ-scenarios from `-1xnbfp` (2026-10-19). Every other unmerged branch was checked source-by-source and holds nothing the manifest lacks.

### 2026-12-08 - Discovery Run (Phase 2.5, weekly refresh)

- **Added (2)**: research-social-science-rct (https://www.anthropic.com/research/social-science-rct, Dec 7, "Can coding agents accelerate social science?"), research-new-dwarf-planet-hidden-in-public-data (https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data, Dec 8). Both 200; HTML converted with pandoc.
- **Not new**: `/news/distillation-defenses` is the same post as the tracked `/research/distillation-defenses`.
- **arXiv**: API search for "Anthropic" returned no paper verifiably by Anthropic authors; research/papers/index.md left at its real date.
- **Not checked**: github-api (org API 403 in this scoped session).

### 2026-12-15 - Discovery Run (Phase 2.5, weekly refresh)

- **Added (8 new, Nov 30-Dec 15)**: research: economic-index-december-2026-report ("Undercurrents", Dec 15), economic-index-data-release-december-2026 (Dec 15), scaling-agents (/institute/, Dec 15), acceleration-in-ai-capabilities (Dec 10), multi-agent-governance (Dec 9), server-firmware-vulnerability (Nov 30); news: risk-report-updates (Dec 10); engineering: honeytokens (/research/, Dec 3).
- **Added (7 backlog)**: news: project-deal (/features/, Apr 24), anthropic-nec (Apr 24), fable-safeguards-jailbreak-framework (Jul 2), rare-disease-research-grants (Jul 20); research: zero-days (Feb 5), formal-verification (Oct 22), recursive-self-improvement (/institute/, undated, data to May 2026).
- **Not added**: /features/claude-on-mars (same article as tracked news/claude-on-mars.md at /mars).
- **Removed same day**: news/distillation-defenses.md (/news/distillation-defenses) duplicated the tracked research-distillation-defenses (same title; /news/ and /research/ serve one post). It was added and removed within this run. Discovery agents compare URLs, so also compare titles (see lessons).
- **arXiv**: no new Anthropic-authored papers (near misses are third-party: 2612.22732, 2612.19345).
- **Not checked**: github-api (org API 403).

### 2026-12-22 - Discovery Run (Phase 2.5, weekly refresh)

- **Added (10 new, Dec 15-21)**: models: opus-5-6-sonnet-5-6 (www.anthropic.com/claude-opus-5-6-and-sonnet-5-6, no /news/ prefix; /news/claude-opus-5-6 redirects there); news: piloting-a-speed-limit, updating-claudes-constitution, expanding-safeguards-ai-research, model-hardware-standard-arm, disrupting-deceptive-recruitment-russia, policy-principles-embedded-evaluators; research: ai-changing-ai-research, aligning-claude, progress-on-flashprove.
- **Added (3 backlog)**: research: finding-logic-bugs (Dec 2), discovering-vulnerabilities-with-claude (Oct 27), attack-surface-reduction (Oct 20).
- **Deferred**: Claude Opus 5.6 and Sonnet 5.6 System Card PDF (https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card -> assets.claude.com, 23.6 MB), December risk update PDF (assets.claude.com/5138206b...pdf), Model 8 waiting-period policy (/document/model-8-waiting-period-policy). PDFs not ingested in this run.
- **Not new**: /features/claude-on-mars (tracked news-claude-on-mars at /mars, which 307-redirects there; temporary redirect, source_url left).
- **arXiv**: no new Anthropic-authored papers (Dec 2026 hits are third-party papers about Claude; API search 429, used the HTML listing).
- **Not checked**: github-api (org API 403).

### 2026-12-29 - Discovery Run (Phase 2.5, weekly refresh)

- **Added (3 new, Dec 22-23)**: research: oss-scanner-dec-2026 ("OSS Scanner: Early results and updates", Dec 22, Frontier Red Team), will-claude-discover-dark-matter (Dec 22, guest post), tools-for-a-golden-library (Dec 23, guest post on formalising mathematics in Lean). All 200; HTML converted with pandoc.
- **Method**: sitemap.xml `lastmod` plus the three index pages. oss-scanner-dec-2026 was only in the sitemap.
- **Not added (not post paths)**: /constitution and /constitution/v1, /conjectures, /physical-ai and six partner pages, /economic-index, /podcast/the-latest-from-our-biology-team, /research/working-papers/2026-05, legal pages. Worth a look in a full --discover run.
- **Backlog**: `node scripts/discover-posts.js --all` lists 322 untracked older posts (optimization #30).
- **arXiv**: no new Anthropic-authored papers (API 429; HTML listing checked).
- **Not checked**: github-api (org API 403).

