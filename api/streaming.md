---
title: "Streaming API"
source_url: "https://platform.claude.com/docs/en/api/streaming"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "api"
---

# Streaming Messages

When creating a Message, you can set `"stream": true` to incrementally stream the response using [server-sent events](https://developer.mozilla.org/en-US/Web/API/Server-sent_events/Using_server-sent_events) (SSE). Streaming allows you to display partial results as they are generated rather than waiting for the complete response.

## SDK Streaming

The Python and TypeScript SDKs offer multiple ways of streaming, and the PHP SDK provides streaming through `createStream()`. The Python SDK allows both sync and async streams. See the documentation in each SDK for details.

### Python

```python
import anthropic

client = anthropic.Anthropic()

with client.messages.stream(
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello"}],
    model="claude-opus-5-6",
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

### TypeScript

```typescript
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

await client.messages
  .stream({
    messages: [{ role: "user", content: "Hello" }],
    model: "claude-opus-5-6",
    max_tokens: 1024,
  })
  .on("text", (text) => {
    console.log(text);
  });
```

### cURL (Raw SSE)

```bash
curl https://api.anthropic.com/v1/messages \
  -H "content-type: application/json" \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2026-10-21" \
  -d '{
    "model": "claude-opus-5-6",
    "max_tokens": 256,
    "stream": true,
    "messages": [
      {"role": "user", "content": "Hello"}
    ]
  }'
```

## Get Final Message Without Events

If you don't need to process text as it arrives, the SDKs provide a way to use streaming under the hood while returning the complete `Message` object, identical to what `.create()` returns. This is especially useful for requests with large `max_tokens` values, where the SDKs require streaming to avoid HTTP timeouts.

### Python

```python
with client.messages.stream(
    max_tokens=128000,
    messages=[{"role": "user", "content": "Write a detailed analysis of modern architecture."}],
    model="claude-opus-5-6",
) as stream:
    message = stream.get_final_message()

print(message.content[0].text)
print(f"Input tokens: {message.usage.input_tokens}")
print(f"Output tokens: {message.usage.output_tokens}")
```

### TypeScript

```typescript
const stream = client.messages.stream({
  max_tokens: 128000,
  messages: [
    {
      role: "user",
      content: "Write a detailed analysis of modern architecture.",
    },
  ],
  model: "claude-opus-5-6",
});

const message = await stream.finalMessage();
const textBlock = message.content.find((block) => block.type === "text");
if (textBlock && textBlock.type === "text") {
  console.log(textBlock.text);
}
```

### Go

```go
client := anthropic.NewClient()

stream := client.Messages.NewStreaming(context.TODO(), anthropic.MessageNewParams{
	Model:     anthropic.ModelClaudeOpus5_5,
	MaxTokens: 128000,
	Messages: []anthropic.MessageParam{
		anthropic.NewUserMessage(anthropic.NewTextBlock("Write a detailed analysis...")),
	},
})

message := anthropic.Message{}
for stream.Next() {
	event := stream.Current()
	if err := message.Accumulate(event); err != nil {
		log.Fatal(err)
	}
}
if err := stream.Err(); err != nil {
	log.Fatal(err)
}

fmt.Println(message.Content[0].Text)
```

## Event Flow

The stream emits events in a defined order:

```
message_start
  content_block_start       (for each content block)
    content_block_delta     (one or more per block)
    content_block_delta
    ...
  content_block_stop
  content_block_start       (next content block, if any)
    content_block_delta
    ...
  content_block_stop
message_delta               (top-level changes, cumulative usage)
message_stop
```

**Ping events** (`event: ping`) may appear at any point throughout the stream.

Each content block has an `index` that corresponds to its index in the final Message `content` array. Some blocks arrive whole, with no deltas: `redacted_thinking` blocks (unless you [ask for token estimates](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/blocks#showing-progress)), server tool results such as `web_search_tool_result`, and the `fallback` block at each model boundary of a [server-side fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/server-side-fallback) (a `content_block_start` and `content_block_stop` pair with no deltas in between).

Under the [`thinking-binding-controls-2026-08-01`](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks#preserved-thinking-controls) beta header, the `message_start` `Message` object also carries the `input_transformations` array. After a mid-stream server-side fallback, the final `message_delta` event carries the array again with the serving model's entries.

## Event Types

### `message_start`

Contains the initial `Message` object with an empty `content` array:

```json
event: message_start
data: {
  "type": "message_start",
  "message": {
    "id": "msg_1nZdL29xx5MUA1yADyHTEsnR8uuvGzszyY",
    "type": "message",
    "role": "assistant",
    "content": [],
    "model": "claude-opus-5-6",
    "stop_reason": null,
    "stop_sequence": null,
    "usage": {"input_tokens": 25, "output_tokens": 1}
  }
}
```

### `content_block_start`

Signals the beginning of a new content block:

```json
event: content_block_start
data: {"type": "content_block_start", "index": 0, "content_block": {"type": "text", "text": ""}}
```

### `content_block_delta`

Incremental updates to the current content block. The delta type varies by content block type.

### `content_block_stop`

Marks the end of the current content block:

```json
event: content_block_stop
data: {"type": "content_block_stop", "index": 0}
```

If the request enables Resumable Messages, which are in beta, a `content_block_stop` event can have `incomplete: true`. That block isn't part of the final `content`, so don't parse its tool input or wait for its thinking signature. See [Stream events](https://platform.claude.com/docs/en/build-with-claude/resumption-responses#stream-events) in Resumable Messages responses and streams.

### `message_delta`

Top-level message changes, including `stop_reason` and cumulative `usage`:

```json
event: message_delta
data: {
  "type": "message_delta",
  "delta": {"stop_reason": "end_turn", "stop_sequence": null},
  "usage": {"output_tokens": 15}
}
```

The `usage.output_tokens` in `message_delta` is **cumulative** -- it represents the total output tokens for the entire message, not a delta.

### `message_stop`

The stream is complete:

```json
event: message_stop
data: {"type": "message_stop"}
```

### `ping`

Keep-alive event. May appear at any point:

```json
event: ping
data: {"type": "ping"}
```

### `error`

An error occurred during streaming:

```json
event: error
data: {"type": "error", "error": {"type": "overloaded_error", "message": "Overloaded"}}
```

If you use the SDK, your code doesn't receive this event: the SDK ends the stream, and the code that reads the stream gets an error instead. The SDK doesn't retry an error in a stream. See [Handle an error in a stream](https://platform.claude.com/docs/en/api/handle-errors#handle-an-error-in-a-stream).

## Content Block Delta Types

### Text Delta

Incremental text output:

```json
{
  "type": "content_block_delta",
  "index": 0,
  "delta": { "type": "text_delta", "text": "ello frien" }
}
```

### Input JSON Delta (Tool Use)

Partial JSON strings for tool input. Accumulate these until `content_block_stop`, then parse the complete JSON. Use a partial JSON parsing library or SDK helpers for real-time display.

```json
{
  "type": "content_block_delta",
  "index": 1,
  "delta": {
    "type": "input_json_delta",
    "partial_json": "{\"location\": \"San Fra"
  }
}
```

By default, the API buffers each key and value in `input` until it is complete, so there may be delays between streaming events while the model generates a value. Once a complete key and value exist, they are emitted as multiple `content_block_delta` events with chunked partial JSON. In the Python and TypeScript SDKs, the streaming helpers also give you access to the parsed `input` incrementally.

The input of a [strict tool call](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use#streaming-strict-tool-calls) might arrive all at once at the end of the call. The `tool_use` block can also stay open, with no `content_block_stop` event. No block follows an open block. Run tool calls only when the stop reason is `tool_use`.

### Thinking Delta (Extended Thinking)

Incremental thinking content when extended thinking is enabled:

```json
{
  "type": "content_block_delta",
  "index": 0,
  "delta": {
    "type": "thinking_delta",
    "thinking": "I need to find the GCD of 1071 and 462 using the Euclidean algorithm.\n\n1071 = 2 x 462 + 147"
  }
}
```

The [thinking display setting](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration#display-values) determines what text the thinking deltas carry:

- `"omitted"`: No text. This is the default on Claude 4.7 and later models and Claude Mythos Preview.
- `"summarized"`: A summary of Claude's reasoning. Depending on the model, it streams while Claude thinks or [arrives after the reasoning ends](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/blocks#summaries-that-dont-stream).
- `"updates"` (beta): Only the [progress updates](https://platform.claude.com/docs/en/build-with-claude/thinking/progress-updates) that some models write between tool calls.
- `"titles"` (beta): Short [thinking titles](https://platform.claude.com/docs/en/build-with-claude/thinking/titles) that say what Claude is working on, at most one in each delta.

With `"omitted"` or `"updates"`, a thinking block that holds reasoning still streams at least one `thinking_delta` with an empty `thinking` string, then its signature. A block that has text can also start with empty deltas.

### Signature Delta

Sent before `content_block_stop` for thinking blocks. Contains a cryptographic signature for the thinking content:

```json
{
  "type": "content_block_delta",
  "index": 0,
  "delta": {
    "type": "signature_delta",
    "signature": "EqQBCgIYAhIM1gbcDa9GJwZA2b3hGgxBdjrkzLoky3dl1pkiMOYds..."
  }
}
```

## Streaming with Tool Use

Tool use blocks appear in the stream with `content_block_start` (type `tool_use`) followed by `input_json_delta` events.

### Fine-grained Tool Streaming

Tool use supports fine-grained streaming for parameter values. Enable it per tool with `eager_input_streaming`.

```python
with client.messages.stream(
    model="claude-opus-5-6",
    max_tokens=1024,
    tools=tools,
    messages=[{"role": "user", "content": "What's the weather in SF and NYC?"}],
) as stream:
    for event in stream:
        if event.type == "content_block_start" and event.content_block.type == "tool_use":
            print(f"\nTool call: {event.content_block.name}")
        elif event.type == "content_block_delta" and event.delta.type == "input_json_delta":
            print(event.delta.partial_json, end="", flush=True)
```

```typescript
const stream = client.messages.stream({
  model: "claude-opus-5-6",
  max_tokens: 1024,
  tools,
  messages: [{ role: "user", content: "What's the weather in SF and NYC?" }],
});

for await (const event of stream) {
  if (
    event.type === "content_block_start" &&
    event.content_block.type === "tool_use"
  ) {
    console.log(`\nTool call: ${event.content_block.name}`);
  } else if (
    event.type === "content_block_delta" &&
    event.delta.type === "input_json_delta"
  ) {
    process.stdout.write(event.delta.partial_json);
  }
}
```

## Streaming with Extended Thinking

When streaming with extended thinking enabled, thinking content arrives via `thinking_delta` events followed by a `signature_delta` before the thinking block closes. Text output follows in subsequent content blocks.

The `display: "summarized"` setting streams a condensed summary of Claude's reasoning rather than the full chain of thought.

```python
with client.messages.stream(
    model="claude-opus-5-6",
    max_tokens=20000,
    thinking={"type": "adaptive", "display": "summarized"},
    messages=[{"role": "user", "content": "What is the GCD of 1071 and 462?"}],
) as stream:
    for event in stream:
        if event.type == "content_block_delta":
            if event.delta.type == "thinking_delta":
                print(event.delta.thinking, end="", flush=True)
            elif event.delta.type == "text_delta":
                print(event.delta.text, end="", flush=True)
```

```typescript
const stream = client.messages.stream({
  model: "claude-opus-5-6",
  max_tokens: 20000,
  thinking: { type: "adaptive", display: "summarized" },
  messages: [{ role: "user", content: "What is the GCD of 1071 and 462?" }],
});

for await (const event of stream) {
  if (event.type === "content_block_delta") {
    if (event.delta.type === "thinking_delta") {
      process.stdout.write(event.delta.thinking);
    } else if (event.delta.type === "text_delta") {
      process.stdout.write(event.delta.text);
    }
  }
}
```

## Streaming with Web Search

Server tool use blocks (`server_tool_use`) and results (`web_search_tool_result`) appear as content blocks within the stream. Usage information includes a `server_tool_use.web_search_requests` count.

```python
with client.messages.stream(
    model="claude-opus-5-6",
    max_tokens=1024,
    tools=[{"type": "web_search_20260209", "name": "web_search", "max_uses": 5}],
    messages=[{"role": "user", "content": "What is the latest news about AI safety?"}],
) as stream:
    for event in stream:
        if event.type == "content_block_start":
            if hasattr(event.content_block, "type"):
                if event.content_block.type == "server_tool_use":
                    print(f"[Searching: {event.content_block.name}]")
                elif event.content_block.type == "web_search_tool_result":
                    print("[Search results received]")
        elif event.type == "content_block_delta" and event.delta.type == "text_delta":
            print(event.delta.text, end="", flush=True)
```

## Error Recovery

Streaming responses may be interrupted by network errors, timeouts, or server issues. Recovery strategies differ by model.

### Claude 4.5 and Earlier

For Claude 4.5 models and earlier, you can recover a streaming request that was interrupted because of network issues, timeouts, or other errors by resuming from where the stream was interrupted:

1. **Capture the partial response:** Save all content that was successfully received before the error occurred.
2. **Construct a continuation request:** Create a new API request that includes the partial assistant response as the beginning of a new assistant message (prefilling).
3. **Resume streaming:** Continue receiving the rest of the response from where it was interrupted.

```python
# Capture partial response during streaming
partial_response = ""
try:
    with client.messages.stream(
        model="claude-sonnet-4-5-20250929",
        max_tokens=4096,
        messages=[{"role": "user", "content": "Write a detailed essay about renewable energy."}],
    ) as stream:
        for text in stream.text_stream:
            partial_response += text
            print(text, end="", flush=True)
except Exception:
    # Resume with partial assistant message
    messages = [
        {"role": "user", "content": "Write a detailed essay about renewable energy."},
        {"role": "assistant", "content": partial_response},
    ]
    with client.messages.stream(
        model="claude-sonnet-4-5-20250929",
        max_tokens=4096,
        messages=messages,
    ) as stream:
        for text in stream.text_stream:
            print(text, end="", flush=True)
```

### Claude 4.6 and Later

For Claude 4.6 and later models, the same capture-and-resume strategy applies, but step 2 changes: instead of placing the partial response in an assistant message, add a user message that instructs the model to continue from where it left off.

1. **Capture the partial response:** Save all content that was successfully received before the error occurred.
2. **Construct a continuation request:** Create a new API request with a user message containing the partial response and an instruction to continue, for example: "Your previous response was interrupted and ended with [previous_response]. Continue from where you left off."
3. **Resume streaming:** Continue receiving the rest of the response from where it was interrupted.

```python
# After a stream interruption, send a continuation request
messages = [
    {"role": "user", "content": "Write a detailed essay about renewable energy."},
    {"role": "assistant", "content": partial_text_received},
    {"role": "user", "content": "Your previous response was interrupted. Continue from where you left off."}
]

with client.messages.stream(
    model="claude-opus-5-6",
    max_tokens=remaining_tokens,
    messages=messages,
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

### Recovery Best Practices

- Use SDK built-in message accumulation and error handling when available.
- Handle multiple content types (text, tool_use, thinking) in your event processing.
- Tool use and extended thinking blocks **cannot** be partially recovered -- resume from the most recent complete text block.
- Track accumulated text separately from tool use blocks for clean recovery.
- If a stream with [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) or strict tools is interrupted, don't continue from the partial output. Discard it and send the request again.

### If the Request Enables Resumable Messages

Resumable Messages are in beta. If the request enables them, two cases have their own steps:

- **The stream reaches `max_tokens` or the server timeout:** The stream ends with a stop reason. If the `message_delta` event has a resumption token, [resume the stream](https://platform.claude.com/docs/en/build-with-claude/resumption-responses#stream-events). To learn when the server timeout ends in a `timeout_error` instead, see [Server timeout](https://platform.claude.com/docs/en/build-with-claude/resumption-requests#server-timeout).
- **The stream fails on a request that sent a resumption token:** Send that request again with the same token. See [A resuming request fails or never returns](https://platform.claude.com/docs/en/build-with-claude/resumption-troubleshooting#a-resuming-request-fails-or-never-returns).

## Best Practices

- **Use SDK helpers** (`.stream()`, `.text_stream`) rather than parsing raw SSE events when possible.
- **Handle all delta types**: text_delta, input_json_delta, thinking_delta, and signature_delta.
- **Flush output**: Use `flush=True` (Python) or `process.stdout.write` (Node.js) for real-time display.
- **Use streaming for large outputs**: SDKs may require streaming to avoid HTTP timeouts for large `max_tokens` values.
- **Process `message_delta` for usage**: The cumulative `output_tokens` count is only available in the `message_delta` event.
- **Handle ping events**: Simply ignore them; they are keep-alive signals.
- **Handle unknown event types gracefully**: New event types may be added per the versioning policy.

## Availability

Message streaming is available on every model and on all platforms (Claude API, Amazon Bedrock, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed and Google managed), and Microsoft Foundry). Amazon Bedrock's `bedrock-runtime` endpoint does not stream plain server-sent events.

## Next steps

- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons): handle each `stop_reason` value once a stream completes.
- [Fine-grained tool streaming](https://platform.claude.com/docs/en/agents-and-tools/tool-use/fine-grained-tool-streaming): stream tool input JSON without server-side buffering for lower latency.
- [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking): stream thinking output with `thinking_delta` and `signature_delta` events.
- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing): process large volumes of requests asynchronously when you don't need real-time responses.
