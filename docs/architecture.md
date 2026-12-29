---
title: "Architecture Overview"
generated_at: "2026-12-29T14:12:01.689Z"
generator: "scripts/generate-architecture.js"
---

# Anthropic Docs Local - Architecture

> Auto-generated from manifest.json on 2026-12-29

## Overview

| Metric | Value |
|--------|-------|
| Total Sources | 284 |
| Research Papers | 14 |
| Categories | 12 |
| Schema Version | 1.0.0 |
| Last Full Update | 2026-12-29T00:00:00Z |
| Last Discovery Run | 2026-12-29T00:00:00Z |

## Source Types Distribution

| Type | Count | Description |
|------|-------|-------------|
| github-raw | 8 | Direct fetch from GitHub raw URLs |
| github-api | 1 | GitHub API endpoint parsing |
| web-extracted | 264 | WebFetch with content extraction |
| manual | 9 | Agent-synthesized from internal docs |
| arxiv-pdfs | 2 | Downloaded PDF papers |

## Review Status Distribution

| Status | Count | Description |
|--------|-------|-------------|
| auto | 255 | High-confidence sources, auto-trusted |
| needs-review | 0 | Should be periodically human-verified |
| human-verified | 0 | Recently verified by human |

## Categories

### agent-sdk

| File | Source Type | Confidence |
|------|-------------|------------|
| [Agent SDK README](../agent-sdk/README.md) | manual | 0.85 |
| [Agent SDK Quickstart](../agent-sdk/quickstart.md) | manual | 0.85 |
| [Agent SDK Examples](../agent-sdk/examples.md) | manual | 0.85 |

### api

| File | Source Type | Confidence |
|------|-------------|------------|
| [API Overview](../api/overview.md) | web-extracted | 0.85 |
| [Messages API](../api/messages-api.md) | web-extracted | 0.85 |
| [Tool Use Guide](../api/tool-use.md) | web-extracted | 0.85 |
| [Vision API](../api/vision.md) | web-extracted | 0.85 |
| [Streaming API](../api/streaming.md) | web-extracted | 0.85 |
| [API Errors](../api/errors.md) | web-extracted | 0.85 |
| [Adaptive Thinking](../api/adaptive-thinking.md) | web-extracted | 0.9 |
| [Server-Side Context Compaction](../api/compaction.md) | web-extracted | 0.9 |
| [Context Windows](../api/context-windows.md) | web-extracted | 0.9 |
| [Models Overview](../api/models-overview.md) | web-extracted | 0.9 |
| [Migration Guide - Claude 4.6](../api/migration-guide.md) | web-extracted | 0.9 |
| [Extended Thinking](../api/extended-thinking.md) | web-extracted | 0.9 |
| [Effort Parameter (Fast Mode)](../api/effort-parameter.md) | web-extracted | 0.9 |
| [Memory Tool](../api/memory-tool.md) | web-extracted | 0.9 |
| [Web Search Tool](../api/web-search-tool.md) | web-extracted | 0.9 |
| [Prompt Engineering Overview](../api/prompt-engineering-overview.md) | web-extracted | 0.9 |

### claude-code

| File | Source Type | Confidence |
|------|-------------|------------|
| [Claude Code README](../claude-code/README.md) | github-raw | 0.95 |
| [Claude Code CHANGELOG](../claude-code/CHANGELOG.md) | github-raw | 0.95 |
| [Claude Code Features](../claude-code/features.md) | manual | 0.85 |
| [Claude Code Hooks](../claude-code/hooks.md) | manual | 0.85 |
| [Claude Code MCP Servers](../claude-code/mcp-servers.md) | manual | 0.85 |
| [Claude Code Plugins](../claude-code/plugins.md) | manual | 0.85 |
| [Boris Cherny Personal Setup (Jan 2)](../claude-code/best-practices.md) | web-extracted | 0.9 |
| [Boris Cherny Team Tips (Jan 31)](../claude-code/boris-thread-jan31.md) | web-extracted | 0.9 |
| [CLAUDE.md Instructions Template (Community)](../claude-code/claude-md-instructions.md) | web-extracted | 0.85 |
| [Claude Code Guide for Designers — Felix Lee](../claude-code/felix-lee-designer-guide.md) | web-extracted | 0.9 |
| [Best Practices: /loop Command & Scheduling](../docs/best-practices-loop-scheduling.md) | manual | 0.9 |
| [Best Practices: MCP Credential Management & Access Control](../docs/best-practices-mcp-credentials.md) | manual | 0.9 |
| [Claude Code Scheduled Tasks](../claude-code/scheduled-tasks.md) | web-extracted | 0.9 |
| [Effective Context Engineering for AI Agents](../claude-code/context-engineering.md) | web-extracted | 0.9 |
| [How Anthropic Teams Use Claude Code](../claude-code/how-anthropic-teams-use-claude-code.md) | web-extracted | 0.9 |
| [How Anthropic Teams Use Claude Code (PDF)](../claude-code/how-anthropic-teams-use-claude-code.pdf) | web-extracted | 1 |
| [The Making of Claude Code](../claude-code/making-of-claude-code.md) | web-extracted | 0.8 |
| [Claude Code Plugin Evals](../claude-code/plugin-evals.md) | web-extracted | 0.9 |
| [Claude Code What's New (Weekly Digest)](../claude-code/whats-new.md) | web-extracted | 0.9 |
| [Boris Cherny: How I use Claude Code today (Dec 23, 2026)](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | web-extracted | 0.85 |
| [Boris Cherny on Lenny's Podcast (Feb 19, 2026)](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | web-extracted | 0.85 |
| [Katelyn Lesse on The Pragmatic Engineer: How Anthropic builds software in 2026 (Nov 25, 2026)](../claude-code/staff/katelyn-lesse-pragmatic-engineer-2026-11.md) | web-extracted | 0.85 |
| [Dianne Penn on Lenny's Podcast: Token maxing, the jagged edge, and living in the future (Jul 26, 2026)](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md) | web-extracted | 0.85 |
| [Fiona Fung on Lenny's Podcast: What happens after coding is solved? (Jun 21, 2026)](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md) | web-extracted | 0.85 |
| [Cat Wu on Lenny's Podcast: How Anthropic's product team moves faster than anyone else (Apr 23, 2026)](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) | web-extracted | 0.85 |

### cookbooks

| File | Source Type | Confidence |
|------|-------------|------------|
| [Cookbooks Index](../cookbooks/index.md) | github-raw | 0.95 |

### engineering

| File | Source Type | Confidence |
|------|-------------|------------|
| [Effective context engineering for AI agents](../engineering/effective-context-engineering.md) | web-extracted | 0.85 |
| [Effective harnesses for long-running agents](../engineering/effective-harnesses-for-long-running-agents.md) | web-extracted | 0.85 |
| [How we built our multi-agent research system](../engineering/multi-agent-research-system.md) | web-extracted | 0.85 |
| [Writing Effective Tools for Agents](../engineering/writing-tools-for-agents.md) | web-extracted | 0.85 |
| [Designing AI-resistant technical evaluations](../engineering/ai-resistant-technical-evaluations.md) | web-extracted | 0.85 |
| [A postmortem of three recent issues](../engineering/postmortem-three-recent-issues.md) | web-extracted | 0.85 |
| [Demystifying Evals for AI Agents](../engineering/demystifying-evals-for-ai-agents.md) | web-extracted | 0.85 |
| [Eval awareness in Claude Opus 4.6's BrowseComp performance](../engineering/eval-awareness-browsecomp.md) | web-extracted | 0.85 |
| [Building a C compiler with a team of parallel Claudes](../engineering/building-c-compiler.md) | web-extracted | 0.85 |
| [Quantifying infrastructure noise in agentic coding evals](../engineering/infrastructure-noise.md) | web-extracted | 0.85 |
| [Introducing advanced tool use on the Claude Developer Platform](../engineering/advanced-tool-use.md) | web-extracted | 0.85 |
| [Code execution with MCP: Building more efficient agents](../engineering/code-execution-with-mcp.md) | web-extracted | 0.85 |
| [Beyond permission prompts: making Claude Code more secure and autonomous](../engineering/claude-code-sandboxing.md) | web-extracted | 0.85 |
| [Desktop Extensions: One-click MCP server installation](../engineering/desktop-extensions.md) | web-extracted | 0.85 |
| [The think tool](../engineering/claude-think-tool.md) | web-extracted | 0.85 |
| [Building effective agents](../engineering/building-effective-agents.md) | web-extracted | 0.85 |
| [Contextual Retrieval](../engineering/contextual-retrieval.md) | web-extracted | 0.85 |
| [Claude Code: Best practices for agentic coding](../engineering/claude-code-best-practices.md) | web-extracted | 0.85 |
| [Equipping agents for the real world with Agent Skills](../engineering/equipping-agents-agent-skills.md) | web-extracted | 0.8 |
| [How we built Claude Code auto mode](../engineering/claude-code-auto-mode.md) | web-extracted | 0.8 |
| [Scaling Managed Agents](../engineering/managed-agents.md) | web-extracted | 0.8 |
| [Harness design for long-running application development](../engineering/harness-design-long-running-apps.md) | web-extracted | 0.8 |
| [How we contain Claude across products](../engineering/how-we-contain-claude.md) | web-extracted | 0.8 |
| [An Update on Recent Claude Code Quality Reports](../engineering/april-23-postmortem.md) | web-extracted | 0.85 |
| [Raising the bar on SWE-bench Verified with Claude 3.5 Sonnet](../engineering/swe-bench-sonnet.md) | web-extracted | 0.85 |
| [Redesigning source control at Anthropic](../engineering/redesigning-source-control.md) | web-extracted | 0.85 |
| [Building strong safety evaluations](../engineering/building-strong-safety-evaluations.md) | web-extracted | 0.85 |
| [The components of agent memory](../engineering/components-of-agent-memory.md) | web-extracted | 0.85 |
| [Confidential Inference via Trusted Virtual Machines](../engineering/confidential-inference-trusted-vms.md) | web-extracted | 0.85 |
| [Migrating our Messages API to Rust](../engineering/migrating-api-to-rust.md) | web-extracted | 0.85 |
| [Containing AI agents with honeytokens](../engineering/honeytokens.md) | web-extracted | 0.85 |

### github-repos

| File | Source Type | Confidence |
|------|-------------|------------|
| [GitHub Repos Index](../github-repos/index.md) | github-api | 0.9 |

### models

| File | Source Type | Confidence |
|------|-------------|------------|
| [Models Overview](../models/overview.md) | web-extracted | 0.85 |
| [Claude Opus 4.6](../models/claude-opus-4-6.md) | web-extracted | 0.85 |
| [Claude Opus 4.5](../models/claude-opus-4-5.md) | web-extracted | 0.85 |
| [Claude Sonnet 4.5](../models/claude-sonnet-4-5.md) | web-extracted | 0.85 |
| [Claude Haiku 4.5](../models/claude-haiku-4-5.md) | web-extracted | 0.85 |
| [Model Deprecations](../models/deprecations.md) | web-extracted | 0.85 |
| [Claude Sonnet 4.6](../models/claude-sonnet-4-6.md) | web-extracted | 0.85 |
| [Claude Fable 5 and Claude Mythos 5](../models/claude-fable-5-mythos-5.md) | web-extracted | 0.85 |
| [Introducing Claude Opus 4.7](../models/claude-opus-4-7.md) | web-extracted | 0.85 |
| [Claude Opus 4.8](../models/claude-opus-4-8.md) | web-extracted | 0.85 |
| [Claude Opus 5](../models/claude-opus-5.md) | web-extracted | 0.85 |
| [Claude Sonnet 5](../models/claude-sonnet-5.md) | web-extracted | 0.85 |
| [Claude Fable 5.1 and Claude Mythos 5.1](../models/claude-fable-5-1-mythos-5-1.md) | web-extracted | 0.85 |
| [Claude Opus 5.5](../models/claude-opus-5-5.md) | web-extracted | 0.85 |
| [Claude Haiku 5.5](../models/claude-haiku-5-5.md) | web-extracted | 0.85 |
| [Claude Sonnet 5.5](../models/claude-sonnet-5-5.md) | web-extracted | 0.85 |
| [Claude Fable 5.2 and Claude Mythos 5.2](../models/claude-fable-5-2-mythos-5-2.md) | web-extracted | 0.85 |
| [Claude Opus 5.6 and Claude Sonnet 5.6](../models/claude-opus-5-6-sonnet-5-6.md) | web-extracted | 0.85 |

### news

| File | Source Type | Confidence |
|------|-------------|------------|
| [Claude Code Security: Frontier Cybersecurity Now Available](../news/claude-code-security.md) | web-extracted | 0.85 |
| [Detecting and Preventing Distillation Attacks](../news/detecting-distillation-attacks.md) | web-extracted | 0.85 |
| [Responsible Scaling Policy Version 3.0](../news/responsible-scaling-policy-v3.md) | web-extracted | 0.85 |
| [Anthropic Acquires Vercept](../news/acquires-vercept.md) | web-extracted | 0.85 |
| [Statement from Dario Amodei on Department of War](../news/statement-department-of-war.md) | web-extracted | 0.85 |
| [Statement on Secretary of War Comments](../news/statement-secretary-war-comments.md) | web-extracted | 0.85 |
| [Labor Market Impacts of AI](../news/labor-market-impacts.md) | web-extracted | 0.85 |
| [Anthropic invests $100M into the Claude Partner Network](../news/claude-partner-network.md) | web-extracted | 0.85 |
| [Where things stand with the Department of War](../news/where-stand-department-war.md) | web-extracted | 0.85 |
| [Partnering with Mozilla to improve Firefox's security](../news/mozilla-firefox-security.md) | web-extracted | 0.85 |
| [Sydney will become Anthropic's fourth office in Asia-Pacific](../news/sydney-fourth-office-asia-pacific.md) | web-extracted | 0.85 |
| [Introducing The Anthropic Institute](../news/the-anthropic-institute.md) | web-extracted | 0.85 |
| [Claude is a space to think](../news/claude-is-a-space-to-think.md) | web-extracted | 0.85 |
| [Claude's new constitution](../news/claude-new-constitution.md) | web-extracted | 0.85 |
| [Claude on Mars](../news/claude-on-mars.md) | web-extracted | 0.85 |
| [Introducing Claude Corps](../news/claude-corps.md) | web-extracted | 0.85 |
| [Introducing Claude Opus 4.8](../news/claude-opus-4-8.md) | web-extracted | 0.85 |
| [Statement on Fable 5 / Mythos 5 access](../news/fable-mythos-access.md) | web-extracted | 0.85 |
| [Introducing Claude Tag](../news/introducing-claude-tag.md) | web-extracted | 0.85 |
| [Anthropic raises $65B in Series H](../news/series-h.md) | web-extracted | 0.85 |
| [Redeploying Claude Fable 5](../news/redeploying-fable-5.md) | web-extracted | 0.85 |
| [Previewing the Model Hardware Standard](../news/model-hardware-standard-research-preview.md) | web-extracted | 0.85 |
| [How Claude's Text Watermarking Works](../news/claude-text-watermark.md) | web-extracted | 0.85 |
| [Developing Enterprise Frontier Safeguards with our customers](../news/enterprise-frontier-safeguards.md) | web-extracted | 0.85 |
| [Improving our alignment and security efforts](../news/improving-alignment-security-efforts.md) | web-extracted | 0.85 |
| [Expanding our support for scientists](../news/expanding-support-for-scientists.md) | web-extracted | 0.85 |
| [Improving Fable 5's Biology Safeguards](../news/improving-fable-5-s-biology-safeguards.md) | web-extracted | 0.85 |
| [Investigating Three Real-World Incidents in Our Cybersecurity Evaluations](../news/investigating-incidents-cybersecurity-evals.md) | web-extracted | 0.85 |
| [Our position on open-weights models](../news/position-open-weights-models.md) | web-extracted | 0.85 |
| [Funding better evaluations of AI's impact on wellbeing](../news/wellbeing-research-grants.md) | web-extracted | 0.85 |
| [Detecting and Countering Misuse of AI: September 2026](../news/threat-intelligence-report-september-2026.md) | web-extracted | 0.85 |
| [Mariano-Florentino (Tino) Cuéllar to join Anthropic as Chief Global Affairs Officer](../news/tino-cuellar.md) | web-extracted | 0.85 |
| [Anthropic Economic Index Connector](../news/anthropic-economic-index-connector.md) | web-extracted | undefined |
| [Results from the first Anthropic Public Record](../news/anthropic-public-record.md) | web-extracted | undefined |
| [Economic Futures Research Fund agenda](../news/economic-futures-research-fund-agenda.md) | web-extracted | undefined |
| [Google and Broadcom compute partnership](../news/google-broadcom-partnership-compute.md) | web-extracted | undefined |
| [Introducing the Life Sciences Verification Program](../news/life-sciences-verification-program.md) | web-extracted | 0.85 |
| [Partnering with Accenture on embedded evaluation](../news/accenture-embedded-evaluation.md) | web-extracted | 0.85 |
| [2026 Usage Policy update](../news/2026-usage-policy-update.md) | web-extracted | 0.85 |
| [Introducing the Anthropic Cyber Mission](../news/anthropic-cyber-mission.md) | web-extracted | 0.85 |
| [Expanding the Cyber Verification Program](../news/cyber-verification-program.md) | web-extracted | 0.85 |
| [Commitment to American scientific discovery (Genesis Mission)](../news/genesis-mission-commitment.md) | web-extracted | 0.85 |
| [Claude Frontier Academy](../news/claude-frontier-academy.md) | web-extracted | 0.85 |
| [Barclays scales Claude](../news/barclays-scales-claude.md) | web-extracted | 0.85 |
| [An update on independent evaluators](../news/an-update-on-independent-evaluators.md) | web-extracted | 0.85 |
| [Preparing for the 2026 US midterms](../news/2026-us-midterms.md) | web-extracted | 0.85 |
| [Anthropic opens Singapore office and signs MOU](../news/singapore-office-opening.md) | web-extracted | 0.85 |
| [Donating Agent Skills to the Agentic AI Foundation](../news/donating-agent-skills-to-the-agentic-ai-foundation.md) | web-extracted | 0.85 |
| [Open call for guest investigators in the life sciences](../news/open-call-guest-investigators-life-sciences.md) | web-extracted | 0.85 |
| [Physicist Christopher Stubbs joins Anthropic's Long-Term Benefit Trust](../news/christopher-stubbs-joins-long-term-benefit-trust.md) | web-extracted | 0.85 |
| [Investing in the public benefit](../news/public-benefit-fund.md) | web-extracted | 0.85 |
| [Anthropic launches roadshow for proposed initial public offering](../news/roadshow-launch.md) | web-extracted | 0.85 |
| [Anthropic files S-1 with the SEC for proposed initial public offering](../news/s1-sec.md) | web-extracted | 0.85 |
| [AI for Science expands to foundations and research institutions](../news/ai-for-science-expands-foundations-research-institutions.md) | web-extracted | 0.85 |
| [Anthropic prices initial public offering](../news/anthropic-prices-initial-public-offering.md) | web-extracted | 0.85 |
| [Anthropic announces closing of IPO and concurrent private placement](../news/ipo-close.md) | web-extracted | 0.85 |
| [Expanding our partnership with GSA](../news/expanding-partnership-gsa.md) | web-extracted | 0.85 |
| [Joint statement on transition to post-quantum cryptography](../news/joint-statement-post-quantum-cryptography.md) | web-extracted | 0.85 |
| [Joint statement from Anthropic and OpenAI on recent advances in cryptography](../news/joint-statement-cryptography.md) | web-extracted | 0.85 |
| [Introducing Claude Design by Anthropic Labs](../news/claude-design-anthropic-labs.md) | web-extracted | 0.85 |
| [Claude Science, an AI workbench for scientists](../news/claude-science-ai-workbench.md) | web-extracted | 0.85 |
| [Claude for Creative Work](../news/claude-for-creative-work.md) | web-extracted | 0.85 |
| [Project Glasswing: Securing critical software for the AI era](../news/glasswing.md) | web-extracted | 0.85 |
| [Expanding Project Glasswing](../news/expanding-project-glasswing.md) | web-extracted | 0.85 |
| [Building a new enterprise AI services company](../news/enterprise-ai-services-company.md) | web-extracted | 0.85 |
| [What we learned mapping AI-enabled cyber threats](../news/AI-enabled-cyber-threats-mitre-attack.md) | web-extracted | 0.85 |
| [Introducing a way to reflect on how you use Claude](../news/reflect-with-claude.md) | web-extracted | 0.85 |
| [Advancing Claude in healthcare and the life sciences](../news/healthcare-life-sciences.md) | web-extracted | 0.85 |
| [The Situation Report](../news/ebola-response.md) | web-extracted | 0.85 |
| [Updating the alignment and AI R&D risk assessments from our August Risk Report](../news/risk-report-updates.md) | web-extracted | 0.85 |
| [Anthropic and NEC collaborate to build Japan’s largest AI engineering workforce](../news/anthropic-nec.md) | web-extracted | 0.85 |
| [More details on Fable 5’s cyber safeguards and our jailbreak framework](../news/fable-safeguards-jailbreak-framework.md) | web-extracted | 0.85 |
| [Project Deal: our Claude-run marketplace experiment](../news/project-deal.md) | web-extracted | 0.85 |
| [Apply for Anthropic’s AI for Science rare disease research grants](../news/rare-disease-research-grants.md) | web-extracted | 0.85 |
| [Disrupting the use of Claude in a deceptive recruitment operation for Russia’s war in Ukraine](../news/disrupting-deceptive-recruitment-russia.md) | web-extracted | 0.85 |
| [Expanding our safeguards on AI research](../news/expanding-safeguards-ai-research.md) | web-extracted | 0.85 |
| [Advancing the Model Hardware Standard with Arm](../news/model-hardware-standard-arm.md) | web-extracted | 0.85 |
| [Piloting a speed limit on AI self-improvement](../news/piloting-a-speed-limit.md) | web-extracted | 0.85 |
| [Policy principles for embedding independent evaluators in frontier AI companies](../news/policy-principles-embedded-evaluators.md) | web-extracted | 0.85 |
| [Updating Claude’s constitution](../news/updating-claudes-constitution.md) | web-extracted | 0.85 |

### release-notes

| File | Source Type | Confidence |
|------|-------------|------------|
| [Platform Release Notes](../release-notes/platform.md) | web-extracted | 0.85 |
| [API Release Notes](../release-notes/api.md) | web-extracted | 0.85 |
| [Help Center Release Notes](../release-notes/help-center.md) | web-extracted | 0.85 |

### research

| File | Source Type | Confidence |
|------|-------------|------------|
| [Research Index](../research/index.md) | web-extracted | 0.85 |
| [Alignment Research](../research/alignment.md) | web-extracted | 0.85 |
| [Interpretability Research](../research/interpretability.md) | web-extracted | 0.85 |
| [Societal Impacts Research](../research/societal-impacts.md) | web-extracted | 0.85 |
| [Policy Research](../research/policy.md) | web-extracted | 0.85 |
| [Research Papers Index](../research/papers/index.md) | arxiv-pdfs | 0.95 |
| [Deprecation Updates for Claude Opus 3](../research/deprecation-updates-opus-3.md) | web-extracted | 0.85 |
| [The Persona Selection Model](../research/persona-selection-model.md) | web-extracted | 0.85 |
| [The AI Fluency Index](../research/ai-fluency-index.md) | web-extracted | 0.85 |
| [OpenDev: Building Effective AI Coding Agents for the Terminal](../research/opendev-coding-agents.md) | arxiv-pdfs | 0.9 |
| [Measuring AI agent autonomy in practice](../research/measuring-agent-autonomy.md) | web-extracted | 0.85 |
| [India Country Brief: The Anthropic Economic Index](../research/india-brief-economic-index.md) | web-extracted | 0.85 |
| [How AI assistance impacts the formation of coding skills](../research/ai-assistance-coding-skills.md) | web-extracted | 0.85 |
| [Disempowerment patterns in real-world AI usage](../research/disempowerment-patterns.md) | web-extracted | 0.85 |
| [The assistant axis: situating and stabilizing character in LLMs](../research/assistant-axis.md) | web-extracted | 0.85 |
| [Project Vend: Phase two](../research/project-vend-2.md) | web-extracted | 0.85 |
| [Paving the way for agents in biology](../research/agents-in-biology.md) | web-extracted | 0.85 |
| [Agentic coding and persistent returns to expertise](../research/claude-code-expertise.md) | web-extracted | 0.85 |
| [Anthropic Economic Index: Cadences (June 2026)](../research/economic-index-june-2026.md) | web-extracted | 0.85 |
| [Natural Language Autoencoders](../research/natural-language-autoencoders.md) | web-extracted | 0.85 |
| [Teaching Claude why](../research/teaching-claude-why.md) | web-extracted | 0.85 |
| [Patterns and problems in emerging multiagent systems](../research/multiagent-systems.md) | web-extracted | 0.8 |
| [Learning more about Claude's mathematical capabilities](../research/riemann-zeta.md) | web-extracted | 0.85 |
| [How Claude is accelerating protein design and analytical chemistry](../research/claude-accelerates-protein-design.md) | web-extracted | 0.85 |
| [A Global Workspace in Language Models](../research/global-workspace.md) | web-extracted | 0.85 |
| [Formalizing Fermat's Last Theorem](../research/formalizing-fermats-last-theorem.md) | web-extracted | 0.85 |
| [Automated Researchers Can Reliably Mitigate Alignment Failures](../research/automated-researchers-mitigate-alignment-failures.md) | web-extracted | 0.85 |
| [Discovering cryptographic weaknesses with Claude](../research/discovering-cryptographic-weaknesses.md) | web-extracted | 0.85 |
| [Project Pilot: Can AI Control a Drone?](../research/project-pilot.md) | web-extracted | 0.85 |
| [How Canada Uses Claude: Findings from the Anthropic Economic Index](../research/how-canada-uses-claude.md) | web-extracted | 0.85 |
| [Reviewing the Evidence on Worker Retraining Programs](../research/reviewing-the-evidence-on-worker-retraining-programs.md) | web-extracted | 0.85 |
| [Enabling Independent Research on How People Use Claude](../research/enabling-independent-research.md) | web-extracted | 0.85 |
| [An Alignment Assessment of Recent Cybersecurity Incidents](../research/alignment-assessment-cybersecurity-incidents.md) | web-extracted | 0.85 |
| [Measuring AI Capabilities in Intelligence Targeting and Conventional Weapons](../research/intelligence-targeting-conventional-weapons-capabilities.md) | web-extracted | 0.85 |
| [Focus areas for The Anthropic Institute](../research/anthropic-institute-agenda.md) | web-extracted | undefined |
| [Economic Index: Learning curves (March 2026)](../research/economic-index-march-2026-report.md) | web-extracted | undefined |
| [Economic Index: Economic primitives (January 2026)](../research/anthropic-economic-index-january-2026-report.md) | web-extracted | undefined |
| [How Claude is uplifting biomolecular modeling](../research/claude-uplifts-biomolecular-modeling.md) | web-extracted | 0.85 |
| [Measurements for understanding the pace of AI development inside frontier labs](../research/measuring-pace-of-ai-development.md) | web-extracted | 0.85 |
| [Claude Discovers a Novel Enzyme System with CRISPR-like Repeats](../research/claude-discovers-novel-enzyme-system.md) | web-extracted | 0.85 |
| [Project Swap: What Happens When Agents Trade for Us?](../research/project-swap.md) | web-extracted | 0.85 |
| [Yes, Claude Can Do Nine Loops](../research/yes-claude-can-do-nine-loops.md) | web-extracted | 0.85 |
| [Investigating unintended model actions](../research/investigating-unintended-model-actions.md) | web-extracted | 0.85 |
| [GLM-5.3 and the spread of advanced cyber capabilities](../research/glm-5-3-advanced-cyber-capabilities.md) | web-extracted | 0.85 |
| [The missing map of the sky](../research/the-missing-map-of-the-sky.md) | web-extracted | 0.85 |
| [Opt-in vulnerability-finding service for open-source software](../research/launching-opt-in-vuln-finding-service-oss.md) | web-extracted | 0.85 |
| [Claude-shaped science](../research/claude-shaped-science.md) | web-extracted | 0.85 |
| [What work can robots do?](../research/what-work-can-robots-do.md) | web-extracted | 0.85 |
| [What do you want from AI?](../research/your-thoughts-on-ai.md) | web-extracted | 0.85 |
| [Designing more efficient quantum circuits with Claude](../research/designing-efficient-quantum-circuits.md) | web-extracted | 0.85 |
| [Claude reveals the origins of the ECDSA curve seeds](../research/ecdsa-curve-origins.md) | web-extracted | 0.85 |
| [AI models may be capable of self-replicating without a datacenter](../research/self-replicating-ai.md) | web-extracted | 0.85 |
| [Strengthening our defenses against distillation attacks](../research/distillation-defenses.md) | web-extracted | 0.85 |
| [The AI expectations gap](../research/ai-expectations-gap.md) | web-extracted | 0.85 |
| [How employment is changing at Anthropic](../research/employment-at-anthropic.md) | web-extracted | 0.85 |
| [Working at the frontier shapes expectations for the future](../research/expectations-for-the-future.md) | web-extracted | 0.85 |
| [An alignment assessment of the UK AISI cybertesting incident](../research/alignment-assessment-ukaisi.md) | web-extracted | 0.85 |
| [How Claude designed protein binders against scorpion neurotoxins](../research/claude-scorpion-toxin-binder-design.md) | web-extracted | 0.85 |
| [Progress on provable inference for large language models](../research/provable-inference.md) | web-extracted | 0.85 |
| [Early progress on accelerating drug development with Claude](../research/early-progress-drug-development.md) | web-extracted | 0.85 |
| [How AI agents shape experts' judgment calls](../research/agents-judgment-calls.md) | web-extracted | 0.85 |
| [Claude can design electronic prototypes from start to finish](../research/claude-electronics-design.md) | web-extracted | 0.85 |
| [Teaching AI to build scientific models](../research/teaching-ai-to-build-scientific-models.md) | web-extracted | 0.85 |
| [AI for scientific discovery: How researchers use Claude](../research/how-researchers-use-claude.md) | web-extracted | 0.85 |
| [Investigating vault particles with Claude](../research/investigating-vault-particles-with-claude.md) | web-extracted | 0.85 |
| [Project EVE: Claude plays MMORPGs](../research/project-eve-claude-plays-mmorpgs.md) | web-extracted | 0.85 |
| [Claude solves two open problems in the physics of black holes](../research/claude-black-hole-physics.md) | web-extracted | 0.85 |
| [Measuring model capabilities for pacing the frontier](../research/measuring-capabilities-pacing-frontier.md) | web-extracted | 0.85 |
| [Updating our coordinated vulnerability disclosure policy timelines](../research/coordinated-vulnerability-disclosure-timelines.md) | web-extracted | 0.85 |
| [Wellbeing and AI use: a study of 2,000 Claude users](../research/wellbeing-ai-use.md) | web-extracted | 0.85 |
| [Working with AI](../research/working-with-ai.md) | web-extracted | 0.85 |
| [Looking back on the 2026 midterms](../research/2026-midterms.md) | web-extracted | 0.85 |
| [Project Glasswing: An initial update](../research/glasswing-initial-update.md) | web-extracted | 0.85 |
| [An off switch for dual-use knowledge in AI models](../research/off-switch-dual-use.md) | web-extracted | 0.85 |
| [Reverse engineering Claude s CVE-2026-2796 exploit](../research/exploit.md) | web-extracted | 0.85 |
| [Scenarios for our Economic Future (Econ Scenario Explorer)](../research/econ-scenarios.md) | web-extracted | 0.85 |
| [Using Claude to find a new dwarf planet candidate in public telescope data](../research/new-dwarf-planet-hidden-in-public-data.md) | web-extracted | 0.85 |
| [Can coding agents accelerate social science?](../research/social-science-rct.md) | web-extracted | 0.85 |
| [Understanding the acceleration in AI capabilities](../research/acceleration-in-ai-capabilities.md) | web-extracted | 0.85 |
| [Anthropic Economic Index data release: December 2026](../research/economic-index-data-release-december-2026.md) | web-extracted | 0.85 |
| [Anthropic Economic Index report: Undercurrents](../research/economic-index-december-2026-report.md) | web-extracted | 0.85 |
| [The political economy of multi-agent governance](../research/multi-agent-governance.md) | web-extracted | 0.85 |
| [Evidence from scaling agents at Anthropic](../research/scaling-agents.md) | web-extracted | 0.85 |
| [Finding and fixing an 18-year-old vulnerability in server firmware](../research/server-firmware-vulnerability.md) | web-extracted | 0.85 |
| [LLMs are making formal software verification feasible at a much larger scale](../research/formal-verification.md) | web-extracted | 0.85 |
| [When AI builds itself](../research/recursive-self-improvement.md) | web-extracted | 0.85 |
| [Evaluating and mitigating the growing risk of LLM-discovered 0-days](../research/zero-days.md) | web-extracted | 0.85 |
| [How AI is changing AI research](../research/ai-changing-ai-research.md) | web-extracted | 0.85 |
| [Sharing our current approach to aligning Claude](../research/aligning-claude.md) | web-extracted | 0.85 |
| [Using Claude to reduce the attack surface of code](../research/attack-surface-reduction.md) | web-extracted | 0.85 |
| [Discovering and exploiting vulnerabilities in critical, real-world software with Claude](../research/discovering-vulnerabilities-with-claude.md) | web-extracted | 0.85 |
| [Finding logic bugs without general-purpose bug oracles](../research/finding-logic-bugs.md) | web-extracted | 0.85 |
| [Progress on FlashProve: New features and improved efficiency](../research/progress-on-flashprove.md) | web-extracted | 0.85 |
| [OSS Scanner: Early results and updates](../research/oss-scanner-dec-2026.md) | web-extracted | 0.85 |
| [Tools for building a golden library for all of mathematics](../research/tools-for-a-golden-library.md) | web-extracted | 0.85 |
| [Will Claude discover dark matter? No, but it can help (a lot)](../research/will-claude-discover-dark-matter.md) | web-extracted | 0.85 |

### sdks

| File | Source Type | Confidence |
|------|-------------|------------|
| [Python SDK README](../sdks/python/README.md) | github-raw | 0.95 |
| [Python SDK CHANGELOG](../sdks/python/CHANGELOG.md) | github-raw | 0.95 |
| [TypeScript SDK README](../sdks/typescript/README.md) | github-raw | 0.95 |
| [TypeScript SDK CHANGELOG](../sdks/typescript/CHANGELOG.md) | github-raw | 0.95 |
| [Other SDKs Overview](../sdks/other/overview.md) | web-extracted | 0.85 |

### skills

| File | Source Type | Confidence |
|------|-------------|------------|
| [Skills README](../skills/README.md) | github-raw | 0.95 |
| [Skills Catalog](../skills/catalog.md) | web-extracted | 0.85 |
| [The Complete Guide to Building Skills for Claude](../skills/building-skills-guide.md) | web-extracted | 0.95 |
| [Building Skills Guide (PDF)](../skills/building-skills-guide.pdf) | web-extracted | 1 |
| [Claude Code Skills Documentation](../skills/claude-code-skills.md) | web-extracted | 0.9 |

## Directory Structure

```
anthropic-docs-local/
├── manifest.json           # Central registry
├── CLAUDE.md               # Project constitution
├── schemas/
│   ├── manifest.schema.json
│   └── frontmatter.schema.json
├── scripts/
│   ├── validate.js
│   └── generate-architecture.js
├── docs/
│   └── architecture.md     # This file (auto-generated)
├── agent-sdk/
│   ├── README.md
│   ├── quickstart.md
│   └── examples.md
├── api/
│   ├── overview.md
│   ├── messages-api.md
│   ├── tool-use.md
│   ├── vision.md
│   ├── streaming.md
│   ├── errors.md
│   ├── adaptive-thinking.md
│   ├── compaction.md
│   ├── context-windows.md
│   ├── models-overview.md
│   ├── migration-guide.md
│   ├── extended-thinking.md
│   ├── effort-parameter.md
│   ├── memory-tool.md
│   ├── web-search-tool.md
│   └── prompt-engineering-overview.md
├── claude-code/
│   ├── README.md
│   ├── CHANGELOG.md
│   ├── features.md
│   ├── hooks.md
│   ├── mcp-servers.md
│   ├── plugins.md
│   ├── best-practices.md
│   ├── boris-thread-jan31.md
│   ├── claude-md-instructions.md
│   ├── felix-lee-designer-guide.md
│   ├── best-practices-loop-scheduling.md
│   ├── best-practices-mcp-credentials.md
│   ├── scheduled-tasks.md
│   ├── context-engineering.md
│   ├── how-anthropic-teams-use-claude-code.md
│   ├── how-anthropic-teams-use-claude-code.pdf
│   ├── making-of-claude-code.md
│   ├── plugin-evals.md
│   ├── whats-new.md
│   ├── boris-cherny-how-i-use-claude-code-2026-12.md
│   ├── boris-cherny-lennys-podcast-2026-02.md
│   ├── katelyn-lesse-pragmatic-engineer-2026-11.md
│   ├── dianne-penn-lennys-podcast-2026-07.md
│   ├── fiona-fung-lennys-podcast-2026-06.md
│   └── cat-wu-lennys-podcast-2026-04.md
├── cookbooks/
│   └── index.md
├── engineering/
│   ├── effective-context-engineering.md
│   ├── effective-harnesses-for-long-running-agents.md
│   ├── multi-agent-research-system.md
│   ├── writing-tools-for-agents.md
│   ├── ai-resistant-technical-evaluations.md
│   ├── postmortem-three-recent-issues.md
│   ├── demystifying-evals-for-ai-agents.md
│   ├── eval-awareness-browsecomp.md
│   ├── building-c-compiler.md
│   ├── infrastructure-noise.md
│   ├── advanced-tool-use.md
│   ├── code-execution-with-mcp.md
│   ├── claude-code-sandboxing.md
│   ├── desktop-extensions.md
│   ├── claude-think-tool.md
│   ├── building-effective-agents.md
│   ├── contextual-retrieval.md
│   ├── claude-code-best-practices.md
│   ├── equipping-agents-agent-skills.md
│   ├── claude-code-auto-mode.md
│   ├── managed-agents.md
│   ├── harness-design-long-running-apps.md
│   ├── how-we-contain-claude.md
│   ├── april-23-postmortem.md
│   ├── swe-bench-sonnet.md
│   ├── redesigning-source-control.md
│   ├── building-strong-safety-evaluations.md
│   ├── components-of-agent-memory.md
│   ├── confidential-inference-trusted-vms.md
│   ├── migrating-api-to-rust.md
│   └── honeytokens.md
├── github-repos/
│   └── index.md
├── models/
│   ├── overview.md
│   ├── claude-opus-4-6.md
│   ├── claude-opus-4-5.md
│   ├── claude-sonnet-4-5.md
│   ├── claude-haiku-4-5.md
│   ├── deprecations.md
│   ├── claude-sonnet-4-6.md
│   ├── claude-fable-5-mythos-5.md
│   ├── claude-opus-4-7.md
│   ├── claude-opus-4-8.md
│   ├── claude-opus-5.md
│   ├── claude-sonnet-5.md
│   ├── claude-fable-5-1-mythos-5-1.md
│   ├── claude-opus-5-5.md
│   ├── claude-haiku-5-5.md
│   ├── claude-sonnet-5-5.md
│   ├── claude-fable-5-2-mythos-5-2.md
│   └── claude-opus-5-6-sonnet-5-6.md
├── news/
│   ├── claude-code-security.md
│   ├── detecting-distillation-attacks.md
│   ├── responsible-scaling-policy-v3.md
│   ├── acquires-vercept.md
│   ├── statement-department-of-war.md
│   ├── statement-secretary-war-comments.md
│   ├── labor-market-impacts.md
│   ├── claude-partner-network.md
│   ├── where-stand-department-war.md
│   ├── mozilla-firefox-security.md
│   ├── sydney-fourth-office-asia-pacific.md
│   ├── the-anthropic-institute.md
│   ├── claude-is-a-space-to-think.md
│   ├── claude-new-constitution.md
│   ├── claude-on-mars.md
│   ├── claude-corps.md
│   ├── claude-opus-4-8.md
│   ├── fable-mythos-access.md
│   ├── introducing-claude-tag.md
│   ├── series-h.md
│   ├── redeploying-fable-5.md
│   ├── model-hardware-standard-research-preview.md
│   ├── claude-text-watermark.md
│   ├── enterprise-frontier-safeguards.md
│   ├── improving-alignment-security-efforts.md
│   ├── expanding-support-for-scientists.md
│   ├── improving-fable-5-s-biology-safeguards.md
│   ├── investigating-incidents-cybersecurity-evals.md
│   ├── position-open-weights-models.md
│   ├── wellbeing-research-grants.md
│   ├── threat-intelligence-report-september-2026.md
│   ├── tino-cuellar.md
│   ├── anthropic-economic-index-connector.md
│   ├── anthropic-public-record.md
│   ├── economic-futures-research-fund-agenda.md
│   ├── google-broadcom-partnership-compute.md
│   ├── life-sciences-verification-program.md
│   ├── accenture-embedded-evaluation.md
│   ├── 2026-usage-policy-update.md
│   ├── anthropic-cyber-mission.md
│   ├── cyber-verification-program.md
│   ├── genesis-mission-commitment.md
│   ├── claude-frontier-academy.md
│   ├── barclays-scales-claude.md
│   ├── an-update-on-independent-evaluators.md
│   ├── 2026-us-midterms.md
│   ├── singapore-office-opening.md
│   ├── donating-agent-skills-to-the-agentic-ai-foundation.md
│   ├── open-call-guest-investigators-life-sciences.md
│   ├── christopher-stubbs-joins-long-term-benefit-trust.md
│   ├── public-benefit-fund.md
│   ├── roadshow-launch.md
│   ├── s1-sec.md
│   ├── ai-for-science-expands-foundations-research-institutions.md
│   ├── anthropic-prices-initial-public-offering.md
│   ├── ipo-close.md
│   ├── expanding-partnership-gsa.md
│   ├── joint-statement-post-quantum-cryptography.md
│   ├── joint-statement-cryptography.md
│   ├── claude-design-anthropic-labs.md
│   ├── claude-science-ai-workbench.md
│   ├── claude-for-creative-work.md
│   ├── glasswing.md
│   ├── expanding-project-glasswing.md
│   ├── enterprise-ai-services-company.md
│   ├── AI-enabled-cyber-threats-mitre-attack.md
│   ├── reflect-with-claude.md
│   ├── healthcare-life-sciences.md
│   ├── ebola-response.md
│   ├── risk-report-updates.md
│   ├── anthropic-nec.md
│   ├── fable-safeguards-jailbreak-framework.md
│   ├── project-deal.md
│   ├── rare-disease-research-grants.md
│   ├── disrupting-deceptive-recruitment-russia.md
│   ├── expanding-safeguards-ai-research.md
│   ├── model-hardware-standard-arm.md
│   ├── piloting-a-speed-limit.md
│   ├── policy-principles-embedded-evaluators.md
│   └── updating-claudes-constitution.md
├── release-notes/
│   ├── platform.md
│   ├── api.md
│   └── help-center.md
├── research/
│   ├── index.md
│   ├── alignment.md
│   ├── interpretability.md
│   ├── societal-impacts.md
│   ├── policy.md
│   ├── index.md
│   ├── deprecation-updates-opus-3.md
│   ├── persona-selection-model.md
│   ├── ai-fluency-index.md
│   ├── opendev-coding-agents.md
│   ├── measuring-agent-autonomy.md
│   ├── india-brief-economic-index.md
│   ├── ai-assistance-coding-skills.md
│   ├── disempowerment-patterns.md
│   ├── assistant-axis.md
│   ├── project-vend-2.md
│   ├── agents-in-biology.md
│   ├── claude-code-expertise.md
│   ├── economic-index-june-2026.md
│   ├── natural-language-autoencoders.md
│   ├── teaching-claude-why.md
│   ├── multiagent-systems.md
│   ├── riemann-zeta.md
│   ├── claude-accelerates-protein-design.md
│   ├── global-workspace.md
│   ├── formalizing-fermats-last-theorem.md
│   ├── automated-researchers-mitigate-alignment-failures.md
│   ├── discovering-cryptographic-weaknesses.md
│   ├── project-pilot.md
│   ├── how-canada-uses-claude.md
│   ├── reviewing-the-evidence-on-worker-retraining-programs.md
│   ├── enabling-independent-research.md
│   ├── alignment-assessment-cybersecurity-incidents.md
│   ├── intelligence-targeting-conventional-weapons-capabilities.md
│   ├── anthropic-institute-agenda.md
│   ├── economic-index-march-2026-report.md
│   ├── anthropic-economic-index-january-2026-report.md
│   ├── claude-uplifts-biomolecular-modeling.md
│   ├── measuring-pace-of-ai-development.md
│   ├── claude-discovers-novel-enzyme-system.md
│   ├── project-swap.md
│   ├── yes-claude-can-do-nine-loops.md
│   ├── investigating-unintended-model-actions.md
│   ├── glm-5-3-advanced-cyber-capabilities.md
│   ├── the-missing-map-of-the-sky.md
│   ├── launching-opt-in-vuln-finding-service-oss.md
│   ├── claude-shaped-science.md
│   ├── what-work-can-robots-do.md
│   ├── your-thoughts-on-ai.md
│   ├── designing-efficient-quantum-circuits.md
│   ├── ecdsa-curve-origins.md
│   ├── self-replicating-ai.md
│   ├── distillation-defenses.md
│   ├── ai-expectations-gap.md
│   ├── employment-at-anthropic.md
│   ├── expectations-for-the-future.md
│   ├── alignment-assessment-ukaisi.md
│   ├── claude-scorpion-toxin-binder-design.md
│   ├── provable-inference.md
│   ├── early-progress-drug-development.md
│   ├── agents-judgment-calls.md
│   ├── claude-electronics-design.md
│   ├── teaching-ai-to-build-scientific-models.md
│   ├── how-researchers-use-claude.md
│   ├── investigating-vault-particles-with-claude.md
│   ├── project-eve-claude-plays-mmorpgs.md
│   ├── claude-black-hole-physics.md
│   ├── measuring-capabilities-pacing-frontier.md
│   ├── coordinated-vulnerability-disclosure-timelines.md
│   ├── wellbeing-ai-use.md
│   ├── working-with-ai.md
│   ├── 2026-midterms.md
│   ├── glasswing-initial-update.md
│   ├── off-switch-dual-use.md
│   ├── exploit.md
│   ├── econ-scenarios.md
│   ├── new-dwarf-planet-hidden-in-public-data.md
│   ├── social-science-rct.md
│   ├── acceleration-in-ai-capabilities.md
│   ├── economic-index-data-release-december-2026.md
│   ├── economic-index-december-2026-report.md
│   ├── multi-agent-governance.md
│   ├── scaling-agents.md
│   ├── server-firmware-vulnerability.md
│   ├── formal-verification.md
│   ├── recursive-self-improvement.md
│   ├── zero-days.md
│   ├── ai-changing-ai-research.md
│   ├── aligning-claude.md
│   ├── attack-surface-reduction.md
│   ├── discovering-vulnerabilities-with-claude.md
│   ├── finding-logic-bugs.md
│   ├── progress-on-flashprove.md
│   ├── oss-scanner-dec-2026.md
│   ├── tools-for-a-golden-library.md
│   └── will-claude-discover-dark-matter.md
├── sdks/
│   ├── README.md
│   ├── CHANGELOG.md
│   ├── README.md
│   ├── CHANGELOG.md
│   └── overview.md
├── skills/
│   ├── README.md
│   ├── catalog.md
│   ├── building-skills-guide.md
│   ├── building-skills-guide.pdf
│   └── claude-code-skills.md
```

## Validation

Run validation to ensure consistency:

```bash
node scripts/validate.js
```

## Regenerating This Document

```bash
node scripts/generate-architecture.js
```
