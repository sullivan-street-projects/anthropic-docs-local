---
title: "Model Deprecations"
source_url: "https://platform.claude.com/docs/en/about-claude/model-deprecations"
source_type: "web-extracted"
fetched_at: "2026-12-22T00:00:00Z"
category: "models"
---

# Model Deprecations

As safer and more capable models launch, Anthropic regularly retires older ones. Applications relying on Anthropic models may need occasional updates to keep working. Impacted customers will always be notified by email and in the documentation. This page lists all API deprecations, along with recommended replacements.

## Model Lifecycle

- **Active**: The model is fully supported and recommended for use.
- **Legacy**: The model will no longer receive updates and may be deprecated in the future.
- **Deprecated**: The model is still functional but no longer recommended. Anthropic provides a recommended replacement and assigns a retirement date.
- **Retired**: The model is no longer available for use. Requests to retired models will fail.

**Warning:** Deprecated models are likely to be less reliable than active models. Move workloads to active models to maintain the highest level of support and reliability.

The dates on this page apply to Anthropic-operated platforms: the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Microsoft Foundry. Partner-operated platforms (Amazon Bedrock and Claude Models on Google Cloud (Google managed)) set their own retirement schedules, so a model's lifecycle status and dates can differ.

## Migrating to Replacements

Once a model is deprecated, migrate all usage to a suitable replacement before the retirement date. Requests to models past the retirement date will fail; on the Claude API, the Messages API returns a 404 `not_found_error`. Consider thorough testing of your applications with the new models well before the retirement date.

For specific migration instructions, see the [Migration guide](https://platform.claude.com/docs/en/about-claude/models/migration-guide).

## Notifications

Before a model retires, Anthropic announces the retirement on this page and emails customers with active deployments of that model on the Claude API. If you use a cloud platform (even one Anthropic operates), check which retirement dates apply to you instead of relying on an email. For publicly released models, Anthropic gives at least 60 days' notice before retirement.

## Auditing Model Usage

To identify usage of deprecated models:

1. Go to the [Usage](https://platform.claude.com/spending/api-usage) page in Claude Console
2. Click the "Export" button
3. Review the downloaded CSV to see usage broken down by API key and model

## Best Practices

1. Regularly check the documentation for updates on model deprecations.
2. Test your applications with newer models well before the retirement date.
3. Update your code to use the recommended replacement model as soon as possible.
4. Contact the support team if you need assistance with migration or have any questions.

## Model Status

Current and recently retired models are listed in the following table with their status:

| API Model Name               | Current State | Deprecated         | Tentative Retirement Date          |
| :--------------------------- | :------------ | :----------------- | :--------------------------------- |
| `claude-fable-5-2`           | Active        | N/A                | Not sooner than November 9, 2027   |
| `claude-mythos-5-2`          | Active        | N/A                | Not sooner than November 9, 2027   |
| `claude-fable-5-1`           | Active        | N/A                | Not sooner than September 1, 2027  |
| `claude-mythos-5-1`          | Active        | N/A                | Not sooner than September 1, 2027  |
| `claude-fable-5`             | Active        | N/A                | Not sooner than June 9, 2027       |
| `claude-mythos-5`            | Active        | N/A                | Not sooner than June 9, 2027       |
| `claude-mythos-preview`      | Deprecated    | June 9, 2026       | To be announced                    |
| `claude-opus-5-6`            | Active        | N/A                | Not sooner than December 21, 2027  |
| `claude-opus-5-5`            | Active        | N/A                | Not sooner than September 22, 2027 |
| `claude-opus-5`              | Active        | N/A                | Not sooner than July 24, 2027      |
| `claude-opus-4-8`            | Active        | N/A                | Not sooner than May 28, 2027       |
| `claude-opus-4-7`            | Active        | N/A                | Not sooner than April 16, 2027     |
| `claude-opus-4-6`            | Active        | N/A                | Not sooner than February 5, 2027   |
| `claude-opus-4-5-20251101`   | Deprecated    | November 23, 2026  | January 22, 2027                   |
| `claude-opus-4-1-20250805`   | Retired       | June 5, 2026       | August 5, 2026                     |
| `claude-opus-4-20250514`     | Retired       | April 14, 2026     | June 15, 2026                      |
| `claude-sonnet-5-6`          | Active        | N/A                | Not sooner than December 21, 2027  |
| `claude-sonnet-5-5`          | Active        | N/A                | Not sooner than September 28, 2027 |
| `claude-sonnet-5`            | Active        | N/A                | Not sooner than June 30, 2027      |
| `claude-sonnet-4-6`          | Active        | N/A                | Not sooner than February 17, 2027  |
| `claude-sonnet-4-5-20250929` | Retired       | September 30, 2026 | November 30, 2026                  |
| `claude-sonnet-4-20250514`   | Retired       | April 14, 2026     | June 15, 2026                      |
| `claude-3-7-sonnet-20250219` | Retired       | October 28, 2025   | February 19, 2026                  |
| `claude-haiku-5-5`           | Active        | N/A                | Not sooner than October 7, 2027    |
| `claude-haiku-4-5-20251001`  | Active        | N/A                | Not sooner than October 15, 2026   |
| `claude-3-5-haiku-20241022`  | Retired       | December 19, 2025  | February 19, 2026                  |
| `claude-3-haiku-20240307`    | Retired       | February 19, 2026  | April 20, 2026                     |

## Deprecation History

### 2026-11-23: Claude Opus 4.5 model

On November 23, 2026, Anthropic notified developers using Claude Opus 4.5 of its upcoming retirement on the Claude API.

| Retirement Date  | Deprecated Model           | Recommended Replacement                |
| :--------------- | :------------------------- | :------------------------------------- |
| January 22, 2027 | `claude-opus-4-5-20251101` | `claude-opus-5-6` or `claude-opus-5-5` |

This retirement includes `claude-opus-4-5`, the same model's ID without a date.

Move to Claude Opus 5.6. If your organization can't meet that model's [data retention requirement](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide?from-model=opus-4-5#data-retention), move to Claude Opus 5.5 instead. The [Claude Opus 5.6 migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide#migrating-from-claude-opus-45) lists what to change; most of those changes also apply to Claude Opus 5.5. For how the two differ, see [What's new in Claude Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6).

### 2026-09-30: Claude Sonnet 4.5 model

**Note:** This model was retired on Anthropic-operated platforms on November 30, 2026. It remains available as a deprecated model on Amazon Bedrock (`bedrock-runtime`).

On September 30, 2026, Anthropic notified developers using Claude Sonnet 4.5 of its upcoming retirement on the Claude API.

| Retirement Date   | Deprecated Model             | Recommended Replacement |
| :---------------- | :--------------------------- | :---------------------- |
| November 30, 2026 | `claude-sonnet-4-5-20250929` | `claude-sonnet-5-6`     |

This retirement includes `claude-sonnet-4-5`, the same model's ID without a date. To migrate, see the [Claude Sonnet 5.6 migration guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide#migrating-from-sonnet-45).

### 2026-06-05: Claude Opus 4.1 model

**Note:** This model was retired August 5, 2026.

On June 5, 2026, Anthropic notified developers using Claude Opus 4.1 of its upcoming retirement on the Claude API.

| Retirement Date | Deprecated Model           | Recommended Replacement |
| :-------------- | :------------------------- | :---------------------- |
| August 5, 2026  | `claude-opus-4-1-20250805` | `claude-opus-4-8`       |

### 2026-04-14: Claude Sonnet 4 and Claude Opus 4 models (Retired June 15, 2026)

On April 14, 2026, Anthropic notified developers using Claude Sonnet 4 and Claude Opus 4 models of their upcoming retirement on the Claude API.

| Retirement Date | Deprecated Model           | Recommended Replacement |
| :-------------- | :------------------------- | :---------------------- |
| June 15, 2026   | `claude-sonnet-4-20250514` | `claude-sonnet-5-5`     |
| June 15, 2026   | `claude-opus-4-20250514`   | `claude-opus-4-8`       |

### 2026-02-19: Claude Haiku 3 (Retired April 20, 2026)

| Retirement Date | Deprecated Model          | Recommended Replacement     |
| :-------------- | :------------------------ | :-------------------------- |
| April 20, 2026  | `claude-3-haiku-20240307` | `claude-haiku-4-5-20251001` |

### 2025-12-19: Claude Haiku 3.5 (Retired February 19, 2026)

| Retirement Date   | Deprecated Model            | Recommended Replacement     |
| :---------------- | :-------------------------- | :-------------------------- |
| February 19, 2026 | `claude-3-5-haiku-20241022` | `claude-haiku-4-5-20251001` |

### 2025-10-28: Claude Sonnet 3.7 (Retired February 19, 2026)

| Retirement Date   | Deprecated Model             | Recommended Replacement |
| :---------------- | :--------------------------- | :---------------------- |
| February 19, 2026 | `claude-3-7-sonnet-20250219` | `claude-sonnet-5-5`     |

### 2025-08-13: Claude Sonnet 3.5 (Retired October 28, 2025)

| Retirement Date  | Deprecated Model             | Recommended Replacement |
| :--------------- | :--------------------------- | :---------------------- |
| October 28, 2025 | `claude-3-5-sonnet-20240620` | `claude-sonnet-5-5`     |
| October 28, 2025 | `claude-3-5-sonnet-20241022` | `claude-sonnet-5-5`     |

### 2025-06-30: Claude Opus 3 (Retired January 5, 2026)

| Retirement Date | Deprecated Model         | Recommended Replacement |
| :-------------- | :----------------------- | :---------------------- |
| January 5, 2026 | `claude-3-opus-20240229` | `claude-opus-4-8`       |

### 2025-01-21: Claude 2, 2.1, Sonnet 3 (Retired July 21, 2025)

| Retirement Date | Deprecated Model           | Recommended Replacement |
| :-------------- | :------------------------- | :---------------------- |
| July 21, 2025   | `claude-2.0`               | `claude-opus-4-8`       |
| July 21, 2025   | `claude-2.1`               | `claude-opus-4-8`       |
| July 21, 2025   | `claude-3-sonnet-20240229` | `claude-sonnet-5-5`     |

### 2024-09-04: Claude 1 and Instant (Retired November 6, 2024)

| Retirement Date  | Deprecated Model                                  | Recommended Replacement     |
| :--------------- | :------------------------------------------------ | :-------------------------- |
| November 6, 2024 | `claude-1.0` through `claude-1.3`                 | `claude-haiku-4-5-20251001` |
| November 6, 2024 | `claude-instant-1.0` through `claude-instant-1.2` | `claude-haiku-4-5-20251001` |

## API Parameter Deprecations

Anthropic occasionally deprecates request parameters that no longer apply to current models. A new model can reject a deprecated parameter, and a new API version can remove it for every model.

| Parameter                       | Status                              | Behavior                                                                                                                                      | Recommended Replacement                         |
| :------------------------------ | :---------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------- |
| `temperature`, `top_p`, `top_k` | Removed in API version `2026-10-21` | Returns a 400 error. Earlier API versions return it when set to a non-default value on Claude 4.7 and later models and Claude Mythos Preview. | Omit and use prompting to guide model behavior. |

For migration steps, see the [Migration guide](https://platform.claude.com/docs/en/about-claude/models/migration-guide).

## Deprecation Downsides and Mitigations

Anthropic currently deprecates and retires models to ensure capacity for new model releases. This comes with downsides:

- Users who value specific models must migrate to new versions
- Researchers lose access to models for ongoing and comparative studies
- Model retirement introduces safety- and model welfare-related risks

At some point, Anthropic hopes to make past models publicly available again. In the meantime, Anthropic has committed to long-term preservation of model weights and other measures to help mitigate these impacts. For more details, see [Commitments on Model Deprecation and Preservation](https://www.anthropic.com/research/deprecation-commitments).
