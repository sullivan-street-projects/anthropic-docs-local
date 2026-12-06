---
title: "Models Overview"
source_url: "https://platform.claude.com/docs/en/docs/about-claude/models"
source_type: "web-extracted"
fetched_at: "2026-12-06T00:00:00Z"
category: "api"
---

# Models Overview

Claude is a family of state-of-the-art large language models developed by Anthropic. If you're unsure which model to use, start with **Claude Opus 5.5** for most workloads. Use **Claude Fable 5.2** for demanding reasoning and long-horizon agentic work, or when your evals on Claude Opus 5.5 at higher effort still fall short.

All current Claude models support text and image input, text output, multilingual capabilities, vision, and tool use. Models are available through the Claude API, Claude Platform on AWS, Amazon Bedrock, Google Cloud, and Microsoft Foundry.

## Claude Fable 5.2 and Claude Mythos 5.2

Claude Fable 5.2 (`claude-fable-5-2`) succeeds Claude Fable 5.1 as Anthropic's most capable widely released model, built for demanding reasoning and long-horizon agentic work. It launched November 9, 2026 at $8 / $40 per MTok (down from $10 / $50 on Fable 5.1), with cache reads at $0.20 / MTok (2.5% of input), outputs up to 30% faster than Fable 5.1, and fast mode on the Claude API (`speed: "fast"`, no beta header) at $16 / $80 per MTok. Claude Mythos 5.2 (`claude-mythos-5-2`) shares its capabilities and pricing but is available only to organizations verified through Anthropic's verification programs (such as the Cyber Verification Program).

Claude Fable 5.2 is available on the Claude API, Amazon Bedrock (`bedrock-runtime`, ID `global.anthropic.claude-fable-5-2`), Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed and Google managed), and Microsoft Foundry. API changes vs. Fable 5.1: the preserved-thinking prefix check is enforced for every account (editing the prefix then resending a later thinking block → 400); thinking blocks are account-bound; Fable 5.2 reads other models' thinking blocks, but no other model reads Fable 5.2's (they are dropped on a switch); computer use requires `computer_toolset_20260801`; an advisor-tool executor on Fable 5.2 accepts only Fable 5.2 / Mythos 5.2 as advisor. 30-day data retention is required.

Claude Fable 5.1 (`claude-fable-5-1`) and Claude Mythos 5.1 (`claude-mythos-5-1`), launched September 1, 2026, remain Active, as do Claude Fable 5 (`claude-fable-5`) and Claude Mythos 5 (`claude-mythos-5`); Claude Mythos Preview (`claude-mythos-preview`) is deprecated. Claude Fable 5.1 and Mythos 5.1 are listed with the earlier models below.

## Latest Models (Recommended)

| Feature                       | Claude Fable 5.2                                      | Claude Opus 5.5                                    | Claude Sonnet 5.5                              | Claude Haiku 5.5                                                                         |
| :---------------------------- | :---------------------------------------------------- | :------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Description**               | For demanding reasoning and long-horizon agentic work | For long-running agentic coding and knowledge work | The best combination of speed and intelligence | For high-volume, latency-sensitive tasks such as classification, extraction, and routing |
| **Claude API ID**             | claude-fable-5-2                                      | claude-opus-5-5                                    | claude-sonnet-5-5                              | claude-haiku-5-5                                                                         |
| **Claude API alias**          | claude-fable-5-2                                      | claude-opus-5-5                                    | claude-sonnet-5-5                              | claude-haiku-5-5                                                                         |
| **AWS Bedrock ID**            | global.anthropic.claude-fable-5-2                     | anthropic.claude-opus-5-5                          | anthropic.claude-sonnet-5-5                    | anthropic.claude-haiku-5-5                                                               |
| **Google Cloud ID**           | claude-fable-5-2                                      | claude-opus-5-5                                    | claude-sonnet-5-5                              | claude-haiku-5-5                                                                         |
| **Microsoft Foundry ID**      | claude-fable-5-2                                      | claude-opus-5-5                                    | claude-sonnet-5-5                              | claude-haiku-5-5                                                                         |
| **Pricing**                   | $8 / $40 per MTok (input / output)                    | $4 / $20 per MTok                                  | $2 / $10 per MTok                              | From $0.10 / $0.50 per MTok                                                               |
| **Thinking**                  | Adaptive (always on)                                  | Adaptive (always on)                               | Adaptive                                       | Adaptive                                                                                 |
| **Default effort**            | high                                                  | medium                                             | high                                           | medium                                                                                   |
| **Comparative latency**       | Moderate                                              | Moderate                                           | Fast                                           | Fastest                                                                                  |
| **Context window**            | 1M tokens                                             | 1M tokens                                          | 1M tokens                                      | 1M tokens                                                                                |
| **Max output**                | 128k tokens                                           | 128k tokens                                        | 128k tokens                                    | 128k tokens                                                                              |
| **Reliable knowledge cutoff** | Jun 2026                                              | Jun 2026                                           | Jun 2026                                       | Jun 2026                                                                                 |
| **Training data cutoff**      | Jun 2026                                              | Jun 2026                                           | Jun 2026                                       | Jun 2026                                                                                 |

> **Note:** Claude Haiku 5.5 (`claude-haiku-5-5`) launched October 7, 2026 as the fastest current model, for high-volume, latency-sensitive tasks (classification, extraction, routing). It is the first Haiku with a 1M-token context window, 128K max output, and adaptive thinking (default effort `medium`), and starts at $0.10 / $0.50 per MTok. Claude Sonnet 5.5 (`claude-sonnet-5-5`) launched September 28, 2026 at $2 / $10 per MTok. Both replace the now-legacy Claude Haiku 4.5 and Claude Sonnet 5 in the current lineup.

> **Note:** Prompt cache reads cost 10% of the base input price, but only 2.5% on Claude Fable 5.2 and Claude Mythos 5.2 ($0.20 / MTok) and Claude Fable 5.1 and Claude Mythos 5.1 ($0.25 / MTok), and 5% on Claude Opus 5.5 and Claude Sonnet 5.5.

> **Note:** Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1, and Claude Mythos 5.1 use the tokenizer introduced with Claude Opus 4.7. Compared to models before Claude Opus 4.7, the same text produces roughly 30% more tokens. The exact increase depends on the content.

> **Note:** Claude Fable 5.1, Claude Opus 5.5, and Claude Sonnet 5 are available on Bedrock through Claude in Amazon Bedrock (the Messages-API Bedrock endpoint).

> **Note:** On Claude Opus 5.5 and Claude Haiku 5.5, the `effort` parameter defaults to `medium`; on Claude Fable 5.2, Claude Fable 5.1, and Claude Sonnet 5.5 it defaults to `high`. On Claude Opus 5.5, thinking cannot be disabled (omit `thinking` and steer depth with `effort`), and `tool_choice` types `any` and `tool` return a 400 error (use `auto` with strict tool use). Set `effort` explicitly to use a different level.

> **Note:** The Max output values above apply to the synchronous Messages API. On the Message Batches API, Claude Opus 5.5, Opus 5, Sonnet 5.5, Sonnet 5, Haiku 5.5, Opus 4.8, Opus 4.7, Opus 4.6, and Sonnet 4.6 support up to 300k output tokens by using the `output-300k-2026-03-24` beta header.

> **Note:** On Microsoft Foundry, Claude Opus 4.8 has a 200k-token context window.

Claude Mythos 5.2, Claude Mythos 5.1, and Claude Mythos Preview are offered separately for defensive cybersecurity (and, for Mythos 5.2, life-sciences) workflows. Access requires verification through Anthropic's verification programs; there is no self-serve sign-up.

## Legacy Models (Still Available)

Claude Fable 5.1 left the current lineup when Claude Fable 5.2 launched on November 9, 2026 (it remains Active). Claude Sonnet 5 moved to legacy when Claude Sonnet 5.5 launched on September 28, 2026; Claude Haiku 4.5 moved to legacy when Claude Haiku 5.5 launched on October 7, 2026. Claude Opus 5 moved to legacy status when Claude Opus 5.5 launched on September 22, 2026; Claude Fable 5 moved to legacy when Claude Fable 5.1 launched on September 1, 2026. Claude Sonnet 4.5 **retired** November 30, 2026 (replace with `claude-sonnet-5-5`). Claude Opus 4.5 is **deprecated** (retires January 22, 2027; replace with `claude-opus-5-5`).

| Feature                       | Claude Fable 5.1 | Claude Opus 5           | Claude Sonnet 5           | Claude Fable 5           | Claude Opus 4.8           | Claude Opus 4.7           | Claude Opus 4.6              | Claude Sonnet 4.6           | Claude Haiku 4.5            | Claude Sonnet 4.5                         | Claude Opus 4.5                         |
| :---------------------------- | :--- | :---------------------- | :------------------------ | :----------------------- | :------------------------ | :------------------------ | :--------------------------- | :-------------------------- | :-------------------------- | :---------------------------------------- | :-------------------------------------- |
| **Claude API ID**             | claude-fable-5-1 | claude-opus-5           | claude-sonnet-5           | claude-fable-5           | claude-opus-4-8           | claude-opus-4-7           | claude-opus-4-6              | claude-sonnet-4-6           | claude-haiku-4-5-20251001   | claude-sonnet-4-5-20250929                | claude-opus-4-5-20251101                |
| **Claude API alias**          | claude-fable-5-1 | claude-opus-5           | claude-sonnet-5           | claude-fable-5           | claude-opus-4-8           | claude-opus-4-7           | claude-opus-4-6              | claude-sonnet-4-6           | claude-haiku-4-5            | claude-sonnet-4-5                         | claude-opus-4-5                         |
| **AWS Bedrock ID**            | anthropic.claude-fable-5-1 | anthropic.claude-opus-5 | anthropic.claude-sonnet-5 | anthropic.claude-fable-5 | anthropic.claude-opus-4-8 | anthropic.claude-opus-4-7 | anthropic.claude-opus-4-6-v1 | anthropic.claude-sonnet-4-6 | anthropic.claude-haiku-4-5  | anthropic.claude-sonnet-4-5-20250929-v1:0 | anthropic.claude-opus-4-5-20251101-v1:0 |
| **Google Cloud ID**           | claude-fable-5-1 | claude-opus-5           | claude-sonnet-5           | claude-fable-5           | claude-opus-4-8           | claude-opus-4-7           | claude-opus-4-6              | claude-sonnet-4-6           | claude-haiku-4-5@20251001   | claude-sonnet-4-5@20250929                | claude-opus-4-5@20251101                |
| **Pricing**                   | $10/$50 | $5/$25                  | $2/$10                    | $10/$50                  | $5/$25                    | $5/$25                    | $5/$25                       | $3/$15                      | $1/$5                       | $3/$15                                    | $5/$25                                  |
| **Extended thinking**         | No | No                      | No                        | No                       | No                        | No                        | Yes (deprecated)             | Yes (deprecated)            | Yes                         | Yes                                       | Yes                                     |
| **Adaptive thinking**         | Yes (always on) | Yes                     | Yes                       | Yes (always on)          | Yes                       | Yes                       | Yes                          | Yes                         | No                          | No                                        | No                                      |
| **Comparative latency**       | Slower | Moderate                | Fast                      | Slower                   | Moderate                  | Moderate                  | Moderate                     | Fast                        | Fastest                     | Fast                                      | Moderate                                |
| **Context window**            | 1M | 1M                      | 1M                        | 1M                       | 1M                        | 1M                        | 1M                           | 1M                          | 200K                        | 200K                                      | 200K                                    |
| **Max output**                | 128K | 128K                    | 128K                      | 128K                     | 128K                      | 128K                      | 128K                         | 128K                        | 64K                         | 64K                                       | 64K                                     |
| **Reliable knowledge cutoff** | Jun 2026 | May 2026                | Jan 2026                  | Jan 2026                 | Jan 2026                  | Jan 2026                  | May 2025                     | Aug 2025                    | Feb 2025                    | Jan 2025                                  | May 2025                                |
| **Training data cutoff**      | Jun 2026 | May 2026                | Jan 2026                  | Jan 2026                 | Jan 2026                  | Jan 2026                  | Aug 2025                     | Jan 2026                    | Jul 2025                    | Jul 2025                                  | Aug 2025                                |

> **Note:** Claude Opus 4.1 (`claude-opus-4-1-20250805`) was retired on August 5, 2026. Requests to this model now return an error; migrate to Claude Opus 5.5.

## Model IDs and Versioning

Every Claude model ID is a pinned snapshot. Models with a date in the ID (for example, `20250929`) are fixed to that specific release. Starting with the Claude 4.6 generation, model IDs use a dateless format that is also a pinned snapshot, not an evergreen pointer. For models before the 4.6 generation, entries in the Claude API alias column are convenience pointers that resolve to a dated model ID.

You can query model capabilities and token limits programmatically with the Models API. The response includes `max_input_tokens`, `max_tokens`, and a `capabilities` object for every available model.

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
- **Adaptive thinking:** Sonnet 5.5, Haiku 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5, and Sonnet 4.6 support dynamic thinking allocation; Opus 5.5, Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, and Mythos 5 have always-on adaptive thinking
- **1M context:** 1M token context window on Claude Fable 5.2, Mythos 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.1, Mythos 5.1, Fable 5, Mythos 5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5, and Sonnet 4.6
- **Context awareness:** Sonnet 5.5, Haiku 5.5, Sonnet 5, Sonnet 4.6, Sonnet 4.5, and Haiku 4.5 track remaining context budget

## Migration

- For migrating to Claude Fable 5.2 (from Fable 5.1 or a Claude Opus model), see [Claude Fable 5.2 migration guide](https://platform.claude.com/docs/en/models/fable-5-2/migration-guide)
- For migrating to Claude Opus 5.5, see [Migrating to Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide)
