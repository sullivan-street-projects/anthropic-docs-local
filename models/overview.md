---
title: "Claude Models Overview"
source_url: "https://platform.claude.com/docs/en/about-claude/models/overview"
source_type: "web-extracted"
fetched_at: "2026-12-06T00:00:00Z"
category: "models"
---

# Models Overview

Claude is a family of state-of-the-art large language models developed by Anthropic. This guide introduces the available models and compares their performance.

## Choosing a Model

If you're unsure which model to use, start with **Claude Opus 5.5** for most workloads. Use **Claude Fable 5.2** for demanding reasoning and long-horizon agentic work, or when your evals on Claude Opus 5.5 at higher effort still fall short. Claude Fable 5.2 can also act as an advisor or orchestrator over cheaper models.

All current Claude models support text and image input, text output, multilingual capabilities, vision, and tool use. Models are available through the Claude API, Claude Platform on AWS, Amazon Bedrock, Google Cloud, and Microsoft Foundry.

### Claude Fable 5.2 and Claude Mythos 5.2

Claude Fable 5.2 (`claude-fable-5-2`) is Anthropic's most capable widely released model, built for demanding reasoning and long-horizon agentic work (multi-hour agent sessions, multistep deep research, analysis carried through to a finished document, spreadsheet, or deck). It launched November 9, 2026, replacing Claude Fable 5.1 in the current lineup at a lower price: $8 / input MTok and $40 / output MTok (Fable 5.1: $10 / $50), with cache reads at 2.5% of input ($0.20 / MTok), 5m cache writes $10 / MTok, and 1h cache writes $16 / MTok. Outputs are up to 30% faster than Fable 5.1, and **fast mode** (`speed: "fast"`, no beta header) gives up to 2.5x output tokens/sec at $16 / $80 per MTok. Claude Mythos 5.2 (`claude-mythos-5-2`) is the same model with the same specs and pricing, offered only to organizations verified through Anthropic's verification programs (such as the Cyber Verification Program).

Key API behavior on Claude Fable 5.2 / Mythos 5.2: adaptive thinking is always on (steer with `effort`, default `high`); `tool_choice` `any`/`tool` return 400; `temperature`/`top_p`/`top_k` should be omitted; the preserved-thinking **prefix check is enforced for every account** (editing the system prompt, tools, or an earlier message and then sending back a later Fable 5.2 thinking block returns 400); thinking blocks are account-bound; computer use requires `computer_toolset_20260801` (`computer_20251124` returns 400 except on Amazon Bedrock); as an advisor-tool executor it accepts only Fable 5.2 / Mythos 5.2 as advisor; and 30-day data retention is required (no ZDR unless expressly authorized). On Amazon Bedrock it is served on `bedrock-runtime` as `global.anthropic.claude-fable-5-2`.

Claude Fable 5.1 (`claude-fable-5-1`) and Claude Mythos 5.1 (`claude-mythos-5-1`), launched September 1, 2026, remain Active, as do Claude Fable 5 (`claude-fable-5`) and Claude Mythos 5 (`claude-mythos-5`); Claude Mythos Preview (`claude-mythos-preview`) is deprecated. Claude Fable 5.1 and Mythos 5.1 (retirement not sooner than September 1, 2027) are now listed with the earlier models.

### Latest Models Comparison

| Feature                       | Claude Fable 5.2                                      | Claude Opus 5.5                                    | Claude Sonnet 5.5                              | Claude Haiku 5.5                                                                          |
| :---------------------------- | :---------------------------------------------------- | :------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Description**               | For demanding reasoning and long-horizon agentic work | For long-running agentic coding and knowledge work | The best combination of speed and intelligence | For high-volume, latency-sensitive tasks such as classification, extraction, and routing |
| **Claude API ID**             | `claude-fable-5-2`                                    | `claude-opus-5-5`                                  | `claude-sonnet-5-5`                            | `claude-haiku-5-5`                                                                        |
| **Claude API alias**          | `claude-fable-5-2`                                    | `claude-opus-5-5`                                  | `claude-sonnet-5-5`                            | `claude-haiku-5-5`                                                                        |
| **AWS Bedrock ID**            | `global.anthropic.claude-fable-5-2`                   | `anthropic.claude-opus-5-5`                        | `anthropic.claude-sonnet-5-5`                  | `anthropic.claude-haiku-5-5`                                                              |
| **Google Cloud ID**           | `claude-fable-5-2`                                    | `claude-opus-5-5`                                  | `claude-sonnet-5-5`                            | `claude-haiku-5-5`                                                                        |
| **Microsoft Foundry ID**      | `claude-fable-5-2`                                    | `claude-opus-5-5`                                  | `claude-sonnet-5-5`                            | `claude-haiku-5-5`                                                                        |
| **Pricing**                   | $8 / input MTok, $40 / output MTok                    | $4 / input MTok, $20 / output MTok                 | $2 / input MTok, $10 / output MTok             | From $0.10 / input MTok, From $0.50 / output MTok                                         |
| **Thinking**                  | Adaptive (always on)                                  | Adaptive (always on)                               | Adaptive                                       | Adaptive                                                                                  |
| **Default effort**            | `high`                                                | `medium`                                           | `high`                                         | `medium`                                                                                  |
| **Comparative latency**       | Moderate                                              | Moderate                                           | Fast                                           | Fastest                                                                                   |
| **Context window**            | 1M tokens                                             | 1M tokens                                          | 1M tokens                                      | 1M tokens                                                                                 |
| **Max output**                | 128K tokens                                           | 128K tokens                                        | 128K tokens                                    | 128K tokens                                                                               |
| **Reliable knowledge cutoff** | Jun 2026                                              | Jun 2026                                           | Jun 2026                                       | Jun 2026                                                                                  |
| **Training data cutoff**      | Jun 2026                                              | Jun 2026                                           | Jun 2026                                       | Jun 2026                                                                                  |
| **Retirement**                | Not sooner than Nov 9, 2027                           | Not sooner than Sep 22, 2027                       | Not sooner than Sep 28, 2027                   | Not sooner than Oct 7, 2027                                                               |

**Notes:**

- See Pricing page for complete pricing information including Batch API discounts and prompt caching rates. Batch API requests are 50% off; prompt cache reads cost 10% of the base input price, but only 2.5% on Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1, and Claude Mythos 5.1 and 5% on Claude Opus 5.5 and Claude Sonnet 5.5.
- **Claude Fable 5.2** (`claude-fable-5-2`) launched November 9, 2026 and replaces Claude Fable 5.1 in the current lineup ($8 / $40 per MTok vs. $10 / $50; comparative latency Moderate vs. Slower). Fast mode is available for it on the Claude API at $16 / $80 per MTok.
- **Claude Haiku 5.5** (`claude-haiku-5-5`) launched October 7, 2026 as the fastest current model, for high-volume, latency-sensitive tasks (classification, extraction, routing). It is the first Haiku with a 1M-token context window, 128K max output, and adaptive thinking (default effort `medium`), and starts at $0.10 / input MTok and $0.50 / output MTok. It replaces Claude Haiku 4.5 (now legacy) in the current lineup.
- **Claude Sonnet 5.5** (`claude-sonnet-5-5`) launched September 28, 2026 as the best combination of speed and intelligence, priced at $2 / input MTok and $10 / output MTok. It replaces Claude Sonnet 5 (now legacy) in the current lineup.
- **Reliable knowledge cutoff** indicates the date through which a model's knowledge is most extensive and reliable. **Training data cutoff** is the broader date range of training data used. For more information, see Anthropic's Transparency Hub.
- Claude Fable 5.1, Claude Opus 5, and Claude Sonnet 5 are available on Bedrock through Claude in Amazon Bedrock (the Messages-API Bedrock endpoint).
- Claude Sonnet 5 is priced at $2 / $10 per MTok. This was introductory pricing that became the standard price on August 10, 2026 (the previously scheduled increase to $3 / $15 on September 1, 2026 will not occur).
- Claude Mythos 5.2, Claude Mythos 5.1, and Claude Mythos Preview are offered separately for defensive cybersecurity workflows as part of Project Glasswing. Access requires verification through Anthropic's verification programs (such as the Cyber Verification Program); there is no self-serve sign-up.
- Every Claude model ID is a pinned snapshot. Models with a date in the ID (e.g., `20250929`) are fixed to that specific release. Starting with the Claude 4.6 generation, model IDs use a dateless format that is also a pinned snapshot, not an evergreen pointer.
- Starting with **Claude Sonnet 4.5 and all subsequent models**, Bedrock offers two endpoint types: **global endpoints** (dynamic routing for maximum availability) and **regional endpoints** (guaranteed data routing through specific geographic regions). Google Cloud offers three endpoint types: global endpoints, **multi-region endpoints** (dynamic routing within a geographic area), and regional endpoints.
- **Claude Platform on AWS** uses the same model IDs as the Claude API (e.g., `claude-opus-4-6`), not Bedrock-style IDs. Model lifecycle on Claude Platform on AWS follows Anthropic's first-party Model deprecations, not Bedrock's.
- You can query model capabilities and token limits programmatically with the Models API. The response includes `max_input_tokens`, `max_tokens`, and a `capabilities` object for every available model.
- On Claude Opus 5.5, the `effort` parameter defaults to `medium`; on Claude Fable 5.2, Claude Fable 5.1, and Claude Sonnet 5.5 it defaults to `high`. Set `effort` explicitly to use a different level. On Claude Opus 5.5, thinking cannot be disabled (`thinking: {"type": "disabled"}` and the manual `enabled` form both return 400) — omit the `thinking` field and steer depth with `effort`; `tool_choice` types `any` and `tool` also return 400 (use `auto` with strict tool use).
- The Max output values above apply to the synchronous Messages API. On the Message Batches API, Claude Opus 5.5, Opus 5, Sonnet 5.5, Sonnet 5, Haiku 5.5, Opus 4.8, Opus 4.7, Opus 4.6, and Sonnet 4.6 support up to 300K output tokens by using the `output-300k-2026-03-24` beta header.
- Claude Fable 5.2 and Claude Fable 5.1 use the tokenizer introduced with Claude Opus 4.7; compared to models before Claude Opus 4.7, the same text produces roughly 30% more tokens. The exact increase depends on the content.

## Legacy Models

Legacy models remain available. Claude Fable 5.1 moved out of the current lineup when Claude Fable 5.2 launched on November 9, 2026 (it remains Active). Claude Sonnet 5 moved to legacy when Claude Sonnet 5.5 launched on September 28, 2026; Claude Haiku 4.5 moved to legacy when Claude Haiku 5.5 launched on October 7, 2026. Claude Opus 5 moved to legacy status when Claude Opus 5.5 launched on September 22, 2026; Claude Fable 5 moved to legacy when Claude Fable 5.1 launched on September 1, 2026. Claude Sonnet 4.5 **retired** November 30, 2026 (replace with `claude-sonnet-5-5`). Claude Opus 4.5 is **deprecated** (see Model deprecations): it retires January 22, 2027, with `claude-opus-5-5` as the recommended replacement.

| Feature                       | Claude Fable 5.1 | Claude Opus 5             | Claude Sonnet 5             | Claude Fable 5             | Claude Opus 4.8             | Claude Opus 4.7             | Claude Opus 4.6                | Claude Sonnet 4.6             | Claude Haiku 4.5                 | Claude Sonnet 4.5                           | Claude Opus 4.5                           |
| :---------------------------- | :--- | :------------------------ | :-------------------------- | :------------------------- | :-------------------------- | :-------------------------- | :----------------------------- | :---------------------------- | :------------------------------- | :------------------------------------------ | :---------------------------------------- |
| **Claude API ID**             | `claude-fable-5-1` | `claude-opus-5`           | `claude-sonnet-5`           | `claude-fable-5`           | `claude-opus-4-8`           | `claude-opus-4-7`           | `claude-opus-4-6`              | `claude-sonnet-4-6`           | `claude-haiku-4-5-20251001`      | `claude-sonnet-4-5-20250929`                | `claude-opus-4-5-20251101`                |
| **Claude API alias**          | `claude-fable-5-1` | `claude-opus-5`           | `claude-sonnet-5`           | `claude-fable-5`           | `claude-opus-4-8`           | `claude-opus-4-7`           | `claude-opus-4-6`              | `claude-sonnet-4-6`           | `claude-haiku-4-5`               | `claude-sonnet-4-5`                         | `claude-opus-4-5`                         |
| **AWS Bedrock ID**            | `anthropic.claude-fable-5-1` | `anthropic.claude-opus-5` | `anthropic.claude-sonnet-5` | `anthropic.claude-fable-5` | `anthropic.claude-opus-4-8` | `anthropic.claude-opus-4-7` | `anthropic.claude-opus-4-6-v1` | `anthropic.claude-sonnet-4-6` | `anthropic.claude-haiku-4-5`     | `anthropic.claude-sonnet-4-5-20250929-v1:0` | `anthropic.claude-opus-4-5-20251101-v1:0` |
| **Google Cloud ID**           | `claude-fable-5-1` | `claude-opus-5`           | `claude-sonnet-5`           | `claude-fable-5`           | `claude-opus-4-8`           | `claude-opus-4-7`           | `claude-opus-4-6`              | `claude-sonnet-4-6`           | `claude-haiku-4-5@20251001`      | `claude-sonnet-4-5@20250929`                | `claude-opus-4-5@20251101`                |
| **Pricing**                   | $10/$50 MTok | $5/$25 MTok               | $2/$10 MTok                 | $10/$50 MTok               | $5/$25 MTok                 | $5/$25 MTok                 | $5/$25 MTok                    | $3/$15 MTok                   | $1/$5 MTok                       | $3/$15 MTok                                 | $5/$25 MTok                               |
| **Extended thinking**         | No | No                        | No                          | No                         | No                          | No                          | Yes (deprecated)               | Yes (deprecated)              | Yes                              | Yes                                         | Yes                                       |
| **Adaptive thinking**         | Yes (always on) | Yes                       | Yes                         | Yes (always on)            | Yes                         | Yes                         | Yes                            | Yes                           | No                               | No                                          | No                                        |
| **Comparative latency**       | Slower | Moderate                  | Fast                        | Slower                     | Moderate                    | Moderate                    | Moderate                       | Fast                          | Fastest                          | Fast                                        | Moderate                                  |
| **Context window**            | 1M tokens | 1M tokens                 | 1M tokens                   | 1M tokens                  | 1M tokens                   | 1M tokens                   | 1M tokens                      | 1M tokens                     | 200K tokens                      | 200K tokens                                 | 200K tokens                               |
| **Max output**                | 128K tokens | 128K tokens               | 128K tokens                 | 128K tokens                | 128K tokens                 | 128K tokens                 | 128K tokens                    | 128K tokens                   | 64K tokens                       | 64K tokens                                  | 64K tokens                                |
| **Reliable knowledge cutoff** | Jun 2026 | May 2026                  | Jan 2026                    | Jan 2026                   | Jan 2026                    | Jan 2026                    | May 2025                       | Aug 2025                      | Feb 2025                         | Jan 2025                                    | May 2025                                  |
| **Training data cutoff**      | Jun 2026 | May 2026                  | Jan 2026                    | Jan 2026                   | Jan 2026                    | Jan 2026                    | Aug 2025                       | Jan 2026                      | Jul 2025                         | Jul 2025                                    | Aug 2025                                  |

**Notes:**

- Claude Opus 4.7 uses a new tokenizer that increases token consumption approximately 1.0-1.35x depending on content type.
- Claude Opus 4.7 is available on Bedrock through Claude in Amazon Bedrock (the Messages-API Bedrock endpoint).

## Retired Models

- **Claude Opus 4.1** (`claude-opus-4-1-20250805`) -- retired August 5, 2026
- **Claude Sonnet 4** (`claude-sonnet-4-20250514`) -- retired June 15, 2026
- **Claude Opus 4** (`claude-opus-4-20250514`) -- retired June 15, 2026
- **Claude Haiku 3** (`claude-3-haiku-20240307`) -- retired April 20, 2026
- **Claude Sonnet 3.7** (`claude-3-7-sonnet-20250219`) -- retired February 19, 2026
- **Claude Haiku 3.5** (`claude-3-5-haiku-20241022`) -- retired February 19, 2026
- **Claude Opus 3** (`claude-3-opus-20240229`) -- retired January 5, 2026
- **Claude Sonnet 3.5** (`claude-3-5-sonnet-20240620`, `claude-3-5-sonnet-20241022`) -- retired October 28, 2025
- **Claude 2.0, 2.1, Sonnet 3** -- retired July 21, 2025
- **Claude 1, Instant** -- retired November 6, 2024

## Prompt and Output Performance

Claude 4 models excel in:

- **Performance**: Top-tier results in reasoning, coding, multilingual tasks, long-context handling, honesty, and image processing
- **Engaging responses**: Ideal for applications requiring rich, human-like interactions. Adjust prompts to guide output length; see prompt engineering guides for details.
- **Output quality**: Significant improvements when migrating from previous generations

## Migrating to Claude Opus 5.5

If you're on Claude Opus 5 or earlier, see [Migrating to Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide). Note the key API changes on Claude Opus 5.5: thinking cannot be disabled (omit `thinking`, steer with `effort`, which defaults to `medium`); `tool_choice` `any`/`tool` return 400 (use `auto` with strict tool use); and computer use requires the `computer_toolset_20260801` toolset (the earlier `computer_20251124` tool returns 400 on the Claude API and Google Cloud, but keeps working on Amazon Bedrock).
