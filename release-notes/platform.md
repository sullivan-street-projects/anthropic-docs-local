---
title: "Platform Release Notes"
source_url: "https://platform.claude.com/docs/en/release-notes/overview"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "release-notes"
---

# Claude Platform

Updates to the Claude Platform, including the Claude API, client SDKs, and the Claude Console.

> For release notes on Claude Apps, see the [Release notes for Claude Apps in the Claude Help Center](https://support.claude.com/en/articles/12138966-release-notes).
> For updates to Claude Code, see the [complete CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) in the `claude-code` repository.

### December 22, 2026

- Claude Enterprise cost and usage reports can now have `null` in `model`, `product`, and `context_window`. This applies to data from November 1, 2026 (UTC), in the [Usage and Cost Analytics API](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api) and the [Claude Enterprise Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api). Update your integration to accept these values. See [Working with the API](https://platform.claude.com/docs/en/manage-claude/analytics-api#working-with-the-api).
- These reports now show some costs during the month instead of after it closes. They aren’t new charges. November and December 2026 totals can be higher than in reports that you saved earlier. Request both months again and replace your saved rows.
- The [Claude Tag API](https://platform.claude.com/docs/en/manage-claude/claude-tag-api) can now manage a Claude Tag Bundle’s service credentials and allowed or blocked domains. The endpoints are in beta for Claude Enterprise organizations and require the `experimental-claude-tag-2026-10-21` beta header. Existing Enterprise Admin API keys with the `write:claude_tag` scope can make these changes. See [Manage a Claude Tag Bundle’s credentials](https://platform.claude.com/docs/en/manage-claude/claude-tag-api/credentials) and [Manage a Claude Tag Bundle’s domains](https://platform.claude.com/docs/en/manage-claude/claude-tag-api/domains).
- We’ve launched Resumable Messages in beta with the `resumption-2026-10-08` beta header. A response that stops at `max_tokens`, at the server timeout, or with `pause_turn` can return a resumption token. The client can send the complete blocks back with the token, and Claude continues from where it stopped. See [Resumable Messages](https://platform.claude.com/docs/en/build-with-claude/resumption).

### December 21, 2026

- We’ve launched **[Claude Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/overview)** (`claude-opus-5-6`), built for long-running agentic coding and knowledge work. It costs $4 USD per MTok of input and $20 USD per MTok of output. The model is available on the Claude API, [Amazon Bedrock (`bedrock-runtime`)](https://platform.claude.com/docs/en/build-with-claude/claude-on-amazon-bedrock-legacy), [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws), [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed), [Claude Models on Google Cloud (Google managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed), and [Claude in Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry). To get started, see [What’s new in Claude Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6) and [Prompting Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6).
- Claude Opus 5.6 requires 30-day data retention unless your organization is eligible to use it with zero data retention (ZDR). If you use ZDR or a cloud platform, [check that you meet the data retention requirement](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide#data-retention).
- Code written for Claude Opus 5.5 can break on Claude Opus 5.6, for example, if it edits a conversation’s system prompt, tools, or earlier messages. On the new model, [thinking summaries arrive after the reasoning ends](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/blocks#summaries-that-dont-stream), so if you show them live, add another progress indicator. Before you switch, work through the [Claude Opus 5.6 migration checklist](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide#migration-checklist).
- We’ve launched **[Claude Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/overview)** (`claude-sonnet-5-6`), built for well-scoped coding, agent, and enterprise workloads. It costs $2 USD per MTok of input and $10 USD per MTok of output. The model is available on the Claude API, [Amazon Bedrock (`bedrock-runtime`)](https://platform.claude.com/docs/en/build-with-claude/claude-on-amazon-bedrock-legacy), [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws), [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed), [Claude Models on Google Cloud (Google managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed), and [Claude in Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry). To get started, see [What’s new in Claude Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/whats-new-sonnet-5-6) and [Prompting Claude Sonnet 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-6).
- On Claude Sonnet 5.6, thinking is always on and the default [effort](https://platform.claude.com/docs/en/build-with-claude/effort) is `medium`. If you rely on Claude Sonnet 5.5’s `high` default, test several levels and set one explicitly.
- Code written for Claude Sonnet 5.5 can break on Claude Sonnet 5.6, for example, if it turns thinking off or edits a conversation’s system prompt, tools, or earlier messages. On the new model, [thinking summaries arrive after the reasoning ends](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/blocks#summaries-that-dont-stream), so if you show them live, add another progress indicator. Before you switch, work through the [Claude Sonnet 5.6 migration checklist](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide#migration-checklist).
- In rare cases on models later than Claude 5.5, a response with [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) or [strict tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use) can stop with the new stop reason [`schema_enforcement_failed`](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#schema-enforcement-failed). It means that the output didn’t match your schema. Before you switch models, handle this stop reason in your code, update your SDK, and see [Troubleshooting structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting) and [Nonstandard keywords](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules#schema-keywords).
- Claude Enterprise organizations can now use the Admin API to read which members took which [Claude Academy](https://academy.claude.com) courses and who completed them. The endpoint takes an Enterprise Admin API key with the `read:academy` scope. It isn’t available to organizations with HIPAA readiness enabled. See [Read Claude Academy enrollments with the Admin API](https://platform.claude.com/docs/en/manage-claude/academy-enrollments).
- On [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed), we’ve launched [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for Claude Opus 5.6. To get faster output at [premium pricing](https://platform.claude.com/docs/en/about-claude/pricing#fast-mode-pricing), set `speed: "fast"`.
- On [Claude Models on Google Cloud (Google managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed), we’ve launched [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for Claude Opus 5.6. To get faster output at premium pricing, set `speed: "fast"` on a Messages API request. [Google Cloud sets the prices](https://platform.claude.com/docs/en/about-claude/pricing#cloud-platform-pricing).
- We’ve launched [thinking titles](https://platform.claude.com/docs/en/build-with-claude/thinking/titles) in beta on Claude 4 and later models. These short status lines show your users what Claude is working on while it thinks. To get them in place of the thinking summary, set `thinking.display` to `"titles"` on a streaming request with the `thinking-display-titles-2026-12-01` beta header.

### December 18, 2026

- We’ve launched images from MCP tools in beta for the MCP connector. With the `mcp-client-2026-11-21` beta header, Claude receives the images that a tool returns, and the response includes them in the `mcp_tool_result` block. See [Get images from MCP tools](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images).
- The TLS certificates for the Claude API, Claude Console, and claude.ai are changing to P-384 keys. Most clients need no changes. If your client or proxy uses TLS 1.2 without P-384, enable TLS 1.3 (recommended) or P-384 now. The Claude API will require TLS 1.3 in the future. If you pin our certificates, check your pins. See [TLS handshake errors](https://platform.claude.com/docs/en/api/errors#tls-handshake-errors).
- Git-synced updates to organization-owned plugins can now wait for their content scan while members keep the version they have. The change reaches organizations gradually. Update any [Plugins API](https://platform.claude.com/docs/en/manage-claude/plugins-api) code that treats the newest version as served. See [Versions and the served version](https://platform.claude.com/docs/en/manage-claude/plugins-api#versions-and-the-served-version).

### December 17, 2026

- Approved companies can now offer [Enterprise Frontier Safeguards](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview) (EFS) to their own eligible customers. Offering EFS is in beta. See [Offer Enterprise Frontier Safeguards to your customers](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/platforms) and the [platforms where it’s available](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/platforms#feature-availability).

### December 16, 2026

- [OpenTelemetry export](https://platform.claude.com/docs/en/manage-claude/opentelemetry) is out of beta, and the telemetry destinations API no longer requires the `telemetry-destinations-2026-08-11` beta header. See [Migrate from the beta](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api#moving-from-the-beta).
- In the Compliance API [Activity Feed](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed), `platform_telemetry_destination_created` and `platform_telemetry_destination_updated` activities now record only the scheme, host, and any port of each destination URL, such as `https://collector.example.com`. Activities recorded before this change keep the whole URL.
- We’ve launched support for [signing in with Claude](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude) in beta. Your users can sign up or sign in with their Claude account from your connector, app, or website.
- You can now create an app for signing in with Claude in the Claude Console without requesting access. Test it with up to 10 test users, and then publish it for review. See [Set up and publish your sign-in app](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude-setup).
- [API tracing](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api) now covers the [advisor tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool)’s calls to its model. Each call has an [`anthropic.model_request`](https://platform.claude.com/docs/en/api/opentelemetry/spans#anthropic-model-request) span with the advisor’s model and token usage.
- [API tracing](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api) now covers compactions in Managed Agents sessions. A compaction’s model and token usage are now on the spans for its model requests, so update any queries that read them from the compaction span. See [`anthropic.compaction`](https://platform.claude.com/docs/en/api/opentelemetry/spans#anthropic-compaction).
- We’ve launched the [Rust SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/rust) in public beta. You can call the Claude API from Rust with typed requests and responses, streaming, structured outputs, retries, pagination, and OpenTelemetry tracing. To install it from [crates.io](https://crates.io/crates/anthropic), run `cargo add anthropic`. You can authenticate with an API key, [Workload Identity Federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation), or an `ant` CLI profile. The SDK also works with Amazon Bedrock, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed and Google managed), and Microsoft Foundry. Until version 1.0, minor releases can include breaking changes.
- The Usage and Cost Analytics API can now break down usage and cost by tag, such as a cost code, across projects and the chats and sessions outside them. This is in beta for eligible Claude Enterprise organizations. See [Include chat and session tags in a report](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api/projects-and-project-tags/chat-and-session-tags).

### December 15, 2026

- The Claude API has started to reject more calls from Claude Managed Agents cloud sandboxes with `limited` network access, such as calls with another organization’s API key or token. The errors reach sandboxes in stages. For the calls and how to move them, see [Claude API restrictions in limited sandboxes](https://platform.claude.com/docs/en/managed-agents/limited-sandbox-api-calls).
- [API tracing](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api) is now available on [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed). With the `roles/claude.admin` role, add an OpenTelemetry destination in the Claude Console or with the Admin API, and the API exports spans for your requests to it. See [OpenTelemetry tracing for the Claude API](https://platform.claude.com/docs/en/manage-claude/opentelemetry).
- [API tracing](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api) now covers requests to the [OpenAI-compatible endpoint](https://platform.claude.com/docs/en/cli-sdks-libraries/libraries/openai-sdk), `POST /v1/chat/completions`, with an [`anthropic.chat.completions.create`](https://platform.claude.com/docs/en/api/opentelemetry/spans#anthropic-chat-completions-create) span. A destination set to [Full content](https://platform.claude.com/docs/en/manage-claude/opentelemetry#choose-a-content-mode) also receives these requests’ prompts and responses.
- [API tracing](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api) now covers the requests and notifications that the API sends to your MCP servers, such as `initialize`, `tools/list`, and `tools/call`. Each one has an [MCP client span](https://platform.claude.com/docs/en/api/opentelemetry/spans#mcp-client-spans) on the Messages API and in Managed Agents sessions. The `traceparent` that your server receives references that span.
- The latest [Terraform provider](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform) release includes breaking changes: some arguments and attributes are now objects. Setting one as a string stops `terraform plan`. Comparing one with a string gives no error and can make Terraform change, destroy, or create resources. See the [provider’s changelog](https://github.com/anthropics/terraform-provider-anthropic/blob/main/CHANGELOG.md) for the full list and the steps.

### December 14, 2026

- The [Plugins API](https://platform.claude.com/docs/en/manage-claude/plugins-api) is out of beta and no longer requires the `ce-plugins-2026-09-01` beta header. A request without the header must include a valid `anthropic-version` header. Its response has `content_scan.reason` values with underscores in place of hyphens, such as `credential_exposure` for `credential-exposure`. SDK and `ant` CLI releases that send the header get hyphens, so check code that compares these values before you upgrade. Claude Enterprise organizations can use the API to inventory their plugins, publish new versions from their own pipelines, and control who can use each plugin.

### December 11, 2026

- The [Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api) can delete projects in the new projects experience and their files. Deleting such a project also deletes its remote sessions, which can affect chats that continue in them. Export what you must keep first. See [Delete a project or file in the new projects experience](https://platform.claude.com/docs/en/manage-claude/compliance-content-data#delete-a-project-or-file-in-the-new-projects-experience).

### December 10, 2026

- You can now use the Admin API to manage the project tags that classify your Claude Enterprise organization’s usage and cost. List your tag keys, add values to a tag key’s list, and set the tags on claude.ai projects from your own systems. The Admin API for project tags is in beta. See [Classify Claude Enterprise usage and cost with project tags](https://platform.claude.com/docs/en/manage-claude/project-tags).
- The API emits [`anthropic.messages.create`](https://platform.claude.com/docs/en/api/opentelemetry/spans#anthropic-messages-create-in-a-message-batch) spans for the requests in a [Message Batch](https://platform.claude.com/docs/en/build-with-claude/batch-processing) when it processes them. A large batch can send many spans. With Full content, these spans include the requests’ prompts and replies. To turn off these spans for a batch, send its create request with a `traceparent` header with the sampled flag off.
- You can now break down usage and cost by claude.ai project and project tag in the Usage and Cost Analytics API. This is in beta for Claude Enterprise organizations with access to project tags. See [Report usage and cost by project and project tag](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api/projects-and-project-tags).

### December 9, 2026

- We’ve added permission policies to custom tools in Claude Managed Agents. Use `auto` to have the server check each call or `always_ask` to approve each one yourself. In your application, run only the calls that are allowed. API responses now show `always_allow` on custom tools with no policy, so [update `ant`](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart#installation) before your next `ant apply`. See [Custom tools](https://platform.claude.com/docs/en/managed-agents/permission-policies#custom-tools).
- You can now read and replace the IP allowlist of your Claude Console or Claude Enterprise (claude.ai) organization with the Admin API. This capability is in beta. See [Manage the IP allowlist with the Admin API](https://platform.claude.com/docs/en/manage-claude/ip-allowlist-api) for the credentials, the beta header, and the limits.
- We’ve launched [async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools) on the Messages API. Your application can now answer a slow tool call right away with a `tool_result` block whose `status` is `"running"`. Claude keeps working, and you send the tool’s result when it’s ready. Declare the new wait tool in `tools`, and Claude calls it when it has nothing else to do or say until a result arrives. See [API support for async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools#availability-feature-support) for the platforms and models that support them. To check a model in code on the Claude API, read its `capabilities.async_tools.supported` value from the [Models API](https://platform.claude.com/docs/en/api/models/list). To get the types, update to the [latest version of the SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview#latest-versions).
- A Compliance Access Key with the `read:compliance_org_data` scope can now read your organization’s connectors and connector requests through the Admin API’s Connectors API. The Connectors API is in beta for Claude Enterprise organizations. The [Activity Feed](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed) records the approvals, denials, and blocks that Enterprise Admin API keys make. See [Read connectors and connector requests](https://platform.claude.com/docs/en/manage-claude/compliance-org-data#read-connectors-and-connector-requests).
- The Compliance API [Activity Feed](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed) now shows the Microsoft Purview sensitivity labels (MIP labels) of files that members upload to a chat or project. The file metadata and chat messages endpoints can return the labels of files in chats too. Labels are in beta for Claude Enterprise organizations. See [Microsoft Purview sensitivity labels (MIP labels)](https://platform.claude.com/docs/en/manage-claude/compliance-content-data#sensitivity-labels).
- We’ve launched async tools in beta for Claude Managed Agents. With async tools, the agent can keep working and respond to your messages while its tool calls run. To turn them on, set `async_tools` to `{"type": "enabled"}` when you create a session. Async tools change how your client answers tool calls, so read [Async tools in Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/async-tools) first.
- API keys from the Claude Console, including Admin API keys, can now only view and test telemetry destinations. To add, change, disable, or delete one, use the Console, sign in to the `ant` CLI as an admin, or use a service account’s `org:admin` token. With a sign-in or a token, leave `ANTHROPIC_API_KEY` unset. See [Admin API and CLI](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api#admin-api-and-cli).
- Security center is out of beta for Claude Enterprise organizations. See [Security posture in the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-security-posture/overview).
- You can now [pause an agent](https://platform.claude.com/docs/en/managed-agents/self-hosted/pause-an-agent) in self-hosted Claude Managed Agents. One request interrupts the agent’s running sessions and refuses new work until you unpause the agent. Some work can continue during a pause.
- We’ve added [workload authorization grants](https://platform.claude.com/docs/en/managed-agents/self-hosted/workload-authorization-grants) in beta to self-hosted Claude Managed Agents, as part of agent identity. Your server can get an OAuth access token for each agent, in place of a token that you supply. Agents can then call MCP servers that an authorization server protects.

### December 8, 2026

- [Centralized Management](https://support.claude.com/en/articles/18232924-get-started-with-centralized-management) is out of beta. Once your parent organization is enrolled and includes a Claude Enterprise organization, you can create Admin API keys at admin.claude.com that work across all its organizations. New Admin API keys from claude.ai and the Claude Console cover one organization. Existing keys keep their access. See [Keys under Centralized Management](https://platform.claude.com/docs/en/manage-claude/admin-api-keys#keys-under-centralized-management).
- Compliance API keys restricted to one organization can read more of the [Activity Feed](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed). They return sign-ins, sign-outs, and changes to the parent organization’s security settings. The change reaches parent organizations gradually. Keys for the parent organization return the same activities as before. A page can hold fewer than `limit` activities, so keep paging until `has_more` is `false`. See [Activities copied to each organization](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed#activities-copied-to-each-organization).
- We’ve launched [workload authorization grants](https://platform.claude.com/docs/en/managed-agents/workload-authorization-grants) in beta for Claude Managed Agents on the Claude API, as part of agent identity. An agent can call an OAuth-protected MCP server as itself, with no secret for you to store. To use them, [request access](https://claude.com/form/workload-authorization-grants).

### December 4, 2026

- [File checks](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks) for Inference hooks are in beta for Claude Enterprise organizations. Your AI security server can allow or deny some files that members upload on claude.ai before they’re stored.

### December 3, 2026

- The [Claude Tag API](https://platform.claude.com/docs/en/manage-claude/claude-tag-api) can now read and replace the GitHub repositories and the plugins in an Access bundle. The endpoints are in beta for Claude Enterprise organizations, with the `experimental-claude-tag-2026-10-21` beta header. See [Manage a Claude Tag Bundle’s repositories](https://platform.claude.com/docs/en/manage-claude/claude-tag-bundle-repositories) and [Manage a Claude Tag Bundle’s plugins](https://platform.claude.com/docs/en/manage-claude/claude-tag-bundle-plugins).
- The Compliance API’s [remote session list](https://platform.claude.com/docs/en/manage-claude/compliance-sessions#retrieve-remote-sessions) can now return only the sessions with activity since a given time: use `order_by=updated_at` with `updated_at.gte` or `updated_at.gt`. See [Poll for sessions with new activity](https://platform.claude.com/docs/en/manage-claude/compliance-sessions#poll-for-sessions-with-new-activity).
- We’ve launched the [Terraform provider](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform) in beta, so you can manage Claude Platform resources as code. It manages organization resources, such as workspaces, service accounts, Workload Identity Federation issuers, and federation rules. It also manages Claude Managed Agents resources, such as agents, environments, vaults, and skills. On [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/authentication#claude-models-on-google-cloud-anthropic-managed) and [Claude Platform on AWS](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/authentication#claude-platform-on-aws), you can manage [many of these resources](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/behavior#resources-on-each-cloud-platform). On [Claude Managed Agents on Amazon Bedrock](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/authentication#claude-managed-agents-on-amazon-bedrock), you can manage agents, memory stores, and memories. Install it from the Terraform Registry with the source address `anthropics/anthropic`.

### December 1, 2026

- We’ve launched [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) in beta on Amazon Bedrock. AWS operates it and bills your usage, and AWS IAM controls access. See [Claude Managed Agents for Amazon Bedrock](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock).

### November 30, 2026

- The [Claude Enterprise Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api) now reports daily usage of the new projects experience, in beta for Claude Enterprise organizations, at `GET /v1/organizations/analytics/projects`. The classic project usage endpoint reports classic projects only. See [How metrics are defined](https://platform.claude.com/docs/en/manage-claude/analytics-api#how-metrics-are-defined).
- We’ve retired the Claude Sonnet 4.5 model (`claude-sonnet-4-5-20250929` and `claude-sonnet-4-5`) on the Claude API. All requests to this model on the Claude API will now return an error. We recommend upgrading to Claude Sonnet 5.5. To check which dates apply on other platforms, see [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations).
- The [Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api) now covers the new projects experience, in beta for Claude Enterprise organizations. The project endpoints return these projects with `is_coordinated` set to `true` and IDs that start with `chan_`, and the remote session endpoints return their sessions. A new `project_ids[]` filter on the remote session list returns the sessions of the projects that you name, and takes only these projects’ IDs. See [The new projects experience](https://platform.claude.com/docs/en/manage-claude/compliance-content-data#the-new-projects-experience).
- We’ve removed [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for Claude Opus 4.8. Requests to `claude-opus-4-8` with `speed: "fast"` now return an error. Claude Opus 4.8 itself remains available. To stay on it, remove `speed` from your requests to that model. To continue using fast mode, migrate to Claude Opus 5.5 and keep `speed: "fast"`. See [Availability of fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode#feature-availability).
- In Claude Managed Agents, update each agent that sets `speed: "fast"` on Claude Opus 4.8 (see [Update semantics](https://platform.claude.com/docs/en/managed-agents/agent-setup#update-semantics)). To stay on that model, send a `model` object that leaves out `speed` and repeats the settings that you want to keep. The update creates a new agent version. To use that version, make the same changes as in [When a model is retired](https://platform.claude.com/docs/en/managed-agents/migration#when-a-model-is-retired).
- If your fast mode requests can fall back to Claude Opus 4.8, check that model’s fallback entry. [Fallback with fast mode](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fast-mode) says what to set for `speed` with server-side fallback and with the SDK middleware.

### November 24, 2026

- We’ve added the data controls API, in beta. It sets the Cloud Storage buckets and Cloud KMS keys that Enterprise Frontier Safeguards uses for your project on Google Cloud’s Agent Platform. Setting a key or bucket needs Anthropic’s approval. See [Set a project’s keys and buckets](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/setup-google-cloud-agent-platform#set-a-projects-keys-and-buckets).

### November 23, 2026

- A fix is live for an undercount of web searches in the [List User Activity](https://platform.claude.com/docs/en/api/beta/organization/analytics/users/list) endpoint of the [Claude Enterprise Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api). The top-level `web_search_count` did not count every search tool that Claude uses in chats, so it left out some searches. It now includes them, so it can be higher. Most of the added searches come from [Chat and Cowork unified](https://platform.claude.com/docs/en/manage-claude/analytics-api#how-metrics-are-defined).
- The web search fix applies to data for November 17, 2026 (UTC), and later, so counts that you already pulled for those days can change. It does not recount earlier days.
- A fix is live for an undercount in the [Get Connector Usage](https://platform.claude.com/docs/en/api/beta/organization/analytics/connectors/list) endpoint of the [Claude Enterprise Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api). In chats that the [session counting change](https://platform.claude.com/docs/en/release-notes/overview#analytics-api-chat-session-counting) reached, `individual_auth_distinct_user_count` and `managed_auth_distinct_user_count` left out users who used a connector. For most organizations, these counts now include most of those users. They can be higher, and can show a number where they used to be `null`.
- The connector fix applies to data for November 19, 2026 (UTC), and later, so counts that you already pulled for those days can change. It does not recount earlier days.
- On November 24, 2026, a fix for an undercount of project activity in the [Claude Enterprise Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api) will go live. The [Get Chat Project Usage](https://platform.claude.com/docs/en/api/beta/organization/analytics/apps/chat/projects/list) endpoint leaves out some messages in project chats. One example is messages sent after a chat moves into a Cowork cloud session. After the fix, it will count most of those messages. `message_count`, `distinct_conversation_count`, and `distinct_user_count` can then be higher, and more projects can appear in the results.
- The [List User Activity](https://platform.claude.com/docs/en/api/beta/organization/analytics/users/list) endpoint will change in the same way when you filter by `project_id`. `message_count` and `distinct_conversation_count` can be higher, `last_activity_date` can be later, and more users can appear. Without the filter, some of these messages count in `chat_cowork_unified_metrics.sessions.message_count`. So the chat `message_count` for a user can be higher with the filter than without it.
- The project fix will apply to data for November 20, 2026 (UTC), and later, so counts that you already pulled for those days can change. It does not recount earlier days.
- We announced the deprecation of the Claude Opus 4.5 model (`claude-opus-4-5-20251101` and `claude-opus-4-5`), with retirement on the Claude API scheduled for January 22, 2027. We recommend migrating to Claude Opus 5.5. To check which dates apply on other platforms, see [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations).
- We’ve launched [Enterprise Frontier Safeguards](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview) (EFS) in beta on Claude Platform, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed). EFS is Zero Data Retention (ZDR) for eligible organizations that use [Claude’s most capable models](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#model-specific-data-retention-requirements). Anthropic doesn’t retain your prompts and responses. Encrypted copies of them, called Sealed Safety Data, go to a bucket in your own cloud account. A workspace on Anthropic-managed storage isn’t on EFS, because Anthropic stores that workspace’s Sealed Safety Data. To get access, see [Setup guide](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/setup-console).
- We’ve added two event types to [organization webhooks](https://platform.claude.com/docs/en/manage-claude/organization-webhooks#customer-owned-storage-events), which are in beta. We send `external_storage.failed` when a bucket that you use as [customer-owned storage](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/customer-owned-storage) fails our daily check, and `external_storage.recovered` when it passes again.

### November 20, 2026

- The [Claude Enterprise Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api) has a new rule for when a chat in [Chat and Cowork unified](https://platform.claude.com/docs/en/manage-claude/analytics-api#how-metrics-are-defined) counts as a session.

  - **New rule:** A session starts the first time on a UTC day that Claude successfully runs a Bash command, creates a file, or edits a file in the chat. It ends when that day ends.
  - **Previous rule:** A chat counted as a session after it moved into a Cowork cloud session (a sandbox where Claude runs code), including on later days. Uploading some types of files could cause that move.
  - **Rollout:** The change reaches chats gradually, and existing chats can change later than new ones. Until then, a chat follows the previous rule. Activity from before then is not recounted. The API does not show which rule a chat follows.

- In [List User Activity](https://platform.claude.com/docs/en/api/beta/organization/analytics/users/list), these counts can change. `chat` and `sessions` are the objects in `chat_cowork_unified_metrics`.

  - **Sessions:** `sessions.distinct_session_count` can be higher, or lower for some users.
  - **Messages:** They count in `chat` before the session starts and in `sessions` after. `message_count` can be higher or lower in each.
  - **Chats:** `chat.distinct_conversation_count` can be higher. A chat counts there on each day that it gets a message, even one that counts in `sessions`.
  - **Tool actions and file edits:** They count in `sessions` during the session. `action_count` and `file_edit_count` can be higher or lower.
  - **Connectors:** In most chats, `connectors_used_count` and `distinct_connectors_used_count` split the same way as messages. Added up across both objects, each can be higher or lower.
  - **Skills and plugins:** Their use counts in `sessions`, even on a day with no session.
  - **Artifacts:** Counts can move between `chat` and `sessions`.

- For chats that the change reached, the API does not get the names of some skills and plugins that Anthropic did not make, such as your own.

  - **List User Activity:** `distinct_skills_used_count` can leave out these skills. Added up across both objects, it can be lower.
  - **[Get Skill Usage](https://platform.claude.com/docs/en/api/beta/organization/analytics/skills/list):** Spend for these skills can leave out these chats. `estimated_overage_spend` can be lower, and `attributed_list_price` can be lower or `null`.
  - **[Get Plugin Usage](https://platform.claude.com/docs/en/api/beta/organization/analytics/plugins/list):** These plugins can appear under the `plugin_name` value `third-party`.

- In [Get Connector Usage](https://platform.claude.com/docs/en/api/beta/organization/analytics/connectors/list), `individual_auth_distinct_user_count` and `managed_auth_distinct_user_count` can leave out some users of chats that the change reached, so they can be lower.

- Other counts from the connector, skill, and plugin usage endpoints can be higher or lower.

### November 17, 2026

- We’ve launched [Linked billing](https://platform.claude.com/docs/en/manage-claude/oauth-apps/linked-billing) in beta with the `user-profiles-billing-2026-10-01` beta header. Your customers can now pay for the Claude usage in your app through their own Claude organization. Once a customer links their organization, set `billing_policy` on each `/v1/messages` or `/v1/chat/completions` request to choose who pays. In the Claude Console, customers can set a spend cap for your app or unlink your app. Linked billing works for customers whose organization pays Anthropic directly for API usage.

### November 16, 2026

- Text generated by Claude Opus 4.6, Claude Opus 4.5, Claude Sonnet 4.5, and Claude Haiku 4.5 carries Anthropic’s text watermark on supported platforms. [How Claude marks AI-generated content](https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content) lists those platforms. If a request to one of these models sets `temperature`, `top_p`, or `top_k` to a non-default value, the text might not carry the watermark. See [Text watermark](https://platform.claude.com/docs/en/build-with-claude/text-watermark).
- We’ve added two event types to [organization webhooks](https://platform.claude.com/docs/en/manage-claude/organization-webhooks#encryption-key-events), which are in beta. We send `external_key.failed` when your key management service keeps refusing a customer-managed encryption key, and `external_key.recovered` when the key works again.

### November 13, 2026

- The Compliance API [Activity Feed](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed) no longer records activities that belong to a member’s account for every member. It records them only when the member’s email address is on a domain that your parent organization has verified. These activities include sign-outs, account deletions, and sign-ins by email link or social login. Activities recorded before this change stay in the feed, and SSO sign-ins are recorded as before. To record these activities for members on other domains, verify those domains. See [Activities that belong to an account](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed#activities-that-belong-to-an-account) for the full list and for how verifying a domain can affect SSO.

### November 12, 2026

- We’ve launched [self-hosted Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/self-hosted). You run the whole Managed Agents service, not only [self-hosted sandboxes](https://platform.claude.com/docs/en/managed-agents/self-hosted-sandboxes), on your own infrastructure, and you store agents, sessions, and session history there. The server sends model requests to the provider that you choose, which is Anthropic by default. To request access, contact your Anthropic account team.

### November 9, 2026

- We’ve launched **Claude Fable 5.2** (`claude-fable-5-2`) and **Claude Mythos 5.2** (`claude-mythos-5-2`), built for demanding reasoning and long-horizon agentic work. Claude Mythos 5.2 is available only to organizations verified through Anthropic’s verification programs, such as the [Cyber Verification Program](https://support.claude.com/en/articles/14604842). Both cost $8 USD per MTok of input and $40 USD per MTok of output. Claude Fable 5.2 is available on the Claude API, [Amazon Bedrock (`bedrock-runtime`)](https://platform.claude.com/docs/en/build-with-claude/claude-on-amazon-bedrock-legacy), [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws), [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed), [Claude Models on Google Cloud (Google managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed), and [Claude in Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry). See [What’s new in Claude Fable 5.2](https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2), the [Claude Fable 5.2 and Claude Mythos 5.2 migration guide](https://platform.claude.com/docs/en/models/fable-5-2/migration-guide), and [Prompting Claude Fable 5.2](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2).
- Four changes from Claude Fable 5.1 can break code on these models. With `prefix_mismatch_behavior` unset, a request that fails the [prefix check](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks#outcomes) gets a 400 error on every account. Before you switch, [check whether your code changes `system`, `tools`, or earlier messages](https://platform.claude.com/docs/en/models/fable-5-2/migration-guide#fable-5-2-preserved-thinking). No other model reads their thinking blocks, so the API [drops those blocks on a switch](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking#switching-models), with no error. The earlier `computer_20251124` tool returns a 400 error everywhere except Amazon Bedrock, so [move to the computer use toolset](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool#migrate-from-computer-20251124). As [advisor tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool#model-compatibility) executors, they accept only Claude Fable 5.2 or Claude Mythos 5.2 as the advisor, and any other advisor returns a 400 error.
- Thinking blocks from both models [work only in the account that produced them](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking#account-bound-thinking) or in an account linked to it. Both models require [30-day data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#model-specific-data-retention-requirements) and aren’t available under zero data retention unless expressly authorized by Anthropic.
- [Dreams](https://platform.claude.com/docs/en/managed-agents/dreams) (research preview) now supports Claude Fable 5.2. See [Supported models](https://platform.claude.com/docs/en/managed-agents/dreams#feature-availability).
- We’ve launched [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for Claude Fable 5.2 in Messages API requests on the Claude API. Fast mode delivers up to 2.5x higher output tokens per second, at $16 USD per MTok of input and $80 USD per MTok of output. Set `speed: "fast"` on your request, with no beta header.

### November 5, 2026

- The [Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api) now includes Security posture data, in beta for Claude Enterprise organizations. The [Activity Feed](https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed) records changes to attestations on the **Security posture** page in claude.ai **Organization settings**. The `GET /v1/compliance/organizations/{organization_id}/security_posture` endpoint returns an organization’s current Security posture results. See [Security posture in the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-security-posture/overview).
- You can now set up an IP allowlist for your organization in the Claude Console, in beta. Requests to covered services from addresses not on your list are refused, which limits where a leaked API key can be used. Add IPv4 and IPv6 addresses or CIDR ranges, up to 1,000 per organization. See [IP allowlisting](https://platform.claude.com/docs/en/manage-claude/ip-allowlist) for what’s covered and how to set it up.
- You can now sign a member of your Claude Enterprise (claude.ai) organization out of Claude everywhere with the Admin API. This capability is in beta. See the [Admin API reference](https://platform.claude.com/docs/en/api/beta/organization). The member stays in the organization and can sign in again. See [Sign a member out everywhere](https://platform.claude.com/docs/en/manage-claude/user-management#sign-a-member-out-everywhere) for the beta header and what the request doesn’t end.

### November 4, 2026

- We’ve added [error codes](https://platform.claude.com/docs/en/api/errors#error-codes) to the SDK so you can handle one cause of an error without parsing the response body. Each API error now carries the API’s error code, message, and details, and each error code has its own exception class (in Go, a constant). To use error codes, update to the [latest version of the SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview#latest-versions). See [Handle errors](https://platform.claude.com/docs/en/api/handle-errors).

### November 3, 2026

- Text generated by Claude Mythos 5, Claude Opus 4.7, and Claude Sonnet 4.6 carries Anthropic’s text watermark on the platforms listed in [How Claude marks AI-generated content](https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content). On Claude Sonnet 4.6, text generated for a request that sets `temperature`, `top_p`, or `top_k` to a non-default value might not carry it. See [Text watermark](https://platform.claude.com/docs/en/build-with-claude/text-watermark).

### November 2, 2026

- Long conversations and agent loops on the Messages API can now send smaller requests and get a lower time to first token with [message threads](https://platform.claude.com/docs/en/build-with-claude/message-threads), in beta with the `message-threads-2026-08-12` beta header. The API keeps the conversation on the server, so each later request sends only the new messages. A thread expires 5 minutes after its last request and is deleted no more than 1 hour after its last use. Message threads are available on the Claude API, [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws), Claude Models on Google Cloud (Anthropic managed), and [Claude in Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry).

### October 30, 2026

- We’ve deprecated [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for Claude Opus 4.8, with removal on November 30, 2026. After removal, requests to `claude-opus-4-8` with `speed: "fast"` will return an error. To continue using fast mode, migrate to [Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide#migrating-from-claude-opus-4-8). Read more in [Fast mode model availability](https://platform.claude.com/docs/en/build-with-claude/fast-mode#supported-models).

### October 29, 2026

- We’ve launched the [Usage and Cost Analytics API](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api) in beta with the `analytics-usage-cost-2026-08-24` beta header. Its `/v1/organizations/analytics/usage` and `/v1/organizations/analytics/cost` endpoints report token usage and cost for Claude Console and Claude Enterprise organizations. You can filter and group results by dimensions such as model, workspace, API key, and the user or service account behind each request.
- The [Usage and Cost API](https://platform.claude.com/docs/en/manage-claude/usage-cost-api) is now a legacy API, and so are the `usage_report`, `cost_report`, `user_usage_report`, and `user_cost_report` endpoints of the [Claude Enterprise Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api). All of them remain supported. To move an existing integration, see [Migrate from the Usage and Cost API](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api#migrate-from-usage-cost-api) or [Migrate from the Claude Enterprise usage and cost reports](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api#migrate-from-enterprise-analytics-reports).

### October 28, 2026

- We’ve raised the [maximum request size](https://platform.claude.com/docs/en/api/overview#request-size-limits) for the Messages API and the Token Counting API from 32 MB to 128 MB on the first-party Claude API.

### October 23, 2026

- The [Claude Tag API](https://platform.claude.com/docs/en/manage-claude/claude-tag-api) is available in beta for Claude Enterprise organizations with the `experimental-claude-tag-2026-10-21` beta header. Its `/v1/organizations/claude_tag/` endpoints read and change [Claude Tag](https://claude.com/docs/claude-tag/overview) settings on Slack channels and Slack workspaces, show which settings apply in a channel and where each comes from, and attach Access bundles. Call it with an Admin API key that your primary owner creates in claude.ai with the `read:claude_tag` or `write:claude_tag` scope. It is not available to Claude Platform (Claude Console) organizations.

### October 22, 2026

- **Claude Models on Google Cloud (Anthropic managed)** launched: the Claude API, operated by Anthropic and reached through your Google Cloud project. Google Cloud IAM controls access and Google Cloud Marketplace handles billing.
- **Fast mode** is available for **Claude Opus 5.5** on Claude Models on Google Cloud (Anthropic managed).

### October 21, 2026

- **API version `2026-10-21` released.** See the migration guide to upgrade. New SDK and CLI versions send `2026-10-21` by default: Python SDK 2.0.0, TypeScript SDK 1.0.0, C# SDK 13.0.0, Go SDK 2.0.0, Java SDK 3.0.0, PHP SDK 1.0.0, Ruby SDK 2.0.0, and `ant` CLI 2.0.0.
- **Breaking SDK changes and license change.** The new SDK and CLI versions carry breaking changes that don't depend on the API version, and are now licensed under **Apache 2.0** instead of MIT (code released before the change remains under MIT; see `LICENSE-MIT`).
- **User profile enforcement fields added.** `enforcement_status` and `enforcement_actions` show whether Anthropic has restricted or banned an end customer. You can filter with `enforcement_status[]` when listing profiles.

### October 20, 2026

- **Claude Tag API in beta for Enterprise organizations** with the `experimental-claude-tag-2026-10-21` header. The `/v1/organizations/claude_tag/` endpoints read and change Claude Tag settings on Slack channels and workspaces, show which settings apply in a channel and where each comes from, and attach Access bundles. Use an Admin API key with the `read:claude_tag` or `write:claude_tag` scope. Not available to Claude Console organizations.
- **User profiles launched** (`/v1/user_profiles`): tell Anthropic which end customer each request is for, so a safety enforcement action can apply to one end customer instead of the whole organization.
- **Inference hooks out of beta** for Enterprise organizations.
- **Organization webhooks added to the Admin API** (beta, `webhooks-2026-10-07` header) at `/v1/organizations/webhooks`. Two event types cover when a user profile is restricted or banned, and when that restriction or ban ends. Request access through your account team.
- **Web fetch can be turned off per organization** on the Capabilities page. With it off, Messages API requests that include the web fetch tool return a 400 error, and Managed Agents `web_fetch` calls return an error result to the agent. With it on, admins can set allowed or blocked domains.
- **Managed Agents `web_fetch` and `web_search` follow organization domain restrictions.** A URL (including one reached by redirect) must pass both the organization's list and the tool's `allowed_domains`/`blocked_domains`; web search returns only results that pass both.

### October 15, 2026

- **Compliance API:** now returns users' saved instructions (beta, Enterprise organizations).
- **Fast mode** for Claude Opus 5.5 left research preview: it no longer needs the beta header, and is now available on Microsoft Foundry.

### October 14, 2026

- **OpenTelemetry export (beta):** trace Messages API requests and Managed Agents sessions via OpenTelemetry. The Python and TypeScript SDKs also add native OpenTelemetry tracing (SDK option `open_telemetry` / `openTelemetry`, or `ANTHROPIC_OPEN_TELEMETRY`).
- **Managed Agents scheduled deployments** are available on Claude Platform on AWS.

### October 9, 2026

- **Managed Agents dynamic workflows (beta):** agents can write and run multi-agent workflows for large jobs such as reviewing hundreds of documents. Enable with the `managed-agents-2026-04-01` beta header and the agent setting `"multiagent": {"type": "multiagent_20261001", "workflows": {"type": "enabled"}}`. Follow runs via `workflow_run.*` events on the session event stream.

### October 8, 2026

- **Compliance API:** Chat endpoints now return chats from the unified Claude experience (beta, Enterprise organizations). Claude Docs documents can be downloaded as Word files (beta).

### October 7, 2026

- **Launched Claude Haiku 5.5** (`claude-haiku-5-5`), for high-volume, latency-sensitive tasks (classification, extraction, routing): 1M token context window, 128k max output, adaptive thinking, and the [effort parameter](https://platform.claude.com/docs/en/build-with-claude/effort) (default `medium`), starting at **$0.10 / $0.50 per MTok**. Breaking changes from Haiku 4.5: `budget_tokens`, `temperature`, `top_p`, `top_k`, and assistant prefill return 400 errors; `computer_20250124` is rejected (use `computer_toolset_20260801` on the Claude API and Google Cloud, or `computer_20251124` on Bedrock); adaptive thinking is on by default and thinking text is omitted unless `thinking.display` is `"summarized"`.
- **Claude Sonnet 5.5 cache reads** cut to $0.10 / MTok (0.05x base input).
- **SDK browser and computer use classes** added for the Python and TypeScript SDKs (beta).
- **Claude Max and Team plans** now include monthly API credits for running apps and agents on the Claude Platform.
- **Managed Agents networking:** with `limited` networking, `allowed_hosts` now also governs `web_search` and `web_fetch`. `web_fetch` fetches only URLs already present in session context (user messages or prior search results); others return `url_not_in_prior_context`.

### October 6, 2026

- **Models API:** `capabilities.server_tools` reports whether each model accepts the web search and code execution tools.

### October 5, 2026

- **Models API:** `capabilities.thinking.types.disabled` reports whether a model accepts `thinking: {type: "disabled"}`.

### October 1, 2026

- **Models API:** new `line` field groups models (for example, Opus 4.5 and 4.6 both report `opus`). Read `line` instead of inferring it from the model's `id`.
- **Dreams (research preview)** now supports Opus 5.5, Fable 5.1, and Sonnet 5.5.

### September 30, 2026

- **Admin API out of beta** in SDK versions Python 1.10.0, TypeScript 0.130.0, and others. Use `client.organization` and `ant organization`; the `client.beta.organization` path remains available.
- **Claude Sonnet 4.5 deprecated** (`claude-sonnet-4-5-20250929`), retiring November 30, 2026. Migrate to `claude-sonnet-5-5`.

### September 28, 2026

- **Launched Claude Sonnet 5.5** (`claude-sonnet-5-5`), the best combination of speed and intelligence at **$2 / $10 per MTok**: 1M context, 128k max output, adaptive thinking (default effort `high`). To turn off up-front thinking, use `thinking: {"type": "between_tools"}` at `high` effort or below instead of `"disabled"`. `tool_choice` types `any` and `tool` return 400 errors; `computer_20251124` is not accepted on the Claude API or Google Cloud; the advisor tool rejects Opus 4.8, Opus 4.7, and Sonnet 5 as advisors. Thinking blocks are bound to the producing account or linked accounts — other accounts' blocks are silently dropped.

### September 24, 2026

- **Refusal billing:** Refusals that arrive before any output are now billed at the model's normal rates when `stop_details.category` is `"bio"`, `"frontier_llm"`, or `"reasoning_extraction"` (mid-stream refusals were already billed). Pre-output refusals in other categories remain unbilled. See [How refusals are billed](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback#how-refusals-are-billed).
- **Compliance API:** Local session endpoints are out of beta for Claude for Microsoft 365 sessions (Excel, PowerPoint, Word, Outlook — `product_surface` beginning `office_agents`). The Activity Feed no longer returns file names, project document names, or artifact titles (`filename`/`title` fields now always empty or omitted); look names up by ID with a Compliance Access Key holding the `read:compliance_user_data` scope.

### September 23, 2026

- **Cache diagnostics out of beta** on the Claude API — no longer requires the `cache-diagnosis-2026-04-07` beta header. Include the `diagnostics` object on a Messages request to opt in; `POST /v1/messages` responses now always include a `diagnostics` field (`null` when the request did not opt in).

### September 22, 2026

- **Launched Claude Opus 5.5** (`claude-opus-5-5`), a model for long-running agentic coding and knowledge work: 1M token context window by default, 128k max output tokens, always-on adaptive thinking, priced at **$4 / $20 per MTok** (Claude Opus 5 is $5 / $25). Available on the Claude API, Amazon Bedrock, Claude Platform on AWS, Google Cloud, and Microsoft Foundry.
- **Opus 5.5 thinking/tool constraints:** thinking cannot be disabled — `thinking: {"type": "disabled"}` and the manual `enabled` form both return 400; omit `thinking` and steer depth with the [effort parameter](https://platform.claude.com/docs/en/build-with-claude/effort) (default `medium`). `tool_choice` types `any` and `tool` also return 400; use `auto` with [strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use).
- **Computer use on Opus 5.5** requires the `computer_toolset_20260801` toolset on the Claude API and Google Cloud (the earlier `computer_20251124` tool returns 400); on Amazon Bedrock `computer_20251124` continues working.
- **Fast mode** (research preview) is available for Claude Opus 5.5 on the Claude API.
- **Inline tool definitions (beta)** — with the `inline-tools-2026-09-15` beta header, tools can be defined inside a mid-conversation `role: "system"` message. A `tool_addition` block can carry a tool's full definition (`tool: {"type": "tool_definition", "definition": {...}}`), letting you add a tool, change its schema, or move a server tool to a newer version without editing `tools` or invalidating the prompt cache.
- **MCP tool-list pinning** — with the MCP connector's `mcp-client-2026-09-15` beta header, the definition can be an MCP toolset; a response records each server's fetched tool list in an `mcp_tool_listing` block, which pins that list when sent back.

### September 18, 2026

- Compliance API local session endpoints now also return transcripts of **Claude in Chrome** sessions (`product_surface` value `claude_in_chrome`), in beta for Claude Enterprise organizations.
- For cache diagnostics, a response to a request that sends the `cache-diagnosis-2026-04-07` beta header now always includes the `diagnostics` field (`null` when the request did not include the `diagnostics` object).

### September 14, 2026

- The Messages API can now **compact a conversation on demand** with the `compact-2026-09-04` beta header. Send a `compaction` parameter and the server summarizes earlier turns into signed compaction blocks, reducing context and token cost on long agentic runs. The Python (`compact_before_next_turn()`) and TypeScript (`compactBeforeNextTurn()`) tool runners expose the same capability.

### September 10, 2026

- Claude Managed Agents permission policies now include `auto`: the server evaluates each agent or MCP tool call and runs it, denies it, or pauses for your approval. `agent.tool_use` and `agent.mcp_tool_use` events report how each call was evaluated in an `evaluation` field alongside `evaluated_permission`.
- The `ant` CLI adds `ant beta:sessions connect`, which attaches your terminal to a Claude Managed Agents session so you can follow it live, send messages, and allow or deny tool calls awaiting approval. Pass `--web` to serve the Claude Console's session viewer locally and open the session there instead.

### September 3, 2026

- Version 1.30.0 of the `ant` CLI adds `ant apply`, which creates and updates agents, environments, skills, memory stores, and deployments from files in your repository. It writes a `claude-lock.json` lockfile so later runs (on your machine or in CI) update the same resources instead of creating new ones.
- Per-message effort changes (beta) are now also available on Google Cloud for Claude Fable 5.1, Claude Mythos 5.1, and Claude Opus 5, with the same `mid-conversation-output-config-2026-07-01` beta header.

### September 1, 2026

- Launched **Claude Fable 5.1** (`claude-fable-5-1`), the successor to Claude Fable 5 for long-running agentic coding, knowledge work, and research, alongside **Claude Mythos 5.1** (`claude-mythos-5-1`) for Project Glasswing participants. Both support a 1M token context window by default, 128k max output tokens, and always-on adaptive thinking, at $10 / $50 per MTok (same as Fable 5), with cache reads cut to $0.25 per MTok. Available on the Claude API, Amazon Bedrock, Claude Platform on AWS, Google Cloud, and Microsoft Foundry.
- Prompt cache reads on Fable 5.1 and Mythos 5.1 cost $0.25 per MTok (0.025x the base input price, vs 0.1x on other models). Cache writes are unchanged.
- On Fable 5.1 and Mythos 5.1, `tool_choice` types `any` and `tool` are not supported and return a 400 error; `auto` and `none` are unchanged. Use strict tool use or structured outputs to guarantee schema-conformant tool inputs.
- Thinking blocks from Fable 5.1 / Mythos 5.1 are preserved only for the producing model or a newer one. On Fable 5.1 the API also checks that nothing before a block changed: for new accounts created on or after August 31, 2026, replaying a block after the system prompt, tools, or an earlier message changed returns a 400. The `thinking-binding-controls-2026-08-01` beta header adds an `input_transformations` response field and `thinking.block_binding.prefix_mismatch_behavior`.
- Per-message effort changes are in beta on Fable 5.1, Mythos 5.1, and Opus 5: add a `role: "system"` message with `output_config.effort` to change effort for later turns while preserving the prompt cache. Requires the `mid-conversation-output-config-2026-07-01` header.
- Turn-scoped system messages are in beta (`mid-conversation-system-clear-at-2026-08-21` header): set `clear_at: "next_user_message"` on a mid-conversation `role: "system"` message and it renders for the current turn only, then stays in history at no token cost.
- `thinking.display` accepts a third value, `"updates"`, in beta (`thinking-display-updates-2026-08-18` header): reasoning returns an empty `thinking` field while short progress updates written between tool calls come back as text.
- Text generated by Fable 5.1 and Mythos 5.1 carries Anthropic's text watermark, and image, video, and audio files produced through the code execution tool carry C2PA Content Credentials when retrieved via the Files API.
- Like Fable 5, both models require 30-day data retention and are not available under zero data retention unless expressly authorized by Anthropic.
- The Admin API Claude Enterprise endpoints, the Claude Enterprise Analytics API, and the Compliance API guides now show the `anthropic-version` header; send it on every request to these endpoints.

### August 27, 2026

- In Python SDK 1.2.0, TypeScript 0.122.0, Go 1.68.0, Java 2.59.0, Ruby 1.67.0, and C# 12.44.0, `client.beta.files` and `client.beta.skills` no longer send the `files-api-2025-04-14` and `skills-2025-10-02` beta headers and return the same shapes as `client.files` and `client.skills`. `client.beta.skills.delete()` now deletes a Skill together with all its versions, and the beta Messages type `BetaSkill` is renamed `BetaContainerSkill`. Requests that still send the beta headers keep receiving the beta shapes.
- Can now create **personal keys** and **service account keys** in the Claude Console. They act as you or as a service account, with the same permissions, and stop working when the linked account is removed from an organization. They can be scoped to a specific workspace or work on admin endpoints across any workspace the account can access. Workspace API keys remain supported as a legacy option.

### August 26, 2026

- The **Compliance API** session endpoints are out of beta for Cowork and Claude Code sessions.
- Compliance API local session endpoints now also return transcripts of Claude Science sessions (`product_surface` value `claude_science`) and Claude for Microsoft 365 sessions in Excel, PowerPoint, Word, and Outlook (`product_surface` values beginning with `office_agents`), in beta for Claude Enterprise organizations.
- The **Admin API** is now available in the `ant` CLI and the Python, TypeScript, C#, Go, Java, PHP, and Ruby SDKs under `client.beta.organization` (organization info, members, invites, workspaces and workspace members, API keys, rate limits, service accounts, workload identity federation issuers and rules, and CMEK). Usage and cost reports and the Claude Enterprise user-management and analytics endpoints remain curl-only.

### August 20, 2026

- Released **v1.0 of the Python SDK**. The HTTP layer moves from `httpx` to `httpx2`, a maintained, API-compatible fork. v1.0 requires Python 3.10+ and removes long-deprecated surface, including the legacy Text Completions API, the `temperature`/`top_p`/`top_k` parameters on Messages methods, and the tool runner's client-side `compaction_control`. `AnthropicBedrock` now raises an error when no AWS region is configured instead of defaulting to `us-east-1`.
- The computer use (`computer_toolset_20260801`) and browser use (`browser_toolset_20260801`) toolsets are now available on Google Cloud for Claude Fable 5, Mythos 5, Opus 5, Sonnet 5, and Opus 4.8.

### August 19, 2026

- The **computer use tool** is out of beta on the Claude API as the `computer_toolset_20260801` toolset: no beta header, batch actions, `zoom` enabled by default, and per-member configuration through `configs`.
- Launched the **browser use tool** (`browser_toolset_20260801`), a client toolset for driving a browser your application hosts, working inside a browser viewport and reading the page's accessibility tree, elements, forms, and tabs, with element references, form input, tab management, download reporting, and opt-in file upload. Both toolsets support Fable 5, Mythos 5, Opus 5, Sonnet 5, and Opus 4.8.
- The **Files API** is out of beta on the Claude API. `/v1/files` endpoints and Messages requests that reference uploaded files no longer require the `files-api-2025-04-14` beta header; the current format adds file expiration (`expires_in_seconds`/`expires_at`) and `page`/`next_page` pagination with an `ids[]` filter.
- **Agent Skills** and the Skills API (`/v1/skills`) are out of beta on the Claude API; requests no longer require the `skills-2025-10-02` beta header.
- Admin API user-management endpoints for **Claude Enterprise** (members, invites, groups, custom roles) are out of beta; the `ce-user-management-2026-07-13` header is no longer required.
- Can now restrict which sites a Managed Agents agent's `web_search` and `web_fetch` tools can reach via `allowed_domains`/`blocked_domains` on the tool's `agent_toolset_20260401` `configs` entry; `web_fetch` also accepts `max_content_tokens` and `web_search` accepts `user_location`.
- Managed Agents sessions running in a self-hosted sandbox can now attach memory stores.
- The Claude Console session viewer has been redesigned with a timeline minimap, a transcript grouped by model request, and an Inspector panel.

### August 18, 2026

- Workbench is now **playground** (`platform.claude.com/playground`) in the Claude Console. Playground supports every Messages API parameter, includes templates demonstrating features such as code execution and web search, and shows the full SDK request and API response for each run.

### August 11, 2026

- The **Compliance API** now returns transcripts of Cowork and Claude Code sessions that run on your users' machines, in beta for Claude Enterprise organizations. `GET /v1/compliance/apps/sessions/local` lists sessions across your organization, `GET /v1/compliance/apps/sessions/local/{session_id}` retrieves one session's metadata, and `GET /v1/compliance/apps/sessions/local/{session_id}/messages` returns its transcript, all with your existing Compliance Access Key and the `read:compliance_user_data` scope.
- Added the `anthropic-workspace-id` response header to the Claude API. It carries the `wrkspc_`-prefixed ID of the workspace that the request's API key or access token resolved to, including your organization's Default Workspace.

### August 10, 2026

- The introductory pricing for **Claude Sonnet 5** ($2 / $10 per MTok) is now the standard price: the previously scheduled increase to $3 / $15 per MTok on September 1, 2026 will not occur.

### August 7, 2026

- Can now set a budget on a Claude Managed Agents session: a hard cap on the session's spend, priced at public list rates. A session that reaches its budget pauses with the `budget_reached` stop reason instead of starting new model requests; changing or removing the budget resumes it. Deployments accept the same budget and apply it to each session they start.
- Can now give a Claude Managed Agents session an advisor: a model at least as capable as the agent's own that the session's primary thread can consult mid-turn for strategic guidance. Configure it as a `{"type": "advisor"}` entry in the agent's multiagent roster, naming the `model` to consult.
- Can now control where model inference runs for a Claude Managed Agents agent. Set `inference_geo` inside the `model` object when you create the agent, or override it for a single session.
- Claude Managed Agents sessions can now load skills from a GitHub repository. When a session mounts a repository, any skills in its root `.claude/skills` directory are discovered automatically at session start.

### August 5, 2026

- **Inference hooks** are now in beta for Claude Enterprise organizations. Point Claude at your organization's AI security server, and each governed prompt across claude.ai, Cowork, and Claude Code is held for the server's allow or deny verdict before inference proceeds. Requests are signed, failure handling is configurable, and every denial is recorded in the compliance Activity Feed.
- Retired the Claude Opus 4.1 model (`claude-opus-4-1-20250805`). All requests to this model on the Claude API now return an error. Recommend upgrading to Claude Opus 5. Researchers can request ongoing access through the External Researcher Access Program.

### August 3, 2026

- The **Compliance API** now returns transcripts of Cowork sessions started on claude.ai web or mobile, in beta for Claude Enterprise organizations. `GET /v1/compliance/apps/sessions/remote` lists sessions and `GET /v1/compliance/apps/sessions/remote/{session_id}/messages` returns one session's transcript, using your existing Compliance Access Key with the `read:compliance_user_data` scope.

### August 1, 2026

- Dreams (research preview) now supports Claude Opus 5.

### July 24, 2026

- Launched **Claude Opus 5** (`claude-opus-5`), a step-change improvement over Claude Opus 4.8. Supports a 1M token context window (both default and maximum), 128k max output tokens, and thinking on by default, at $5 / $25 per MTok (same pricing as Opus 4.8). Available on the Claude API, Amazon Bedrock, Google Cloud, and Microsoft Foundry. See "What's new in Claude Opus 5" and the models overview.
- On Claude Opus 5, disabling thinking is allowed only at effort `high` or below: `thinking: {"type": "disabled"}` with effort `xhigh` or `max` returns a 400 error, a breaking change from Opus 4.8.
- Effort is the primary control for steering Opus 5: the model supports the full ladder (`low`, `medium`, `high`, `xhigh`, `max`), with `max` for capability-critical work.
- Mid-conversation tool changes now in beta on Claude Fable 5, Mythos 5, Opus 4.8, and Opus 5: add/remove tools between turns while preserving the prompt cache. Include `mid-conversation-tool-changes-2026-07-01` beta header.
- The `fallbacks` parameter now supports a `"default"` mode applying Anthropic's recommended fallback models by refusal category (beta; requires `server-side-fallback-2026-07-01` header).
- Removed fast mode for Claude Opus 4.7. Requests to `claude-opus-4-7` with `speed: "fast"` now return an error (unlike Opus 4.6, they do not fall back to standard speed). Migrate to Opus 5 or Opus 4.8.

### July 22, 2026

- Can now set an `effort` level on a Claude Managed Agents agent's model configuration (`effort` inside the `model` object at agent creation).
- Managed Agents webhooks now cover environment and memory store lifecycle: four `environment.*` and three `memory_store.*` event types.
- Managed Agents session creation can now seed initial events: pass `initial_events` on `POST /v1/sessions` (up to 50 `user.message`/`user.define_outcome` events), starting the agent loop in the same call.
- The `version` field is now optional when updating a Managed Agents agent (supply for optimistic concurrency, or omit to apply unconditionally).
- Managed Agents session thread event streams now support event deltas.

### July 17, 2026

- The legacy **Workbench** (`platform.claude.com/workbench`) in the Claude Console is being sunset, with access ending August 17, 2026. Saved prompts, variables, and evals are not supported in the updated Workbench (`platform.claude.com/playground`); export data to keep.
- The experimental prompt tools APIs (`/v1/experimental/generate_prompt`, `improve_prompt`, `templatize_prompt`) are being retired along with the Workbench on August 17, 2026.

### July 15, 2026

- Mid-conversation system messages are available on Claude Fable 5, Mythos 5, and Opus 4.8, on the Claude API, Amazon Bedrock, and Google Cloud. No beta header required. Corrects earlier availability notes.

### July 14, 2026

- Can now manage people in your **Claude Enterprise** (claude.ai) organization with the Admin API (beta): list/look up members, change roles, remove members, send/withdraw invites, manage groups, read custom roles. Group and custom-role requests require `anthropic-beta: ce-user-management-2026-07-13`.

### July 10, 2026

- Dreams (research preview) now supports Claude Fable 5 and Claude Sonnet 5.
- Expanded Access Transparency documentation of `cmek_preserve` events with a filter example, an example event payload, and two preservation reason codes (`policy_violation_investigation`, `csae_report`). Documentation now clarifies that a preservation event is written whether initiated by a human reviewer or an automated safety pipeline.

### July 8, 2026

- API keys and Admin API keys now support expiration when created in the Claude Console. Choose a preset, a custom duration, or **Never**. For keys with a lifetime of at least 7 days, Anthropic emails the creator before expiration. Existing keys are unaffected. The Admin API reports each key's expiration in the `expires_at` field.

### July 2, 2026

- Added the `agent-memory-2026-07-22` beta header, which changes how listing memories behaves: stable server-defined ordering, `depth` restricted to `0`, `1`, or omitted, and `path_prefix` must end with `/`. On July 22, 2026, the `managed-agents-2026-04-01` header adopts the same list behavior.
- Python (0.116.0), TypeScript (0.110.0), Go (1.56.0), Java (2.48.0), Ruby (1.55.0), PHP (0.36.0), C# (12.35.0), and CLI (1.16.0) SDKs now send `agent-memory-2026-07-22` on all memory store calls.

### July 1, 2026

- Restored access to Claude Fable 5 and Claude Mythos 5.

### June 30, 2026

- Launched **Claude Sonnet 5** (`claude-sonnet-5`) at introductory pricing of $2 / $10 per MTok through August 31, 2026 (standard $3 / $15 thereafter). Supports 1M token context window, 128k max output tokens. Breaking changes: adaptive thinking on by default; manual extended thinking removed (returns 400); non-default sampling parameters return 400. New tokenizer produces ~30% more tokens for the same text.
- Claude Managed Agents session event streams now support event deltas. Opt in with `event_deltas[]` query parameter.
- Listing sessions now supports backward pagination with `prev_page` cursor.
- Session creation can now override agent configuration (model, system prompt, tools, MCP servers, skills) for a single session.
- Managed Agents vaults support `injection_location` setting on environment variable credentials.
- Webhooks for Managed Agents now cover agent, deployment, and deployment run lifecycle events.

### June 29, 2026

- Removed fast mode for Claude Opus 4.6. Requests with `speed: "fast"` now run at standard speed and standard billing. Migrate to Claude Opus 4.8.

### June 26, 2026

- Raised rate limits across the Claude API. Claude Sonnet and Haiku rate limits now match Claude Opus at every usage tier. Usage tiers consolidated into three: Start, Build, and Scale.

### June 25, 2026

- Deprecated fast mode for Claude Opus 4.7, with removal on July 24, 2026. Migrate to fast mode for Claude Opus 4.8.

### June 22, 2026

- **MCP tunnels** (research preview): management API moved from `/v1/organizations/tunnels` on the Admin API to `/v1/tunnels` on the Claude API. New surface uses `anthropic-beta: mcp-tunnels-2026-06-22` header.

### June 18, 2026

- Python, TypeScript, Go, Java, Ruby, PHP, and C# SDKs now support `code_execution_20260120`, the code execution tool version with REPL state persistence and programmatic tool calling support. No beta header required.

### June 15, 2026

- Retired Claude Sonnet 4 (`claude-sonnet-4-20250514`) and Claude Opus 4 (`claude-opus-4-20250514`). Recommend upgrading to Claude Sonnet 4.6 and Claude Opus 4.8 respectively.

### June 11, 2026

- Code execution tool now supports `code_execution_20260521` with 90-second per-cell execution time limit disclosure.
- Web search and web fetch tools now support `web_search_20260318` and `web_fetch_20260318` with `response_inclusion` parameter.

### June 10, 2026

- `GET /v1/environments/{id}/work` endpoint for self-hosted sandboxes now available on Claude Platform on AWS.

### June 9, 2026

- Launched **Claude Fable 5** (`claude-fable-5`) and **Claude Mythos 5** (`claude-mythos-5`, Project Glasswing). Both support 1M token context window, 128k max output, always-on adaptive thinking. New tokenizer produces ~30% more tokens.
- Claude Fable 5 runs safety classifiers; refusals return `stop_reason: "refusal"`. Opt-in `fallbacks` parameter re-runs refused requests on another model.
- New `stop_details.category` value `"reasoning_extraction"` on Claude Fable 5.
- Adaptive thinking is the only mode on Fable 5 / Mythos 5: `thinking: {"type": "disabled"}`, manual budgets, and assistant prefill are not supported.
- `thinking.display` defaults to `"omitted"` on Fable 5 / Mythos 5; set `display: "summarized"` for readable summaries.
- Claude Fable 5 requires 30-day data retention; not available under zero data retention.
- Managed Agents now supports scheduled deployments.
- Managed Agents vaults now support environment variable credentials.
- Released Swift package (beta) for Apple Foundation Models framework (`LanguageModelSession` API on iOS 27, macOS 27, visionOS 27, watchOS 27).

### June 5, 2026

- Announced deprecation of Claude Opus 4.1 (`claude-opus-4-1-20250805`), retirement on August 5, 2026. Recommend migrating to Claude Opus 4.8.

### June 2, 2026

- Advisor tool now supports `max_tokens` parameter to cap advisor model output per call.
- No longer billed for requests returning `stop_reason: "refusal"` without generated output.

### May 29, 2026

- Managed Agents webhooks, multi-agent orchestration, and self-hosted sandboxes now available on Claude Platform on AWS.

### May 28, 2026

- Launched **Claude Opus 4.8** (`claude-opus-4-8`), most capable GA model. 1M token context window by default, 128k max output. Same tools/features as Opus 4.7.
- Launched mid-conversation system messages on Opus 4.8 (`role: "system"` after user turns). Preserves prompt cache hits when instructions change during long sessions.
- `stop_details` field on refusal responses now documented: returns `category` (`cyber`, `bio`, or `null`) and human-readable `explanation`.
- Effort defaults to `high` on Opus 4.8. Minimum cacheable prompt length is 1,024 tokens (lower than Opus 4.7).
- Adaptive thinking on Opus 4.8 triggers reasoning only when needed, reducing wasted thinking tokens.
- High-resolution image input supported (up to 2576px on long edge), same as Opus 4.7.
- Task budgets, advisor tool, computer use, and fast mode (research preview) now support Opus 4.8.
- Non-default `temperature`, `top_p`, or `top_k` returns 400 error on Opus 4.8.
- Claude Code: expanded Auto mode, Max plan defaults to fast mode on Opus 4.8, Workflows research preview.
- Deprecated fast mode for Opus 4.6, with removal ~30 days after launch.

### May 27, 2026

- Messages API response now includes `usage.output_tokens_details.thinking_tokens`, reporting thinking tokens in billed output. No beta header required.

### May 19, 2026

- MCP tunnels now available as research preview for connecting to MCP servers in private networks.
- Self-hosted sandboxes available for Managed Agents as alternative to Anthropic infrastructure.
- Managed Agents: can now update MCP server and tool configs on active sessions.
- Managed Agents: large tool outputs exceeding 100K tokens automatically spilled to file in sandbox.

### May 18, 2026

- Web search tool now returns richer SEC filing data for financial research and due-diligence workflows.

### May 13, 2026

- Launched cache diagnostics in public beta. Pass `diagnostics.previous_message_id` to get `cache_miss_reason` explaining cache prefix divergence. Requires `cache-diagnosis-2026-04-07` beta header.

### May 12, 2026

- Fast mode (research preview) now supports Claude Opus 4.7. Set `speed: "fast"` with `fast-mode-2026-02-01` beta header.

### May 11, 2026

- Launched **Claude Platform on AWS**, bringing the Claude API to Anthropic-managed infrastructure accessible through AWS with AWS billing and IAM authentication.

### May 6, 2026

- Multi-agent sessions and Outcomes now in public beta under `managed-agents-2026-04-01` header.
- Managed Agents vault credential background refresh for `mcp_oauth` credentials.
- Webhooks for Managed Agents now supported.
- Additional filtering/sorting options for Managed Agents sessions and events.
- Dreams for Managed Agents available as research preview (requires `dreaming-2026-04-21` beta header).

### May 4, 2026

- Workload Identity Federation now generally available. Authenticate with OIDC tokens from AWS IAM, Google Cloud, GitHub Actions, Kubernetes, Microsoft Entra ID, Okta, SPIFFE, and more.

### April 30, 2026

- Retired the 1M token context window beta (`context-1m-2025-08-07`) for Claude Sonnet 4.5 and Sonnet 4. Migrate to Sonnet 4.6 or Opus 4.6 for 1M context.

### April 29, 2026

- Released the Claude API skill, an open-source Agent Skill providing up-to-date reference material for building on the Messages API and Managed Agents across 8 languages.

### April 24, 2026

- Released the Rate Limits API for programmatically querying organization and workspace rate limits.

### April 23, 2026

- Memory for Managed Agents now in public beta under `managed-agents-2026-04-01` header.

### April 20, 2026

- Retired Claude Haiku 3 (`claude-3-haiku-20240307`). Recommend upgrading to Claude Haiku 4.5.

### April 16, 2026

- Launched **Claude Opus 4.7**, most capable GA model for complex reasoning and agentic coding at $5 / $25 per MTok. Includes API breaking changes vs Opus 4.6; see migration guide.
- Claude in Amazon Bedrock now open to all Bedrock customers. Opus 4.7 and Haiku 4.5 available self-serve in 27 AWS regions.
- Launched task budgets in beta on Opus 4.7.
- High-resolution image input (up to 2576px on long edge) for improved computer use, screenshot understanding, and document analysis.
- Added `xhigh` effort level on Opus 4.7, tuned for long-running agentic tasks (30+ minutes).

### April 14, 2026

- Announced deprecation of Claude Sonnet 4 and Claude Opus 4, with retirement June 15, 2026.

### April 9, 2026

- Launched the advisor tool in public beta. Pair a faster executor model with a higher-intelligence advisor model for long-horizon agentic workloads. Requires `advisor-tool-2026-03-01` beta header.

### April 8, 2026

- Launched **Claude Managed Agents** in public beta. Fully managed agent harness with secure sandboxing, built-in tools, and SSE streaming. Requires `managed-agents-2026-04-01` beta header.
- Launched the **`ant` CLI**, a command-line client for the Claude API.

### April 7, 2026

- Claude Mythos Preview available as gated research preview for defensive cybersecurity (Project Glasswing).
- Messages API now available on Amazon Bedrock as research preview in `us-east-1`.

### March 30, 2026

- Raised the `max_tokens` cap to 300k on the Message Batches API for Claude Opus 4.6 and Sonnet 4.6. Include the `output-300k-2026-03-24` beta header to generate longer single-turn outputs for long-form content, structured data, and large code generation tasks.
- Retiring the 1M token context window beta for Claude Sonnet 4.5 and Claude Sonnet 4 on **April 30, 2026**. After that date, the `context-1m-2025-08-07` beta header will have no effect on these models, and requests that exceed the standard 200k-token context window will return an error. To continue using 1M context windows, migrate to Claude Sonnet 4.6 or Claude Opus 4.6, which support the full 1M token context window at standard pricing with no beta header required.

### March 18, 2026

- Added model capability fields to the Models API. `GET /v1/models` and `GET /v1/models/{model_id}` now return `max_input_tokens`, `max_tokens`, and a `capabilities` object. Query the API to discover what each model supports.

### March 16, 2026

- Launched the `display` field for extended thinking, letting you omit thinking content from responses for faster streaming. Set `thinking.display: "omitted"` to receive thinking blocks with an empty `thinking` field and the `signature` preserved for multi-turn continuity. Billing is unchanged.

### March 13, 2026

- The 1M token context window is now generally available for Claude Opus 4.6 and Sonnet 4.6 at standard pricing. Requests over 200k tokens work automatically for these models with no beta header required. The 1M token context window remains in beta for Claude Sonnet 4.5 and Sonnet 4.
- Removed the dedicated 1M rate limits for all supported models. Standard account limits now apply across every context length.
- Raised the media limit from 100 to 600 images or PDF pages per request when using the 1M token context window.

### February 19, 2026

- Launched **automatic caching** for the Messages API. Add a single `cache_control` field to your request body and the system automatically caches the last cacheable block, moving the cache point forward as conversations grow. No manual breakpoint management required. Works alongside existing block-level cache control for fine-grained optimization. Available on the Claude API and Microsoft Foundry (preview).
- Retired Claude Sonnet 3.7 (`claude-3-7-sonnet-20250219`) and Claude Haiku 3.5 (`claude-3-5-haiku-20241022`). Recommend upgrading to Claude Sonnet 4.6 and Claude Haiku 4.5 respectively. Researchers can request ongoing access through the External Researcher Access Program.
- Announced deprecation of Claude Haiku 3 (`claude-3-haiku-20240307`), with retirement scheduled for April 20, 2026.

### February 17, 2026

- Launched **Claude Sonnet 4.6**, latest balanced model combining speed and intelligence. Sonnet 4.6 delivers improved agentic search performance while consuming fewer tokens. Supports extended thinking and 1M token context window (beta).
- API code execution now **free when used with web search or web fetch**. Sandboxed code execution improves model capability and token efficiency.
- Web search tool and programmatic tool calling are now generally available (no beta header required). Web search and web fetch now support dynamic filtering, which uses code execution to filter results before they reach the context window.
- Code execution tool, web fetch tool, tool search tool, tool use examples, and memory tool are now generally available.

### February 7, 2026

- Launched **fast mode** in research preview for Opus 4.6, providing up to 2.5x faster output token generation via the `speed` parameter. Interested customers should join the waitlist.

### February 5, 2026

- Launched **Claude Opus 4.6**, most intelligent model for complex agentic tasks and long-horizon work. Recommends adaptive thinking (`thinking: {type: "adaptive"}`); manual thinking with budget_tokens is deprecated. Opus 4.6 does not support prefilling assistant messages.
- The effort parameter is now generally available and supports Claude Opus 4.6. Effort replaces `budget_tokens` for controlling thinking depth on new models.
- Launched the **compaction API** in beta for server-side context summarization. Available on Opus 4.6.
- Introduced **data residency controls** with the `inference_geo` parameter. US-only inference is available at 1.1x pricing for models released after February 1, 2026.
- 1M token context window now available in beta for Claude Opus 4.6. Long context pricing applies to requests exceeding 200K input tokens.
- Fine-grained tool streaming is now generally available on all models and platforms (no beta header required).

### January 29, 2026

- Structured outputs now generally available for Claude Sonnet 4.5, Opus 4.5, and Haiku 4.5. GA includes expanded schema support, improved grammar compilation latency, and a simplified integration path with no beta header required. The `output_format` parameter has moved to `output_config.format`.

### January 12, 2026

- `console.anthropic.com` now redirects to `platform.claude.com`.

### January 5, 2026

- Retired Claude Opus 3 (`claude-3-opus-20240229`). Recommend upgrading to Claude Opus 4.5. Researchers can request ongoing access through the External Researcher Access Program.

### December 19, 2025

- Announced deprecation of Claude Haiku 3.5 model.

### December 4, 2025

- Structured outputs now supports Claude Haiku 4.5.

### November 24, 2025

- Launched **Claude Opus 4.5**, most intelligent model combining maximum capability with practical performance. Ideal for complex specialized tasks, professional software engineering, and advanced agents.
- Launched programmatic tool calling in public beta.
- Launched tool search tool in public beta.
- Launched effort parameter in public beta for Claude Opus 4.5.
- Added client-side compaction to Python and TypeScript SDKs.

### November 21, 2025

- Search result content blocks are now generally available on Amazon Bedrock.

### November 19, 2025

- Launched new documentation platform at platform.claude.com/docs.

### November 18, 2025

- Launched Claude in Microsoft Foundry (Azure).

### November 14, 2025

- Launched structured outputs in public beta.

### October 28, 2025

- Announced deprecation of Claude Sonnet 3.7. Retired Claude Sonnet 3.5 models.
- Expanded context editing with thinking block clearing.

### October 16, 2025

- Launched Agent Skills beta. Skills are organized folders of instructions, scripts, and resources that Claude loads dynamically to perform specialized tasks.

### October 15, 2025

- Launched Claude Haiku 4.5.

### September 29, 2025

- Launched Claude Sonnet 4.5.
- Introduced global endpoint pricing for AWS Bedrock and Google Vertex AI.
- New stop reason `model_context_window_exceeded`.
- Launched memory tool in beta.
- Launched context editing in beta.

### September 17, 2025

- Launched tool helpers in beta for Python and TypeScript SDKs.

### September 16, 2025

- Unified developer offerings under the Claude brand. Console moved to platform.claude.com.

### September 10, 2025

- Launched web fetch tool in beta.
- Launched Claude Code Analytics API.

### September 8, 2025

- Launched C# SDK (beta).

### September 5, 2025

- Launched rate limit charts in the Console Usage page.

### September 3, 2025

- Launched support for citable documents in client-side tool results.

### September 2, 2025

- Launched Code Execution Tool v2 in public beta, replacing the original Python-only tool with Bash command execution.

### August 27, 2025

- Launched PHP SDK (beta).

### August 26, 2025

- Increased rate limits on the 1M token context window for Claude Sonnet 4 on the Claude API.
- The 1M token context window is now available on Google Cloud's Vertex AI.

### August 19, 2025

- Request IDs now included in error response bodies.

### August 18, 2025

- Released Usage & Cost API.
- Added Organization Info endpoint to Admin API.

### August 13, 2025

- Announced deprecation of Claude Sonnet 3.5 models.
- 1-hour cache duration for prompt caching is now GA.

### August 12, 2025

- Launched 1M token context window beta for Claude Sonnet 4.

### August 11, 2025

- Some customers might encounter 429 rate_limit_error errors following a sharp increase in API usage due to acceleration limits.

### August 8, 2025

- Search result content blocks are now generally available on the Claude API and Google Cloud's Vertex AI.

### August 5, 2025

- Launched Claude Opus 4.1.

### July 28, 2025

- Released `text_editor_20250728` with `max_characters` parameter.

### July 24, 2025

- Increased rate limits for Claude Opus 4 on the Claude API.

### July 21, 2025

- Retired Claude 2.0, Claude 2.1, and Claude Sonnet 3 models.

### July 17, 2025

- Increased rate limits for Claude Sonnet 4 on the Claude API.

### July 3, 2025

- Launched search result content blocks in beta, enabling natural citations for RAG applications.

### June 30, 2025

- Announced deprecation of Claude Opus 3 model.

### June 23, 2025

- Console users with the Developer role can now access the Cost page.

### June 11, 2025

- Launched fine-grained tool streaming in public beta.

### May 22, 2025

- Launched Claude Opus 4 and Claude Sonnet 4 with extended thinking.
- Launched interleaved thinking in public beta.
- Launched Files API, Code execution tool, MCP connector in public beta.
- Changed default `top_p` from 0.999 to 0.99 for all models.
- Go SDK moved from beta to GA.

### May 21, 2025

- Ruby SDK moved from beta to GA.

### May 7, 2025

- Launched web search tool in the API.

### May 1, 2025

- Cache control must now be specified directly in the parent `content` block of `tool_result` and `document.source`.

### April 9, 2025

- Launched Ruby SDK (beta).

### March 31, 2025

- Java SDK moved from beta to GA.
- Go SDK moved from alpha to beta.

### February 27, 2025

- Added URL source blocks for images and PDFs in the Messages API.
- Added `none` option to `tool_choice` parameter.
- Launched OpenAI-compatible API endpoint.

### February 24, 2025

- Launched Claude Sonnet 3.7.
- Released token-efficient tool use implementation.
- Released updated bash, text editor, and computer use tools.
