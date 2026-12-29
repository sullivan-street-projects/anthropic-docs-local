---
title: "Messages API"
source_url: "https://platform.claude.com/docs/en/api/messages"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "api"
---

# Messages API

**POST** `/v1/messages`

Send structured input messages and receive model-generated responses. The Messages API is the primary interface for interacting with Claude models. It supports both single queries and stateless multi-turn conversations.

### Headers

- `anthropic-version` (optional string): The Claude API version. See the versioning docs for the version history.
- `anthropic-user-profile-id` (optional string): The user profile ID to attribute this request to. Use when acting on behalf of a party other than your organization.
- `anthropic-workspace-id` (optional string): Selects the Workspace for this request (a Workspace ID such as `wrkspc_...`). Only needed for credentials that can act on more than one Workspace; a credential that belongs to a specific Workspace may omit it, and if sent it must match.

## Core Concepts

### Messages Structure

Messages operate on alternating `user` and `assistant` conversational turns. Consecutive turns with the same role are automatically combined into a single turn.

**Single user message:**

```json
[{ "role": "user", "content": "Hello, Claude" }]
```

**Multi-turn conversation:**

```json
[
  { "role": "user", "content": "Hello there." },
  { "role": "assistant", "content": "Hi, I'm Claude. How can I help you?" },
  { "role": "user", "content": "Can you explain LLMs in plain English?" }
]
```

**Content can be a string or array of content blocks:**

```json
{"role": "user", "content": "Hello, Claude"}
// Equivalent to:
{"role": "user", "content": [{"type": "text", "text": "Hello, Claude"}]}
```

## Required Parameters

### `model` (string)

The model to use for the response. Available models:

| Model                 | Model ID                                                                                                                |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| Claude Opus 5.6       | `claude-opus-5-6`                                                                                                       |
| Claude Sonnet 5.6     | `claude-sonnet-5-6`                                                                                                     |
| Claude Fable 5.2      | `claude-fable-5-2`                                                                                                      |
| Claude Mythos 5.2     | `claude-mythos-5-2`                                                                                                     |
| Claude Opus 5.5       | `claude-opus-5-5`                                                                                                       |
| Claude Sonnet 5.5     | `claude-sonnet-5-5`                                                                                                     |
| Claude Haiku 5.5      | `claude-haiku-5-5`                                                                                                      |
| Claude Fable 5.1      | `claude-fable-5-1`                                                                                                      |
| Claude Mythos 5.1     | `claude-mythos-5-1`                                                                                                     |
| Claude Fable 5        | `claude-fable-5`                                                                                                        |
| Claude Mythos 5       | `claude-mythos-5`                                                                                                       |
| Claude Opus 5         | `claude-opus-5`                                                                                                         |
| Claude Sonnet 5       | `claude-sonnet-5`                                                                                                       |
| Claude Opus 4.8       | `claude-opus-4-8`                                                                                                       |
| Claude Opus 4.7       | `claude-opus-4-7`                                                                                                       |
| Claude Opus 4.6       | `claude-opus-4-6`                                                                                                       |
| Claude Sonnet 4.6     | `claude-sonnet-4-6`                                                                                                     |
| Claude Haiku 4.5      | `claude-haiku-4-5` / `claude-haiku-4-5-20251001`                                                                        |
| Claude Opus 4.5       | `claude-opus-4-5` / `claude-opus-4-5-20251101` (deprecated; end-of-life January 22, 2027; migrate to `claude-opus-5-5`) |

Mythos models are available through verification / trusted-access programs. `claude-mythos-preview` (end-of-life June 30, 2026) is no longer listed in the live `Model` enum. The `model` field also accepts any other string.

### `max_tokens` (number)

Maximum number of tokens to generate before stopping. The model may stop before reaching this limit if it produces a natural end of turn or hits a stop sequence. A request that uses server tools can call the model more than once, so `usage.output_tokens` can exceed `max_tokens`. Set to `0` to populate the prompt cache without generating a response (minimum: 0). Maximum values differ by model.

### `messages` (array)

An array of input message objects. Each message has:

- `role` (string, required): Either `"user"` or `"assistant"`.
- `content` (string or array): The message content. Can be a plain string or an array of content blocks.

Messages must alternate between `user` and `assistant` roles. Consecutive same-role messages are automatically combined. The first message must have `role: "user"`. A message with `role: "system"` (content: a string or an array of text blocks) is also accepted in the schema (`SystemMessageParam`).

If the final message uses the `assistant` role, the response content continues from it (prefill). On models that don't support prefill, this returns a 400 error; see Prefill not supported in the Errors doc.

Maximum of **100,000 messages** per request.

## Content Block Types

### Text Content

```json
{
  "type": "text",
  "text": "Hello, Claude",
  "cache_control": { "type": "ephemeral", "ttl": "5m" },
  "citations": []
}
```

### Image Content

Supports base64, URL, and Files API sources:

```json
{
  "type": "image",
  "source": { "type": "base64", "media_type": "image/jpeg", "data": "<base64>" }
}
```

```json
{
  "type": "image",
  "source": { "type": "url", "url": "https://example.com/image.jpg" }
}
```

```json
{ "type": "image", "source": { "type": "file", "file_id": "file_abc123" } }
```

Supported formats: JPEG, PNG, GIF, WebP.

### Document Content

Supports base64, URL, and plain text sources:

```json
{
  "type": "document",
  "source": {
    "type": "base64",
    "media_type": "application/pdf",
    "data": "<base64>"
  }
}
```

```json
{
  "type": "document",
  "source": { "type": "url", "url": "https://example.com/document.pdf" }
}
```

```json
{
  "type": "document",
  "source": { "type": "text", "data": "Plain text content..." }
}
```

### Tool Use Block

Returned by Claude when invoking a tool:

```json
{
  "type": "tool_use",
  "id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",
  "name": "get_stock_price",
  "input": { "ticker": "^GSPC" }
}
```

### Tool Result Block

Provided by the user after executing a tool:

```json
{
  "type": "tool_result",
  "tool_use_id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",
  "content": "259.75 USD"
}
```

The `content` field can be a string or an array of content blocks (text, image).

Optional `status` (`"running"`, `"completed"`, or `"failed"`) gives the state of the tool call after this result. `running` keeps the call open so later `user` messages can send more results for it; it works only for a custom tool the request defines, called directly by the model (not from code execution), and the request must then declare the `wait_20261101` tool. `failed` means the same as `is_error: true`; `status` and `is_error` cannot be sent together. Without `status`, the call ends as `failed` if `is_error` is true, and as `completed` otherwise.

### Thinking Block

Returned when extended thinking is enabled:

```json
{ "type": "thinking", "thinking": "Let me work through this problem..." }
```

## Optional Parameters

### `system` (string or array)

System prompt providing context and instructions for the conversation. Can be a plain string or an array of content blocks with optional `cache_control`.

```json
{
  "system": [
    {
      "type": "text",
      "text": "You are a helpful coding assistant.",
      "cache_control": { "type": "ephemeral" }
    }
  ]
}
```

### `temperature`, `top_p`, `top_k`

These sampling parameters (`temperature` 0.0-1.0, default 1.0; `top_p`; `top_k`) are no longer listed among the body parameters in the live Messages API reference. Treat them as unsupported or restricted on current models and check the model docs before sending them.

### `stop_sequences` (array of strings)

Custom sequences that cause the model to stop generating. The stop sequence itself is not included in the response.

### `stream` (boolean)

Enable incremental streaming of the response using server-sent events (SSE). When `true`, SDKs return a raw event stream. In the TypeScript, Python and Ruby SDKs, the recommended way to stream is `messages.stream()`, which sets `stream` for you and accumulates the events into the final message. See the Streaming documentation for details.

### `metadata` (object)

- `user_id` (string, max length 512): An external opaque identifier (uuid, hash, or other) for the user making the request. Anthropic may use it to help detect abuse. Do not include name, email, or phone number.

### `service_tier` (string)

- `"auto"`: Use priority capacity if available, fall back to standard.
- `"standard_only"`: Only use standard capacity.

### `speed` (string)

Inference speed mode: `"standard"` or `"fast"` (high output-tokens-per-second inference). Some models require the `fast-mode-2026-02-01` beta header when `speed` is `"fast"`; see the fast mode docs.

### `cache_control` (object)

Top-level cache control automatically applies a `cache_control` marker to the last cacheable block in the request. TTL: `"5m"` or `"1h"`.

### `container` (object or string)

Container identifier for reuse across requests. Either a string ID or a `ContainerParams` object with `id` and `skills` (up to 20 skills, each with `type` `"anthropic"` or `"custom"`, `skill_id` 1-64 chars, and optional `version` or `"latest"`).

### `inference_geo` (string)

Optional geographic region for inference processing (data residency control). If not specified, the workspace's `default_inference_geo` is used.

### `diagnostics` (object)

Request-level diagnostics. Supply `previous_message_id` (the `msg_...` id of this client's previous response, max 256 chars; pass `null` on the first turn to opt in) and the response includes `diagnostics.cache_miss_reason` explaining any prompt-cache divergence from that prior request.

## Thinking

Configure Claude's thinking with the `thinking` parameter. Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model; see the thinking docs.

```json
{ "thinking": { "type": "adaptive", "display": "summarized" } }
```

```json
{ "thinking": { "type": "enabled", "budget_tokens": 10000 } }
```

```json
{ "thinking": { "type": "disabled" } }
```

```json
{ "thinking": { "type": "between_tools" } }
```

**Configuration details:**

- `"adaptive"`: Claude decides when and how much to think.
- `"enabled"`: Manual extended thinking. Requires `budget_tokens` (minimum 1024, and less than `max_tokens`).
- `"disabled"`: Thinking is turned off (rejected on models where thinking is always on).
- `"between_tools"`: Lowest thinking setting; turns off up-front thinking (accepted only on Claude Sonnet 5.5; see the Errors doc).
- Thinking tokens count toward `max_tokens`.
- `display` (on `adaptive` and `enabled`): `"summarized"` returns thinking normally; `"omitted"` redacts thinking content but returns a signature for multi-turn continuity. The default depends on the model.

## Output Configuration

Control the output format and effort level:

```json
{
  "output_config": {
    "format": {
      "type": "json_schema",
      "schema": {
        "type": "object",
        "properties": {
          "answer": { "type": "string" },
          "confidence": { "type": "number" }
        },
        "required": ["answer", "confidence"]
      }
    },
    "effort": "high"
  }
}
```

`output_config.format` is a `json_schema` format for structured outputs; `effort` is one of the levels below (or `null`).

**Effort levels:**

| Level      | Description                          |
| :--------- | :----------------------------------- |
| `"low"`    | Minimal processing, fastest response |
| `"medium"` | Balanced processing                  |
| `"high"`   | Thorough processing (default)        |
| `"xhigh"`  | Extra-high effort                    |
| `"max"`    | Maximum effort, most thorough        |

## Tool Use

Define tools that Claude can invoke during the conversation:

```json
{
  "tools": [
    {
      "name": "get_weather",
      "description": "Get the current weather for a given location",
      "input_schema": {
        "type": "object",
        "properties": {
          "location": {
            "type": "string",
            "description": "City and state, e.g. San Francisco, CA"
          }
        },
        "required": ["location"]
      }
    }
  ],
  "tool_choice": { "type": "auto", "disable_parallel_tool_use": false }
}
```

**Tool choice types:**

- `"auto"`: Claude decides whether to use a tool (default).
- `"any"`: Claude must use one of the provided tools.
- `"tool"`: Claude must use the specific tool named in `name`.
- `"none"`: Claude will not use any tools.

`disable_parallel_tool_use` (boolean, default `false`) is available on `auto`, `any`, and `tool`. Some recent models reject `"any"` and `"tool"` (see Forced tool use not supported in the Errors doc).

### Built-in Server Tools

Built-in tools are versioned and specified by `type` rather than `name` and `input_schema`:

| Tool           | Type(s)                                                                                        | Description                                                                                                                              |
| :------------- | :--------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- |
| Web Search     | `web_search_20260318` (also `web_search_20260209`, `web_search_20250305`)                      | Search the web. Options: `max_uses`, `allowed_domains`, `blocked_domains`, `user_location`, `response_inclusion` (`"full"`/`"excluded"`) |
| Web Fetch      | `web_fetch_20260318` (also `web_fetch_20260309`, `web_fetch_20260209`, `web_fetch_20250910`)   | Fetch content from URLs. Options: `max_content_tokens`, `allowed_domains`, `blocked_domains`, `use_cache`, `citations`, `url_sources`     |
| Code Execution | `code_execution_20260521` (REPL state persistence; also `_20260120`, `_20250825`, `_20250522`) | Sandboxed code execution environment                                                                                                     |
| Wait           | `wait_20261101` (name `wait`)                                                                  | Called when the model has nothing to do until a `running` tool call has a result. Option: `max_wait_seconds` (1-86400; not enforced by the API) |
| Text Editor    | `text_editor_20250728` (also `_20250429`, `_20250124`)                                         | File viewing and editing. Option: `max_characters`                                                                                       |
| Bash           | `bash_20250124`                                                                                | Shell command tool                                                                                                                       |
| Memory         | `memory_20250818`                                                                              | Memory tool                                                                                                                              |
| Computer use   | `computer_toolset_20260801`                                                                    | Computer use toolset (declared without `name`)                                                                                           |
| Browser        | `browser_toolset_20260801`                                                                     | Browser toolset: one `tools[]` entry with per-member `configs` overrides                                                                 |
| Tool search    | `tool_search_tool_bm25_20251119`, `tool_search_tool_regex_20251119`                            | Search deferred tools (see `defer_loading`)                                                                                              |

Common per-tool options: `cache_control`, `defer_loading` (don't include in the initial prompt until returned by tool search), `strict` (guarantee schema validation on tool names and inputs), and, for server tools, `allowed_callers` (`"direct"` or a `code_execution_*` version).

```json
{
  "tools": [
    { "type": "web_search_20260318", "name": "web_search", "max_uses": 5 },
    { "type": "text_editor_20250728", "name": "str_replace_based_edit_tool" }
  ]
}
```

## Cache Control

Enable prompt caching to reduce costs for repeated context:

```json
{ "cache_control": { "type": "ephemeral", "ttl": "5m" } }
```

**TTL options:**

- `"5m"` (default): 5-minute cache lifetime
- `"1h"`: 1-hour cache lifetime

Cache control can be applied to system prompts, messages, tool definitions, and images.

## Response Format

```json
{
  "id": "msg_013Zva2CMHLNnXjNJJKqJ2EF",
  "type": "message",
  "role": "assistant",
  "model": "claude-opus-5-6",
  "content": [{ "type": "text", "text": "Hello! How can I help you today?" }],
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "stop_details": null,
  "usage": {
    "input_tokens": 2095,
    "output_tokens": 503,
    "cache_creation_input_tokens": 2051,
    "cache_read_input_tokens": 2051,
    "output_tokens_details": {
      "thinking_tokens": 0
    },
    "server_tool_use": {
      "web_search_requests": 0,
      "web_fetch_requests": 2
    },
    "inference_geo": "us",
    "service_tier": "standard",
    "speed": "standard"
  }
}
```

Top-level response fields: `id`, `type` (`"message"`), `role` (`"assistant"`), `model`, `content`, `stop_reason`, `stop_sequence`, `stop_details`, `container` (non-null when a container tool such as code execution was used; has `id`, `expires_at`, `skills`), `diagnostics` (see the `diagnostics` request parameter; `cache_miss_reason` types: `model_changed`, `system_changed`, `tools_changed`, `messages_changed`, `previous_message_not_found`, `unavailable`), and `usage`.

**Usage fields:** `input_tokens`, `output_tokens`, `cache_creation_input_tokens`, `cache_read_input_tokens`, `cache_creation` (`ephemeral_5m_input_tokens` / `ephemeral_1h_input_tokens`), `output_tokens_details.thinking_tokens` (raw reasoning tokens, a read-only subset of `output_tokens`), `server_tool_use` (`web_search_requests`, `web_fetch_requests`), `inference_geo`, `service_tier` (`"standard"`, `"priority"`, `"batch"`), and `speed`. Total input tokens is the sum of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.

### Stop Reasons

| Reason                            | Description                                                        |
| :-------------------------------- | :----------------------------------------------------------------- |
| `"end_turn"`                      | Natural stopping point reached                                     |
| `"max_tokens"`                    | Reached the `max_tokens` limit                                     |
| `"stop_sequence"`                 | Hit a custom stop sequence                                         |
| `"tool_use"`                      | Model invoked one or more client tools                             |
| `"pause_turn"`                    | Long-running turn paused; send the response back as-is to continue |
| `"refusal"`                       | Policy violation handled by streaming classifiers                  |
| `"model_context_window_exceeded"` | Exceeded the model's context window                                |
| `"schema_enforcement_failed"`     | Output didn't match the schema of your output format or strict tool; discard the response and don't run its tool calls |

### Stop Details

When `stop_reason` is `"refusal"`, the `stop_details` object provides additional context:

```json
{
  "stop_details": {
    "type": "refusal",
    "category": "cyber|bio|frontier_llm|reasoning_extraction|general_harms|cryptanalysis",
    "explanation": "..."
  }
}
```

`cryptanalysis` covers requests that could help break widely used real-world cryptography (including legacy or deprecated schemes) or solve the math problems it relies on; benign math and cybersecurity work can also trigger it. `category` can also be `null`; `explanation` is human-readable, not guaranteed stable, and can be `null`. `stop_details` is `null` when `stop_reason` has no additional detail. In streaming, `stop_reason` is `null` in `message_start` and non-null afterward.

### Response Content Block Types

| Block Type                                                                                                   | Description                                            |
| :----------------------------------------------------------------------------------------------------------- | :----------------------------------------------------- |
| `TextBlock`                                                                                                  | Text output, optionally with citations                 |
| `ThinkingBlock`                                                                                              | Extended thinking content with cryptographic signature |
| `RedactedThinkingBlock`                                                                                      | Thinking block redacted for policy reasons             |
| `ToolUseBlock`                                                                                               | Client tool invocation with `id`, `name`, `input`      |
| `ServerToolUseBlock`                                                                                         | Server-side tool invocation (web search, web fetch)    |
| `WebSearchToolResultBlock`                                                                                   | Results from web search tool                           |
| `WebFetchToolResultBlock`                                                                                    | Results from web fetch tool                            |
| `CodeExecutionToolResultBlock`, `BashCodeExecutionToolResultBlock`, `TextEditorCodeExecutionToolResultBlock` | Results from the code execution tool family            |
| `ToolSearchToolResultBlock`                                                                                  | Results from tool search                               |
| `ContainerUploadBlock`                                                                                       | File uploaded to the container                         |

## Token Counting

**POST** `/v1/messages/count_tokens`

Count tokens for a request without generating a response:

```bash
curl https://api.anthropic.com/v1/messages/count_tokens \
  -H 'Content-Type: application/json' \
  -H 'anthropic-version: 2026-10-21' \
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \
  -d '{
    "model": "claude-opus-5-6",
    "tools": [...],
    "messages": [...]
  }'
```

Response:

```json
{ "input_tokens": 10 }
```

The token counting endpoint accepts the same request-shaping parameters as the Messages API (`messages`, `model`, `system`, `thinking`, `tool_choice`, `tools`, `output_config`, `cache_control`, `speed`) and returns the total input token count across messages, system prompt, and tools.

## Key Notes

- Consecutive same-role turns are automatically combined.
- Maximum **100,000 messages** per request.
- Results are not fully deterministic.
- Thinking tokens count toward `max_tokens`.
- Send `anthropic-version` (the live docs' examples use `2026-10-21`). Authenticate with `Authorization: Bearer <token>` or the legacy `x-api-key`; see the API overview.

## Error Codes

On the Messages API, some errors carry an `error.details.error_code` in the response body (on a streaming call these apply only to rejections before the stream starts). Examples by HTTP status:

- 400: `access_transparency_not_approved` (Access Transparency applies and Anthropic has not approved it for the request's user profile or organization), `available_tools_limit_exceeded`, `claude_code_version_too_old`, `claude_code_key_creator_not_member`, `cmek_key_disabled`, `cmek_key_network_blocked`, `cmek_not_approved` (Anthropic has not approved, or has paused or withdrawn approval of, customer-managed encryption keys for the organization, project, or user profile), `compaction_*` (for example `compaction_block_ambiguous`, `compaction_block_misplaced`, `compaction_content_mismatch`, `compaction_incomplete_turn`, `compaction_nothing_to_summarize`, `compaction_signature_invalid`, `compaction_too_many_tool_references`, `compaction_tool_changes_mismatch`), `human_review_exemption_not_approved` (human review is off for the request and Anthropic has not approved that for the user profile or organization), `image_dimensions_too_large`, `inference_geo_required` (no `inference_geo` and no usable workspace default), `media_download_failed` / `media_processing_failed` (image or document blocks that can't be downloaded or processed; `details.paths` lists them), `organization_on_hold`, `organization_url_fetch_disabled`, `request_body_encoding_invalid` / `request_body_encoding_unsupported`, `request_json_values_limit_exceeded` (too many JSON values in the body), `storage_not_approved` (Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile, or has paused or withdrawn approval), `thread_*` (for example `thread_already_continued`, `thread_continue_in_flight`, `thread_fingerprint_mismatch`, `thread_unsupported_request`), `tool_name_conflict`, `tool_reference_unresolved`, `user_profile_required`
- 402: `linked_organization_billing_unavailable`, `linked_organization_spend_limit_reached`
- 403: `linked_billing_required` (organization may only send requests billed to a customer through Linked billing), `organization_media_urls_disabled` (an admin turned off URL sources for images and documents in the Console), `user_profile_billing_not_authorized`, `user_profile_not_billable`
- 404: `thread_not_found`
- 409: `skill_read_blocked_undecryptable`
- 413: `request_body_too_large_after_decoding`
- 429: `contract_spend_limit_reached`, `enforced_spend_limit_reached`, `ramp_limit_exceeded`, `schema_compilation_rate_limit_exceeded` (JSON schemas can't be compiled now, usually because the organization reached its schema compilation limit; retry after `retry-after`)
- 503: `authorization_check_inconclusive` (a required authorization check could not be completed; retrying will not help), `authorization_check_unavailable` (one of the organization's approvals could not be read right now; retry, after `Retry-After` if given), `cmek_key_unreachable`, `storage_not_ready`
- 529: `compaction_unavailable`

The token counting endpoint can also return 400 `document_text_limit_exceeded` (PDFs hold too much text, or cited documents and web search results split into too many sentences).
