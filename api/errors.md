---
title: "API Errors"
source_url: "https://platform.claude.com/docs/en/api/errors"
source_type: "web-extracted"
fetched_at: "2026-12-15T00:00:00Z"
category: "api"
---

# Errors

To find the SDK error that an API error becomes, see [SDK error types](#sdk-error-types). To catch it in your code, see [Handle errors](https://platform.claude.com/docs/en/api/handle-errors).

## HTTP errors

The API follows a predictable HTTP error code format:

- 400 - `invalid_request_error`: There's an issue with the format or content of your request. The API might also use this error type for other 4XX status codes not listed in this section. The API also returns a 400 when usage reaches an organization or workspace [spend limit you set](https://platform.claude.com/docs/en/api/rate-limits#setting-your-own-spend-limit); limits on the Claude Code workspace are the exception and can return a 429 instead. If the message names a problem with your request, look for it in [Common validation errors](#common-validation-errors).
- 401 - `authentication_error`: There's an issue with your credential (for example, an API key that's malformed, revoked, or expired; see [Key expiration](https://platform.claude.com/docs/en/manage-claude/api-keys#key-expiration)). On Claude Platform on AWS, this can also indicate a problem with your AWS credentials or SigV4 signature; on Claude Models on Google Cloud (Anthropic managed), a problem with your Google Cloud credentials. For the credentials you can send, see [Authentication](https://platform.claude.com/docs/en/manage-claude/authentication).
  - A 401 whose message begins `CORS requests are not allowed for this Organization` is not a problem with your credential. The request includes an `Origin` header (which browsers add), and a setting on your organization or workspace (for example, zero data retention) blocks requests sent directly from a browser. Send the request from your own back end; see [Browser-based applications](https://platform.claude.com/docs/en/manage-claude/authentication#browser-based-applications).
- 402 - `billing_error`: There's an issue with your billing or payment information. Check your payment details in the Claude Console, or in AWS Marketplace if you're using Claude Platform on AWS.
- 403 - `permission_error`: Your API key does not have permission to use the specified resource. Check your organization's access and workspace settings in the Claude Console. On Claude Models on Google Cloud (Anthropic managed), also check that `claude.googleapis.com` is enabled on your project and that the caller's IAM role allows the request; a 403 saying `Permission 'UNKNOWN' denied` means the request path isn't offered by Google Cloud, so no IAM role fixes it.
- 404 - `not_found_error`: The requested resource was not found. Check the endpoint path and any resource IDs in the request URL.
- 409 - `conflict_error`: The request conflicts with the current state of a resource. For example, the resource was modified concurrently, or a value that must be unique is already in use. Resolve the conflict, then retry the request.
- 413 - `request_too_large`: Request exceeds the maximum allowed number of bytes. See [Request size limits](#request-size-limits) for per-endpoint maximums.
- 429 - `rate_limit_error`: Your organization has hit a [rate limit](https://platform.claude.com/docs/en/api/rate-limits), reached its usage tier's monthly spend cap, or reached a spend limit on the Claude Code workspace. A tier spend-cap 429 has no `retry-after` header and keeps failing until access resumes (see [Reaching your spend cap](https://platform.claude.com/docs/en/api/rate-limits#reaching-your-spend-cap)). A sharp increase in usage can also cause a 429 even while you're under your rate limits; see [Ramp limits](https://platform.claude.com/docs/en/api/rate-limits#ramp-limits). To tell the spend cap from a rate limit in code, check the [error code](#error-codes).
- 500 - `api_error`: An unexpected error has occurred internal to Anthropic's systems. Don't retry if the response's `x-should-retry` header is `false` (see [Retries](#retries)). If the error persists, contact support with the [request ID](#request-id). If the error type is `timeout_error` instead, see the 504 entry.
- 504 - `timeout_error`: The request timed out while processing. The API also returns `timeout_error` with other status codes, such as a 500 when a request reaches the server's time limit before the response starts. For long-running Messages API requests, use the [streaming Messages API](https://platform.claude.com/docs/en/build-with-claude/streaming). See [Long requests](#long-requests).
- 529 - `overloaded_error`: The API is temporarily overloaded. A 529 can occur when the API experiences high traffic across all users.

When receiving a [streaming](https://platform.claude.com/docs/en/build-with-claude/streaming) response over server-sent events (SSE), an error can occur after the API returns a 200 response. In that case, error handling doesn't follow these standard mechanisms. See [Error events](https://platform.claude.com/docs/en/build-with-claude/streaming#error-events) for the shape of mid-stream errors. The SDK doesn't retry an error in a stream; to catch one, see [Handle an error in a stream](https://platform.claude.com/docs/en/api/handle-errors#handle-an-error-in-a-stream).

### Retries

By default, the SDK retries a failed request up to two times (three attempts in all). To change the number of retries, set `max_retries` (typescript, php: `maxRetries`; java: `.maxRetries()`; csharp: `MaxRetries`; go: `option.WithMaxRetries()`) on the client. A value of `0` turns retries off.

For each failed attempt, the SDK determines two things:

- **Whether the SDK retries:** If the response has an `x-should-retry` header (`true` or `false`), the SDK follows it. Otherwise, the SDK retries connection errors, timeouts, and the statuses 408, 409, 429, and 500 and above.
- **How long the SDK waits:** If the response has a `retry-after` header, the SDK waits as long as the header says. Otherwise, it uses exponential backoff from 0.5 to 8 seconds.

The Go SDK retries some create methods in fewer cases. Without the SDK, follow `x-should-retry` and `retry-after` in your own code and use backoff and a retry limit.

## Request size limits

The first-party Claude API enforces these request size limits. For other platforms, see the [API overview](https://platform.claude.com/docs/en/api/overview#request-size-limits).

| Endpoint type                                                                       | Maximum request size |
| :---------------------------------------------------------------------------------- | :------------------- |
| Messages API                                                                        | 128 MB               |
| Token Counting API                                                                  | 128 MB               |
| [Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing) | 256 MB               |
| [Files API](https://platform.claude.com/docs/en/build-with-claude/files)            | 500 MB               |

If you exceed these limits, you'll receive a 413 `request_too_large` error. On the first-party Claude API, Cloudflare returns this error before the request reaches the API servers.

## Error shapes

The API always returns errors as JSON, with a top-level `error` object that always includes a `type` and `message` value. The response also includes a `request_id` field for easier tracking and debugging. For example:

```json
{
  "type": "error",
  "error": {
    "type": "not_found_error",
    "message": "The requested resource could not be found."
  },
  "request_id": "req_011CSHoEeqs5C35K2UUqR7Fy"
}
```

Under the [API versioning policy](https://platform.claude.com/docs/en/api/versioning), the values within these objects can expand, and new `type` values can appear.

### Error codes

Some errors also have an error code in `error.details.error_code`. One `type` can cover several causes, and a code names one of them. For example, hitting a rate limit and reaching your [monthly spend cap](https://platform.claude.com/docs/en/api/rate-limits#reaching-your-spend-cap) both cause a 429 `rate_limit_error`. On the Messages API, the spend-cap response adds a code:

```json
{
  "type": "error",
  "error": {
    "type": "rate_limit_error",
    "message": "You have reached your API usage limits: ...",
    "details": { "error_code": "enforced_spend_limit_reached" }
  },
  "request_id": "req_018EeWyXxfu5pfWkrYcMdjWG"
}
```

Other APIs that return this 429, such as Claude Managed Agents, don't add the code; there, only the `message` tells the two causes apart, and you shouldn't match it in code. A spend-cap 429 keeps failing until access resumes, so limit your retries after a 429. The set of codes can grow: if an error has no code or an unrecognized code, handle it by its `type` or HTTP status. For the full list, see [`ErrorDetails`](https://platform.claude.com/docs/en/api/$shared#error_details) in the API reference, and [Handle a specific error code](https://platform.claude.com/docs/en/api/handle-errors#handle-a-specific-error-code).

## SDK error types

The official SDKs raise typed exceptions for these errors instead of returning raw JSON, and the class names and namespaces differ by language. For example, a 404 surfaces as `anthropic.NotFoundError` in Python, `Anthropic::Errors::NotFoundError` in Ruby, `com.anthropic.errors.NotFoundException` in Java, and as a single `*anthropic.Error` value (branch on `StatusCode`) in Go. A class also catches its subclasses, so put the narrower class first (in Python, `RateLimitError` also catches `EnforcedSpendLimitReachedError`). Python classes, from the `anthropic` package:

| To handle                                           | Catch                                                                                                   |
| :-------------------------------------------------- | :------------------------------------------------------------------------------------------------------ |
| One error code                                      | Its own class, such as `anthropic.EnforcedSpendLimitReachedError`                                       |
| 400 / 401 / 403 / 404 / 409                         | `BadRequestError` / `AuthenticationError` / `PermissionDeniedError` / `NotFoundError` / `ConflictError` |
| 413 / 422 / 429                                     | `ContentTooLargeError` / `UnprocessableEntityError` / `RateLimitError`                                  |
| 504 / 529                                           | `GatewayTimeoutError` / `OverloadedError`                                                               |
| Every 5xx                                           | `InternalServerError`                                                                                   |
| Every error response, or an error event in a stream | `APIStatusError`                                                                                        |
| A client timeout                                    | `APITimeoutError`                                                                                       |
| Every connection failure before a response arrives  | `APIConnectionError`                                                                                    |
| A connection that drops or stalls in mid-stream     | `httpx2.TransportError` (`httpx2` is the SDK's HTTP library)                                            |
| Every error in this table except a dropped stream   | `APIError`                                                                                              |

For a status with no row, such as 402, catch `APIStatusError` and compare its `status_code`. In other SDKs, a dropped mid-stream connection surfaces as the runtime's own error (for example, `IOException` in C#, `AnthropicIoException` in Java, any non-nil `err` in Go); in PHP, a server-closed stream can end with no error, so check that a `message_stop` event arrived.

Catch the SDK's typed classes rather than string-matching error messages. Each SDK page documents its full exception hierarchy:

- [Python](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python#handling-errors) | [TypeScript](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript#handling-errors) | [C#](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/csharp#error-handling) | [Go](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/go#error-handling) | [Java](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/java#error-handling) | [PHP](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/php#error-handling) | [Ruby](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/ruby#handling-errors)

## Request ID

Every API response includes a unique `request-id` header. This header contains a value such as `req_018EeWyXxfu5pfWkrYcMdjWG`. The same identifier appears as the `request_id` field in [error response bodies](#error-shapes). When contacting support about a specific request, include this ID to help quickly resolve your issue.

On Claude Platform on AWS, responses include two request IDs: the AWS request ID (`x-amzn-requestid`, primary, indexed in CloudTrail) and the Anthropic request ID (`request-id`, secondary). Use the AWS request ID for CloudTrail lookups and the Anthropic request ID for Anthropic support tickets.

When the API returns an error response, read the ID from the SDK error in `request_id` (typescript: `requestID`; csharp, go: `RequestID`; java: `requestId()`; php: `getRequestID()`). The Python and TypeScript SDKs expose the request ID of a successful response as a `_request_id` property on top-level response objects; the C#, Go, Java, and PHP SDKs expose it through their raw-response accessors, and the Ruby SDK through [middleware](https://platform.claude.com/docs/en/cli-sdks-libraries/middleware). Use `with_raw_response` (typescript: `.withResponse()`; java: `.withRawResponse()`; csharp: `WithRawResponse`; go: `option.WithResponseInto()`; php: `->raw`) to read any other response header, such as `anthropic-organization-id` and `anthropic-workspace-id`:

```python
client = anthropic.Anthropic()

message = client.messages.create(
    model="claude-sonnet-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello, Claude"}],
)
print(f"Request ID: {message._request_id}")
```

```typescript
const client = new Anthropic();

const message = await client.messages.create({
  model: "claude-sonnet-5",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Hello, Claude" }],
});
console.log("Request ID:", message._request_id);
```

```python
# Python (Claude Platform on AWS)
from anthropic import AnthropicAWS

client = AnthropicAWS(aws_region="us-west-2")

response = client.messages.with_raw_response.create(
    model="claude-opus-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello, Claude"}],
)
print(f"AWS request ID: {response.headers.get('x-amzn-requestid')}")
message = response.parse()
print(f"Anthropic request ID: {message._request_id}")
```

For Claude Platform on AWS request-ID examples in other languages, see [Request IDs](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws#request-ids).

## Long requests

> **Warning:** Consider using the [streaming Messages API](https://platform.claude.com/docs/en/build-with-claude/streaming) or [Message Batches API](https://platform.claude.com/docs/en/api/messages/batches/create) for long running requests, especially those over 10 minutes.

Avoid setting a large `max_tokens` value without using the streaming Messages API or Message Batches API:

- Some networks may drop idle connections after a variable period of time, which can cause the request to fail or timeout without receiving a response from Anthropic.
- Networks differ in reliability; the Message Batches API can help you manage the risk of network issues by allowing you to poll for results rather than requiring an uninterrupted network connection.

If you are building a direct API integration, you should be aware that setting a [TCP socket keep-alive](https://tldp.org/HOWTO/TCP-Keepalive-HOWTO/programming.html) can reduce the impact of idle connection timeouts on some networks.

The [Anthropic SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview) validates that your non-streaming Messages API requests are not expected to exceed a 10-minute timeout. It also sets a socket option for TCP keep-alive.

If you don't need to process events incrementally, the SDK can consume the stream for you and return the complete `Message` object, identical to what a non-streaming call returns. Use `.stream()` with `.get_final_message()` (Python) or `.finalMessage()` (TypeScript) to get the complete `Message` object without writing event-handling code:

```python
with client.messages.stream(
    max_tokens=128000,
    messages=[{"role": "user", "content": "Write a detailed analysis..."}],
    model="claude-sonnet-5",
) as stream:
    message = stream.get_final_message()
print(message.content)
```

```typescript
const stream = client.messages.stream({
  max_tokens: 128000,
  messages: [{ role: "user", content: "Write a detailed analysis..." }],
  model: "claude-sonnet-5",
});
const message = await stream.finalMessage();
console.log(message.content);
```

See [Streaming Messages](https://platform.claude.com/docs/en/build-with-claude/streaming#get-the-final-message-without-handling-events) for more details.

## Common validation errors

### Prefill not supported

Claude 4.6 and later models and [Claude Mythos Preview](https://anthropic.com/glasswing) do not support prefilling assistant messages. Sending a request with a prefilled last assistant message to any of these models returns a 400 `invalid_request_error`:

```json
{
  "type": "error",
  "error": {
    "type": "invalid_request_error",
    "message": "This model does not support assistant message prefill. The conversation must end with a user message."
  }
}
```

Use [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) on models that support it, system prompt instructions, or [`output_config.format`](https://platform.claude.com/docs/en/build-with-claude/structured-outputs#usage) instead.

### Thinking blocks cannot be modified

If thinking blocks in the request don't match what the API returned, the request can get a 400 `invalid_request_error`. The error message starts with the position of the offending block (for example, `messages.1.content.0`) and contains:

```
`thinking` or `redacted_thinking` blocks in the latest assistant message cannot be modified. These blocks must remain as they were in the original response.
```

With tool use, every `thinking` and `redacted_thinking` block from the assistant turn must be passed back exactly as received, including blocks whose `thinking` field is empty. If your application filters content blocks by type before resending, include both `thinking` and `redacted_thinking`. This is a different failure from the [prefix check](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks#prefix-check) (see "Thinking block bound to a different conversation" below); setting `prefix_mismatch_behavior` might not clear it. See [Troubleshooting thinking](https://platform.claude.com/docs/en/build-with-claude/thinking-troubleshooting#error-thinking-blocks-modified).

### Extended thinking not supported

Claude 4.7 and later models don't support extended thinking. Sending `thinking: {"type": "enabled"}` to any of these models returns a 400 `invalid_request_error`:

```
"thinking.type.enabled" is not supported for this model. Use "thinking.type.adaptive" and "output_config.effort" to control thinking behavior.
```

Use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) instead. For the parameter mapping, see [Migrating to adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking#migrating-to-adaptive-thinking).

### Adaptive thinking not supported

Models that support only extended thinking (Claude 4.5 and earlier models) reject `thinking: {"type": "adaptive"}` with a 400 `invalid_request_error`:

```
adaptive thinking is not supported on this model
```

Use `thinking: {"type": "enabled", "budget_tokens": N}` on these models; see [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for the configuration.

### Thinking cannot be disabled

On Claude Fable 5.2, [Claude Mythos 5.2](https://platform.claude.com/docs/en/models/mythos-5-2/overview), Claude Fable 5.1, Claude Mythos 5.1, Claude Fable 5, Claude Mythos 5, Claude Opus 5.5, and [Claude Mythos Preview](https://anthropic.com/glasswing), thinking is always on. Sending `thinking: {"type": "disabled"}` to any of these models returns a 400 `invalid_request_error`. On all of them except Claude Mythos Preview, the message reads:

```
"thinking.type.disabled" is not supported for this model. Use "thinking.type.adaptive" and "output_config.effort" to control thinking behavior.
```

On Claude Mythos Preview, the only one of these models that accepts extended thinking, the message instead says: Thinking defaults to adaptive mode when not specified; use "thinking.type.enabled" with "budget_tokens" for extended thinking.

**Claude Sonnet 5.5** can't set thinking to `disabled`. Use `thinking: {"type": "between_tools"}` for the lowest thinking setting, which turns off up-front thinking (the short updates the model writes between tool calls come back as thinking blocks). Sending `disabled` returns a 400 telling you to send `"thinking": {"type": "between_tools"}` instead. With `between_tools`:

- At `xhigh` or `max` [effort](https://platform.claude.com/docs/en/build-with-claude/effort), the request returns a 400: `output_config.effort 'xhigh' is not supported when thinking is disabled on this model. Use effort 'high' or below, or enable thinking.`
- Effort can't change mid-conversation: a per-message `output_config.effort` that differs from the level in effect returns a 400 naming the position of the message that set the new level.
- Sending `between_tools` to any model other than Claude Sonnet 5.5 returns a 400: `"thinking.type.between_tools" is not supported for this model.`

**Claude Haiku 5.5** accepts `thinking: {"type": "disabled"}` and holds it to the same two effort limits as `between_tools`. In these messages, "enable thinking" means adaptive thinking: omit the `thinking` field or send `thinking: {"type": "adaptive"}`. Claude Sonnet 5.5 and Claude Haiku 5.5 also reject `"enabled"` with a 400. To vary effort per turn, use adaptive thinking. For the fixes, see [Troubleshooting thinking](https://platform.claude.com/docs/en/build-with-claude/thinking-troubleshooting#error-thinking-type-between-tools).

Otherwise, omit the `thinking` parameter and the request runs with adaptive thinking. To keep thinking content out of responses without turning thinking off, set `display: "omitted"` on the thinking configuration.

### Forced tool use not supported

Claude Fable 5.2, Claude Mythos 5.2, Claude Opus 5.5, Claude Sonnet 5.5, Claude Fable 5.1, and Claude Mythos 5.1 don't support forced tool use. Sending `tool_choice: {"type": "any"}` or `tool_choice: {"type": "tool", "name": "..."}` to any of these models, including on the [token counting endpoint](https://platform.claude.com/docs/en/build-with-claude/token-counting), returns a 400 `invalid_request_error`:

```
tool_choice: type "tool" and "any" are not supported for this model.
```

`tool_choice: {"type": "auto"}` (the default) and `{"type": "none"}` are accepted. Use `auto` with [strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use) to keep tool inputs schema-valid, or [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) when you need the response itself in a fixed JSON shape.

### Computer use tool version not supported

Claude Fable 5.2, Claude Mythos 5.2, Claude Opus 5.5, Claude Sonnet 5.5, and Claude Haiku 5.5 return a 400 error for any [computer use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) tool version they don't accept. On the Claude API, that includes `computer_20251124` with its beta header; they don't accept `computer_20250124` on any platform. The `invalid_request_error` message names the rejected type (for example, `'claude-opus-5-5' does not support tool types: computer_20251124.`) and, after `Did you mean one of`, lists the tool types the model accepts. The same message appears for any Anthropic-defined tool type the requested model doesn't support. These models support computer use through the `computer_toolset_20260801` toolset: declare `{"type": "computer_toolset_20260801"}` without the beta header and update your agent loop as described in [Migrate from `computer_20251124`](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool#migrate-from-computer-20251124). On Amazon Bedrock, they also accept `computer_20251124` with the `computer-use-2025-11-24` beta header (with the InvokeModel API, send it in the `anthropic_beta` array of the request body).

### Thinking block bound to a different conversation

This 400 `invalid_request_error` means a thinking block you sent back failed the [prefix check](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks#prefix-check). Compare `system`, `tools`, and the messages before the block with what you sent when the model produced it. The error message starts with the position of the first failing block:

```
messages.{i}.content.{j}: Invalid `signature` in `thinking` block. The block is bound to a different conversation. Remove the block, or set `thinking.block_binding.prefix_mismatch_behavior` to "drop_block".
```

Resending the same history fails the same way. To continue, do one of the following:

- Send the `thinking-binding-controls-2026-08-01` beta header and set `thinking.block_binding.prefix_mismatch_behavior` to `"drop_block"`, on the retry and on every later request in that conversation. On Claude Sonnet 5.5 and Claude Haiku 5.5, `block_binding` works only with `thinking: {"type": "adaptive"}`.
- Strip the block the error names and every `thinking` and `redacted_thinking` block after it, in that message and in every later message, and leave them out of later requests.

To stop new conversations from failing, [keep the history append-only](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks#what-to-check). Sending `thinking.block_binding` without the beta header returns a 400 whose message ends in `block_binding: Extra inputs are not permitted`; add the header, turn thinking on, or remove the field.

### Outbound web identity federation disabled (Claude Platform on AWS)

If every request to Claude Platform on AWS returns `"Outbound web identity federation is disabled for your account"`, run `aws iam enable-outbound-web-identity-federation` once per AWS account. See [Enable outbound web identity federation](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws#enable-outbound-web-identity-federation) for details.
