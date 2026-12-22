---
title: "Models Overview"
source_url: "https://platform.claude.com/docs/en/docs/about-claude/models"
source_type: "web-extracted"
fetched_at: "2026-12-22T00:00:00Z"
category: "api"
---

# Models Overview

Claude is a family of state-of-the-art large language models developed by Anthropic. If you're unsure which model to use, start with **Claude Opus 5.6** for most workloads. Use **Claude Fable 5.2** for demanding reasoning and long-horizon agentic work, or when your evals on Claude Opus 5.6 at higher effort still fall short. If your organization uses zero data retention, check the data retention requirements before you choose Claude Opus 5.6 or Claude Fable 5.2.

All current Claude models support text and image input, text output, multilingual capabilities, vision, and tool use. Models are available through the Claude API, Claude Platform on AWS, Amazon Bedrock, Google Cloud, and Microsoft Foundry.

## Claude Opus 5.6 and Claude Sonnet 5.6

Claude Opus 5.6 (`claude-opus-5-6`) and Claude Sonnet 5.6 (`claude-sonnet-5-6`) launched December 21, 2026 and replace Claude Opus 5.5 and Claude Sonnet 5.5 (now legacy) in the current lineup. Claude Opus 5.6 ($4 / $20 per MTok) is built for long-running agentic coding and knowledge work; Claude Sonnet 5.6 ($2 / $10 per MTok) is built for well-scoped coding, agent, and enterprise workloads. Both have a 1M-token context window, 128k max output, an Oct 2026 reliable knowledge and training data cutoff, always-on adaptive thinking (requests that turn thinking off return an error) and default effort `medium` (Claude Sonnet 5.5 defaulted to `high`). Both are available on the Claude API, Amazon Bedrock (`bedrock-runtime`), Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed and Google managed) and Claude in Microsoft Foundry; retirement is not sooner than December 21, 2027. Claude Opus 5.6 requires 30-day data retention unless your organization is eligible to use it with zero data retention (ZDR). Code written for Claude Opus 5.5 / Sonnet 5.5 can break on the new models (for example, editing a conversation's system prompt, tools, or earlier messages, or turning thinking off on Sonnet 5.6), and thinking summaries arrive after the reasoning ends. On models later than Claude 5.5, structured outputs and strict tool calls can stop with the new `schema_enforcement_failed` stop reason. Fast mode for Claude Opus 5.6 is available on Claude Models on Google Cloud (Anthropic managed and Google managed).

## Claude Fable 5.2 and Claude Mythos 5.2

Claude Fable 5.2 (`claude-fable-5-2`) and Claude Mythos 5.2 (`claude-mythos-5-2`) launched November 9, 2026, built for demanding reasoning and long-horizon agentic work. Both cost $8 / $40 per MTok (input / output), with prompt cache reads at 2.5% of the base input price. Claude Mythos 5.2 is limited access (organizations verified through Anthropic's verification programs, such as the Cyber Verification Program). Claude Fable 5.2 is available on the Claude API, Amazon Bedrock (`bedrock-runtime`, ID `global.anthropic.claude-fable-5-2`), Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed and Google managed) and Claude in Microsoft Foundry. Fast mode (`speed: "fast"`, up to 2.5x output speed) is $16 / $80 per MTok on the Claude API. Compared with Claude Fable 5.1: a request that fails the preserved-thinking prefix check returns a 400 when `prefix_mismatch_behavior` is unset, thinking blocks only work in the account that produced them, `computer_20251124` returns a 400 except on Amazon Bedrock, and as advisor-tool executors only Fable 5.2 or Mythos 5.2 are accepted as the advisor. Both models require 30-day data retention (not available under zero data retention unless Anthropic expressly authorizes it). Claude Fable 5.1 moved to legacy.

## Claude Fable 5.1 and Claude Mythos 5.1

Claude Fable 5.1 (`claude-fable-5-1`) succeeds Claude Fable 5 as Anthropic's most capable widely released model, tuned for demanding reasoning and long-horizon agentic work. It launched September 1, 2026. Claude Mythos 5.1 (`claude-mythos-5-1`) shares Claude Fable 5.1's capabilities and pricing and continues the invitation-only Project Glasswing line alongside Claude Mythos 5 (`claude-mythos-5`) and the deprecated Claude Mythos Preview (`claude-mythos-preview`). See the introducing blog post for launch details and API changes.

Claude Fable 5.1 is generally available on the Claude API, Claude Platform on AWS, Amazon Bedrock, Google Cloud, and Microsoft Foundry. Per-token pricing matches Claude Fable 5 ($10 / $50 per MTok), but prompt cache reads are $0.25 per MTok (a quarter of the Claude Fable 5 rate), which makes Claude Fable 5.1 roughly 25% cheaper for typical cache-heavy workloads. Claude Mythos 5.1 is not generally available: it is offered in limited availability to approved customers in Project Glasswing.

## Latest Models (Recommended)

| Feature                       | Claude Fable 5.2                                      | Claude Opus 5.6                                    | Claude Sonnet 5.6                              | Claude Haiku 5.5                                                                         |
| :---------------------------- | :---------------------------------------------------- | :------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Description**               | For demanding reasoning and long-horizon agentic work | For long-running agentic coding and knowledge work | The best combination of speed and intelligence | For high-volume, latency-sensitive tasks such as classification, extraction, and routing |
| **Claude API ID**             | claude-fable-5-2                                      | claude-opus-5-6                                    | claude-sonnet-5-6                              | claude-haiku-5-5                                                                         |
| **Claude API alias**          | claude-fable-5-2                                      | claude-opus-5-6                                    | claude-sonnet-5-6                              | claude-haiku-5-5                                                                         |
| **AWS Bedrock ID**            | global.anthropic.claude-fable-5-2                     | global.anthropic.claude-opus-5-6                   | global.anthropic.claude-sonnet-5-6             | anthropic.claude-haiku-5-5                                                               |
| **Google Cloud ID**           | claude-fable-5-2                                      | claude-opus-5-6                                    | claude-sonnet-5-6                              | claude-haiku-5-5                                                                         |
| **Microsoft Foundry ID**      | claude-fable-5-2                                      | claude-opus-5-6                                    | claude-sonnet-5-6                              | claude-haiku-5-5                                                                         |
| **Pricing**                   | $8 / $40 per MTok (input / output)                    | $4 / $20 per MTok                                  | $2 / $10 per MTok                              | From $0.10 / $0.50 per MTok                                                              |
| **Thinking**                  | Adaptive (always on)                                  | Adaptive (always on)                               | Adaptive (always on)                           | Adaptive                                                                                 |
| **Default effort**            | high                                                  | medium                                             | medium                                         | medium                                                                                   |
| **Comparative latency**       | Moderate                                              | Moderate                                           | Fast                                           | Fastest                                                                                  |
| **Context window**            | 1M tokens                                             | 1M tokens                                          | 1M tokens                                      | 1M tokens                                                                                |
| **Max output**                | 128k tokens                                           | 128k tokens                                        | 128k tokens                                    | 128k tokens                                                                              |
| **Reliable knowledge cutoff** | Jun 2026                                              | Oct 2026                                           | Oct 2026                                       | Jun 2026                                                                                 |
| **Training data cutoff**      | Jun 2026                                              | Oct 2026                                           | Oct 2026                                       | Jun 2026                                                                                 |
| **Retirement**                | Not sooner than November 9, 2027                      | Not sooner than December 21, 2027                  | Not sooner than December 21, 2027              | Not sooner than October 7, 2027                                                          |

> **Note:** Claude Haiku 5.5 (`claude-haiku-5-5`) launched October 7, 2026 as the fastest current model, for high-volume, latency-sensitive tasks (classification, extraction, routing). It is the first Haiku with a 1M-token context window, 128K max output, and adaptive thinking (default effort `medium`), and starts at $0.10 / $0.50 per MTok. Claude Sonnet 5.5 (`claude-sonnet-5-5`) launched September 28, 2026 at $2 / $10 per MTok and was itself replaced by Claude Sonnet 5.6 on December 21, 2026. Claude Haiku 5.5 replaced the now-legacy Claude Haiku 4.5 in the current lineup.

> **Note:** Prompt cache reads cost 10% of the base input price, but only 2.5% on Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1 ($0.25 / MTok) and Claude Mythos 5.1, and 5% on Claude Opus 5.6, Claude Opus 5.5, Claude Sonnet 5.6, and Claude Sonnet 5.5.

> **Note:** Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1 and Claude Mythos 5.1 use the tokenizer introduced with Claude Opus 4.7. Compared to models before Claude Opus 4.7, the same text produces roughly 30% more tokens. The exact increase depends on the content.

> **Note:** Claude Fable 5.1, Claude Opus 5.5, and Claude Sonnet 5 are available on Bedrock through Claude in Amazon Bedrock (the Messages-API Bedrock endpoint).

> **Note:** On Claude Opus 5.6, Claude Sonnet 5.6, Claude Opus 5.5 and Claude Haiku 5.5, the `effort` parameter defaults to `medium`; on Claude Fable 5.2, Claude Fable 5.1 and Claude Sonnet 5.5 it defaults to `high`. On Claude Opus 5.6 and Claude Sonnet 5.6, thinking is always on and requests that turn it off return an error. On Claude Opus 5.5, thinking cannot be disabled (omit `thinking` and steer depth with `effort`), and `tool_choice` types `any` and `tool` return a 400 error (use `auto` with strict tool use). Set `effort` explicitly to use a different level.

> **Note:** The Max output values above apply to the synchronous Messages API. On the Message Batches API, Claude Opus 5.5, Opus 5, Sonnet 5.5, Sonnet 5, Haiku 5.5, Opus 4.8, Opus 4.7, Opus 4.6, and Sonnet 4.6 support up to 300k output tokens by using the `output-300k-2026-03-24` beta header.

> **Note:** On Microsoft Foundry, Claude Opus 4.8 has a 200k-token context window.

Claude Mythos 5.2, Claude Mythos 5.1 and Claude Mythos Preview are offered separately for defensive cybersecurity workflows as part of Project Glasswing. Access is invitation-only and there is no self-serve sign-up.

## Legacy Models (Still Available)

Claude Opus 5.5 and Claude Sonnet 5.5 moved to legacy when Claude Opus 5.6 and Claude Sonnet 5.6 launched on December 21, 2026. Claude Sonnet 5 moved to legacy when Claude Sonnet 5.5 launched on September 28, 2026; Claude Haiku 4.5 moved to legacy when Claude Haiku 5.5 launched on October 7, 2026. Claude Opus 5 moved to legacy status when Claude Opus 5.5 launched on September 22, 2026; Claude Fable 5 moved to legacy when Claude Fable 5.1 launched on September 1, 2026; Claude Fable 5.1 moved to legacy when Claude Fable 5.2 launched on November 9, 2026. Claude Opus 4.5 is **deprecated** (retires January 22, 2027; replace with `claude-opus-5-6`, or `claude-opus-5-5` if your organization can't meet Claude Opus 5.6's data retention requirement). Claude Sonnet 4.5 was **retired** on November 30, 2026 on Anthropic-operated platforms and remains only on Amazon Bedrock `bedrock-runtime` as deprecated (recommended replacement: `claude-sonnet-5-6`).

| Feature                       | Claude Opus 5.5             | Claude Sonnet 5.5           | Claude Opus 5           | Claude Fable 5.1           | Claude Sonnet 5           | Claude Fable 5           | Claude Opus 4.8           | Claude Opus 4.7           | Claude Opus 4.6              | Claude Sonnet 4.6           | Claude Haiku 4.5           | Claude Opus 4.5                         |
| :---------------------------- | :-------------------------- | :-------------------------- | :---------------------- | :------------------------- | :------------------------ | :----------------------- | :------------------------ | :------------------------ | :--------------------------- | :-------------------------- | :------------------------- | :-------------------------------------- |
| **Claude API ID**             | claude-opus-5-5             | claude-sonnet-5-5           | claude-opus-5           | claude-fable-5-1           | claude-sonnet-5           | claude-fable-5           | claude-opus-4-8           | claude-opus-4-7           | claude-opus-4-6              | claude-sonnet-4-6           | claude-haiku-4-5-20251001  | claude-opus-4-5-20251101                |
| **Claude API alias**          | claude-opus-5-5             | claude-sonnet-5-5           | claude-opus-5           | claude-fable-5-1           | claude-sonnet-5           | claude-fable-5           | claude-opus-4-8           | claude-opus-4-7           | claude-opus-4-6              | claude-sonnet-4-6           | claude-haiku-4-5           | claude-opus-4-5                         |
| **AWS Bedrock ID**            | anthropic.claude-opus-5-5   | anthropic.claude-sonnet-5-5 | anthropic.claude-opus-5 | anthropic.claude-fable-5-1 | anthropic.claude-sonnet-5 | anthropic.claude-fable-5 | anthropic.claude-opus-4-8 | anthropic.claude-opus-4-7 | anthropic.claude-opus-4-6-v1 | anthropic.claude-sonnet-4-6 | anthropic.claude-haiku-4-5 | anthropic.claude-opus-4-5-20251101-v1:0 |
| **Google Cloud ID**           | claude-opus-5-5             | claude-sonnet-5-5           | claude-opus-5           | claude-fable-5-1           | claude-sonnet-5           | claude-fable-5           | claude-opus-4-8           | claude-opus-4-7           | claude-opus-4-6              | claude-sonnet-4-6           | claude-haiku-4-5@20251001  | claude-opus-4-5@20251101                |
| **Pricing**                   | $4/$20                      | $2/$10                      | $5/$25                  | $10/$50                    | $2/$10                    | $10/$50                  | $5/$25                    | $5/$25                    | $5/$25                       | $3/$15                      | $1/$5                      | $5/$25                                  |
| **Extended thinking**         | No                          | No                          | No                      | No                         | No                        | No                       | No                        | No                        | Yes (deprecated)             | Yes (deprecated)            | Yes                        | Yes                                     |
| **Adaptive thinking**         | Yes (always on)             | Yes                         | Yes                     | Yes (always on)            | Yes                       | Yes (always on)          | Yes                       | Yes                       | Yes                          | Yes                         | No                         | No                                      |
| **Comparative latency**       | Moderate                    | Fast                        | Moderate                | Slower                     | Fast                      | Slower                   | Moderate                  | Moderate                  | Moderate                     | Fast                        | Fastest                    | Moderate                                |
| **Context window**            | 1M                          | 1M                          | 1M                      | 1M                         | 1M                        | 1M                       | 1M                        | 1M                        | 1M                           | 1M                          | 200K                       | 200K                                    |
| **Max output**                | 128K                        | 128K                        | 128K                    | 128K                       | 128K                      | 128K                     | 128K                      | 128K                      | 128K                         | 128K                        | 64K                        | 64K                                     |
| **Reliable knowledge cutoff** | Jun 2026                    | Jun 2026                    | May 2026                | Jun 2026                   | Jan 2026                  | Jan 2026                 | Jan 2026                  | Jan 2026                  | May 2025                     | Aug 2025                    | Feb 2025                   | May 2025                                |
| **Training data cutoff**      | Jun 2026                    | Jun 2026                    | May 2026                | Jun 2026                   | Jan 2026                  | Jan 2026                 | Jan 2026                  | Jan 2026                  | Aug 2025                     | Jan 2026                    | Jul 2025                   | Aug 2025                                |

> **Note:** Claude Sonnet 4.5 (`claude-sonnet-4-5-20250929`) was retired on November 30, 2026 on Anthropic-operated platforms (still available as deprecated on Amazon Bedrock `bedrock-runtime`). Claude Opus 4.5 (`claude-opus-4-5-20251101`) is deprecated and retires January 22, 2027. Claude Opus 4.1 (`claude-opus-4-1-20250805`) was retired on August 5, 2026 (still available on Claude Models on Google Cloud (Google managed) and Bedrock). Requests to this model now return an error; migrate to Claude Opus 5.6. Claude Sonnet 4 (`claude-sonnet-4-20250514`) and Claude Opus 4 (`claude-opus-4-20250514`) were retired June 15, 2026 (still available on Claude Models on Google Cloud (Google managed)).

## Model IDs and Versioning

Every Claude model ID is a pinned snapshot. Models with a date in the ID (for example, `20250929`) are fixed to that specific release. Starting with the Claude 4.6 generation, model IDs use a dateless format that is also a pinned snapshot, not an evergreen pointer. For models before the 4.6 generation, entries in the Claude API alias column are convenience pointers that resolve to a dated model ID.

You can query model capabilities and token limits programmatically with the Models API. The response includes `max_input_tokens`, `max_tokens`, and a `capabilities` object for every available model. Each model also reports `line` (the model line it belongs to, e.g. `opus` for Claude Opus 4.5 and 4.6; `null` when none; read it instead of parsing `id`). `capabilities` also includes `thinking.types.disabled` and `thinking.types.between_tools` (whether the model accepts `thinking: {type: "disabled"}` / `{type: "between_tools"}`; e.g. Claude Sonnet 5.5 supports `between_tools` but not `disabled`), `server_tools` (whether web search and code execution are accepted; not web fetch), the separate top-level `code_execution` (whether code in the code execution tool can call the request's other tools, as in programmatic tool calling; e.g. `false` on Claude Haiku 4.5), and `async_tools` (async tools support; when `false`, a request with the `wait_20261101` tool or a `tool_result` with `status: "running"` returns 400).

## Platform Availability

Models are available via:

- Claude API (direct)
- Claude Platform on AWS
- Amazon Bedrock
- Google Cloud
- Microsoft Foundry (select models)

Starting with Claude Sonnet 4.5 and all subsequent models (including Claude Sonnet 4.6), Bedrock offers two endpoint types: **global endpoints** (dynamic routing for maximum availability) and **regional endpoints** (guaranteed data routing through specific geographic regions). Google Cloud offers three endpoint types: global endpoints, **multi-region endpoints** (dynamic routing within a geographic area), and regional endpoints.

Claude Platform on AWS uses the same model IDs as the Claude API (for example, `claude-opus-4-6`), not Bedrock-style IDs. Model lifecycle on Claude Platform on AWS follows Anthropic's first-party model deprecations, not Bedrock's.

## Key Capabilities

- **Performance:** Top-tier results in reasoning, coding, multilingual tasks, long-context handling, honesty, and image processing
- **Adaptive thinking:** Sonnet 5.5, Haiku 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5, and Sonnet 4.6 support dynamic thinking allocation; Opus 5.6, Sonnet 5.6, Opus 5.5, Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, and Mythos 5 have always-on adaptive thinking
- **1M context:** 1M token context window on Claude Opus 5.6, Sonnet 5.6, Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, Mythos 5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5, and Sonnet 4.6
- **Context awareness:** per the live Context windows page, only Haiku 4.5 (and Sonnet 4.5 where still available) track remaining context budget

## Migration

- For migrating to Claude Opus 5.6 or Claude Sonnet 5.6, see [Migrating to Claude Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) and [Migrating to Claude Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide)
- For migrating to Claude Opus 5.5, see [Migrating to Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide)
