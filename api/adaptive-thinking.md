---
title: "Adaptive Thinking"
source_url: "https://platform.claude.com/docs/en/docs/build-with-claude/adaptive-thinking"
source_type: "web-extracted"
fetched_at: "2026-12-22T00:00:00Z"
category: "api"
---

# Adaptive Thinking

> **Live page note (2026-12-22):** the live page is titled "Adaptive thinking" again (URL `build-with-claude/thinking/adaptive`) and was rewritten as a short guide: when to adjust adaptive thinking, what it does, setting effort, steering from the prompt, checking `thinking_tokens`, best practices, considerations, and an availability table. Turning thinking on, `display`, streaming, encryption and per-model defaults live on the "Thinking" overview and "Thinking configuration" reference pages. Sections here on models, display, encryption, caching and pricing are retained from earlier versions of the page; the intro, steering, best-practice, consideration and availability sections reflect the live page.

Claude's thinking is adaptive: the model evaluates each request and determines whether to think and how much. Adaptive thinking is the recommended way to use extended thinking on current models (Claude Fable 5.x, Mythos 5.x, Opus 5.6, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5.6, Sonnet 5.5, Sonnet 5, Sonnet 4.6, and Haiku 5.5), and the only thinking mode on Claude Fable 5.x and Claude Mythos 5.x. Instead of manually setting a thinking token budget, adaptive thinking lets Claude dynamically determine when and how much to use extended thinking based on the complexity of each request. Per-model defaults and restrictions are listed under [Supported models](#supported-models).

You set no token budget, so hard requests get the reasoning they need and routine ones stay fast. It suits traffic that mixes both, and agent work where the need changes from step to step.

> **Tip:** Adaptive thinking can drive better performance than extended thinking with a fixed `budget_tokens` for many workloads, especially bimodal tasks and long-horizon agentic workflows. No beta header is required.
>
> If your workload requires predictable latency or precise control over thinking costs, extended thinking with `budget_tokens` is still functional on Claude Opus 4.6 and Claude Sonnet 4.6 but is deprecated and no longer recommended.

## Supported Models

Adaptive thinking is supported on (live page `supportedModels`): `claude-fable-5-2`, `claude-mythos-5-2`, `claude-fable-5-1`, `claude-mythos-5-1`, `claude-fable-5`, `claude-mythos-5`, `claude-mythos-preview`, `claude-opus-5-6`, `claude-opus-5-5`, `claude-opus-5`, `claude-sonnet-5-6`, `claude-sonnet-5-5`, `claude-sonnet-5`, `claude-haiku-5-5`, `claude-opus-4-8`, `claude-opus-4-7`, `claude-opus-4-6`, and `claude-sonnet-4-6`. Models numbered 4.7 and higher reject manual `thinking: {type: "enabled"}` with a 400 error; Claude Opus 5.6, Claude Opus 5.5, Claude Sonnet 5.6, and Claude Haiku 5.5 default to `medium` effort (other models default to `high`). On Claude Opus 5.6 and Claude Sonnet 5.6, adaptive thinking is always on (per the effort page, `thinking: {"type": "disabled"}` returns a 400 error at every effort level, as does `"between_tools"` on Sonnet 5.6). The per-model list below was written before the 5.1/5.2/5.5/5.6 releases and was not re-extracted for them (see the live Thinking configuration reference for each model's default).

- Claude Fable 5.2 (`claude-fable-5-2`), Claude Fable 5.1, Claude Fable 5 (`claude-fable-5`), Claude Mythos 5.x and Claude Mythos 5 (`claude-mythos-5`), adaptive thinking is always on; `thinking: {type: "disabled"}` is not supported. Neither model is available under [zero data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#model-specific-data-retention-requirements).
- Claude Mythos Preview (`claude-mythos-preview`), adaptive thinking is the default; `thinking: {type: "disabled"}` is not supported, and manual `{type: "enabled", budget_tokens: N}` is still accepted.
- Claude Opus 4.8 (`claude-opus-4-8`), adaptive thinking is the only supported thinking mode. Thinking is off unless you explicitly set `thinking: {type: "adaptive"}`; manual `thinking: {type: "enabled"}` is rejected with a 400 error.
- Claude Opus 4.7 (`claude-opus-4-7`), adaptive thinking is the only supported thinking mode. Thinking is off unless you explicitly set `thinking: {type: "adaptive"}`; manual `thinking: {type: "enabled"}` is rejected with a 400 error.
- Claude Opus 4.6 (`claude-opus-4-6`), adaptive thinking is off unless you explicitly set `thinking: {type: "adaptive"}`; manual `{type: "enabled", budget_tokens: N}` is still accepted but deprecated.
- Claude Sonnet 5 (`claude-sonnet-5`), adaptive thinking is on by default; pass `thinking: {type: "disabled"}` to turn it off. Manual `{type: "enabled"}` is rejected with a 400 error.
- Claude Sonnet 4.6 (`claude-sonnet-4-6`), adaptive thinking is off unless you explicitly set `thinking: {type: "adaptive"}`; manual `{type: "enabled", budget_tokens: N}` is still accepted but deprecated.

> **Warning:** `thinking.type: "enabled"` and `budget_tokens` are **deprecated** on Opus 4.6 and Sonnet 4.6 and will be removed in a future model release. Use `thinking.type: "adaptive"` with the `effort` parameter instead. Existing `budget_tokens` configurations are still functional but no longer recommended; plan to migrate.
>
> Older models (Sonnet 4.5, Opus 4.5, etc.) do not support adaptive thinking and require `thinking.type: "enabled"` with `budget_tokens`.

## How Adaptive Thinking Works

In adaptive mode, thinking is optional for the model. Claude evaluates the complexity of each request and determines whether and how much to use extended thinking. At the default effort level (`high`), Claude almost always thinks. At lower effort levels, Claude may skip thinking for simpler problems.

With adaptive thinking, Claude weighs how complex the input is and whether reasoning would improve the answer. A factual question can get no thinking block at all, and a multistep problem gets a long one. In one test at the default effort, a question about a capital city took 0–6 thinking tokens; a pricing problem with two options took 90–163.

Adaptive thinking starts over for every request. In a tool loop, Claude can think before the first call, after any result, or not at all, so your code has to handle responses with and without thinking blocks.

**When to adjust adaptive thinking:** when you see long reasoning on requests that don't need it, get a fast, shallow answer to a request that needed care, have a conversation where only some turns are hard, or call a model that answers without thinking unless you ask. By default, Claude thinks as much as the request and the model's default effort call for; keep that until your own tests show too much or too little thinking. Use per-message effort when the right depth changes partway through a cached conversation.

Adaptive thinking also automatically enables interleaved thinking. This means Claude can think between tool calls, making it especially effective for agentic workflows.

## How to Use Adaptive Thinking

Set `thinking.type` to `"adaptive"` in your API request. The same request then works on models that think by default and on models that think only when asked (the live examples use `claude-opus-5-6` with `anthropic-version: 2026-10-21`):

```python
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-4-8",
    max_tokens=16000,
    thinking={"type": "adaptive"},
    messages=[
        {
            "role": "user",
            "content": "Explain why the sum of two even numbers is always even.",
        }
    ],
)

for block in response.content:
    if block.type == "thinking":
        print(f"\nThinking: {block.thinking}")
    elif block.type == "text":
        print(f"\nResponse: {block.text}")
```

```typescript
const client = new Anthropic();

const response = await client.messages.create({
  model: "claude-opus-4-8",
  max_tokens: 16000,
  thinking: {
    type: "adaptive",
  },
  messages: [
    {
      role: "user",
      content: "Explain why the sum of two even numbers is always even.",
    },
  ],
});

for (const block of response.content) {
  if (block.type === "thinking") {
    console.log(`\nThinking: ${block.thinking}`);
  } else if (block.type === "text") {
    console.log(`\nResponse: ${block.text}`);
  }
}
```

## Effort Parameter

Effort is the primary steering lever for thinking. The primary control over whether Claude thinks is the `effort` parameter, which acts as soft guidance for how often and how deeply Claude uses thinking. If you want Claude to think less often, lower the effort level before reaching for prompt-based steering. Each level sets a different default:

| Effort level                                               | Thinking behavior                                                                                |
| :--------------------------------------------------------- | :----------------------------------------------------------------------------------------------- |
| `max`                                                      | Claude thinks the most readily and at the greatest depth, with no constraint on thinking length. |
| `xhigh`                                                    | Claude thinks more readily and at greater depth than at `high`, suited to extended exploration.  |
| `high` (default on most models)                            | Claude thinks on most requests that benefit from it. Provides deep reasoning on complex tasks.   |
| `medium` (default on Claude Opus 5.6, Opus 5.5, Sonnet 5.6, and Haiku 5.5) | Claude uses moderate thinking. Might skip thinking for simple queries.                           |
| `low`                                                      | Claude minimizes thinking. Skips thinking for simple tasks where speed matters most.             |

At every level, Claude determines for each request whether to think. In a tool-use loop, the first request after new user input typically carries most of the reasoning, and follow-up requests that only process tool results can skip thinking, including at `xhigh` and `max`. Thinking per request also tends to decrease as a conversation grows longer. No level guarantees a thinking block on every request. Effort is set at `output_config.effort`, not inside the `thinking` object, and level availability varies by model (the effort page is the authority).

```python
response = client.messages.create(
    model="claude-opus-4-8",
    max_tokens=16000,
    thinking={"type": "adaptive"},
    output_config={"effort": "medium"},
    messages=[{"role": "user", "content": "What is the capital of France?"}],
)
```

## Streaming with Adaptive Thinking

Adaptive thinking works seamlessly with streaming. Thinking blocks are streamed via `thinking_delta` events just like manual thinking mode:

```python
client = anthropic.Anthropic()

with client.messages.stream(
    model="claude-opus-4-8",
    max_tokens=16000,
    thinking={"type": "adaptive"},
    messages=[
        {
            "role": "user",
            "content": "What is the greatest common divisor of 1071 and 462?",
        }
    ],
) as stream:
    for event in stream:
        if event.type == "content_block_start":
            print(f"\nStarting {event.content_block.type} block...")
        elif event.type == "content_block_delta":
            if event.delta.type == "thinking_delta":
                print(event.delta.thinking, end="", flush=True)
            elif event.delta.type == "text_delta":
                print(event.delta.text, end="", flush=True)
```

## Adaptive vs Manual vs Disabled Thinking

| Mode         | Config                                          | Availability                                                                                                                                                                          | When to use                                                                          |
| :----------- | :---------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------- |
| **Adaptive** | `thinking: {type: "adaptive"}`                  | Claude Fable 5 (always on), Claude Mythos 5 (always on), Claude Mythos Preview (default), Claude Opus 4.8 (only mode), Opus 4.7 (only mode), Opus 4.6, Sonnet 5 (default), Sonnet 4.6 | Claude determines when and how much to use extended thinking. Use `effort` to guide. |
| **Manual**   | `thinking: {type: "enabled", budget_tokens: N}` | All models except Claude Fable 5, Claude Mythos 5, Claude Sonnet 5, Claude Opus 4.8, and Claude Opus 4.7 (rejected with a 400 error). Deprecated on Opus 4.6 and Sonnet 4.6.          | When you need precise control over thinking token spend.                             |
| **Disabled** | `thinking: {type: "disabled"}`                  | All models except Claude Fable 5, Claude Mythos 5, and Claude Mythos Preview. On Claude Sonnet 5, pass `{type: "disabled"}` explicitly (omitting `thinking` defaults to adaptive).    | When you don't need extended thinking and want the lowest latency.                   |

**Interleaved thinking availability by mode:**

- **Adaptive mode:** Interleaved thinking is automatically enabled on Claude Fable 5, Claude Mythos 5, Claude Mythos Preview, Claude Opus 4.8, Claude Opus 4.7, Opus 4.6, Sonnet 5, and Sonnet 4.6. On Claude Fable 5, Claude Mythos 5, Mythos Preview, Claude Opus 4.8, and Opus 4.7, inter-tool reasoning always lives inside thinking blocks.
- **Manual mode on Sonnet 4.6:** Interleaved thinking works through the `interleaved-thinking-2025-05-14` beta header.
- **Manual mode on Opus 4.6:** Interleaved thinking is not available. If your agentic workflow requires thinking between tool calls on Opus 4.6, use adaptive mode.

## Working with Thinking Blocks

### Summarized Thinking

With extended thinking enabled, the Messages API for Claude 4 models returns a summary of Claude's full thinking process. Summarized thinking provides the full intelligence benefits of extended thinking, while preventing misuse. This is the default behavior on Claude 4 models when the `display` field on the thinking configuration is unset or set to `"summarized"`. On Claude Fable 5, Claude Mythos 5, Claude Sonnet 5, Claude Opus 4.8, Claude Opus 4.7, and Claude Mythos Preview, `display` defaults to `"omitted"` instead, so you must set `display: "summarized"` explicitly to receive summarized thinking.

Important considerations for summarized thinking:

- You're charged for the full thinking tokens generated by the original request, not the summary tokens.
- The billed output token count will **not match** the count of tokens you see in the response.
- On Claude 4 models, the first few lines of thinking output are more verbose, providing detailed reasoning that's particularly helpful for prompt engineering purposes. Claude Mythos Preview summarizes from the first token, so its thinking blocks do not show this verbose preamble.
- Summarization preserves the key ideas of Claude's thinking process with minimal added latency, enabling a streamable user experience.

### Controlling Thinking Display

The `display` field on the thinking configuration controls how thinking content is returned in API responses:

- `"summarized"`: Thinking blocks contain summarized thinking text. This is the default on Claude Opus 4.6, Claude Sonnet 4.6, and earlier Claude 4 models.
- `"omitted"`: Thinking blocks are returned with an empty `thinking` field. The `signature` field still carries the encrypted full thinking for multi-turn continuity. This is the default on Claude Fable 5, Claude Mythos 5, Claude Sonnet 5, Claude Opus 4.8, Claude Opus 4.7, and Claude Mythos Preview.

Setting `display: "omitted"` is useful when your application doesn't surface thinking content to users. The primary benefit is **faster time-to-first-text-token when streaming**.

To receive summarized thinking text on models where the default is `"omitted"`, set `thinking.display` to `"summarized"` explicitly:

```python
thinking = {
    "type": "adaptive",
    "display": "summarized",
}
```

For omitted thinking, use:

```python
thinking = {"type": "adaptive", "display": "omitted"}
```

### Thinking Encryption

Full thinking content is encrypted and returned in the `signature` field. This field is used to verify that thinking blocks were generated by Claude when passed back to the API.

Important considerations:

- It is only strictly necessary to send back thinking blocks when using tools with extended thinking. Otherwise you can omit thinking blocks from previous turns.
- `signature` values are significantly longer in Claude 4 models than in previous models.
- The `signature` field is an opaque field and should not be interpreted or parsed.
- `signature` values are compatible across platforms (Claude APIs, Amazon Bedrock, and Google Cloud).

### Thinking Output on Claude Fable 5 and Claude Mythos 5

On Claude Fable 5 and Claude Mythos 5, the raw chain of thought is never returned. The thinking blocks you receive are regular `thinking` blocks, not `redacted_thinking`. The `thinking.display` setting works the same as on other models:

- `"summarized"` returns a readable summary of the reasoning.
- `"omitted"` (the default on these models) still includes `thinking` blocks in responses, but their `thinking` field is an empty string.

When continuing a conversation on the same model, pass each thinking block back to the API exactly as received, including blocks whose `thinking` field is empty.

On Claude Fable 5, a request that attempts to elicit the model's internal reasoning as part of the response text can be refused with `stop_details.category: "reasoning_extraction"`.

## Important Considerations

### Validation Changes (Turn Validation)

Assistant turns don't need to start with a thinking block. Models using a legacy manual thinking budget enforce that the final assistant turn of a thinking-enabled request starts with one. In multi-turn applications you can pass back assistant turns that Claude produced without thinking, resume a conversation that used a different thinking configuration without rewriting its history, and use history assembled from mixed sources. When you do have thinking blocks, pass them back unmodified, particularly during tool use. A turn where Claude skips thinking contains no thinking block, so don't build application logic that assumes every assistant turn starts with one.

### Prompt Caching

Consecutive requests that keep the same thinking configuration and effort level preserve prompt caching. The resolved effort value is rendered into the prompt, so changing it between requests can invalidate cache breakpoints (for example, changing effort from `medium` to `low` on Claude Opus 5.5 turns a full cache read into a cache creation with zero reads). So can switching between `adaptive` and `enabled`/`disabled` thinking modes, or changing the legacy `budget_tokens`. Setting `effort` explicitly to the model's default is equivalent to omitting it and does not break the cache.

Practical consequence: pick a thinking configuration and a top-level effort level for each conversation and keep them. If some turns need more or less thinking, use a per-message effort change (beta, on models that support it) or per-message prompt steering; both leave earlier cache breakpoints intact.

### Tuning Thinking Behavior

Whether Claude thinks on a given turn is promptable. Effort sets the overall posture; use the two levers in this order: (1) set the effort level that matches your workload's default balance of quality and latency, then (2) add prompt guidance only if triggering still doesn't match your needs.

> **Note:** To get less thinking on Claude Sonnet 5.5, Claude Haiku 5.5, and Claude Fable 5.2, lower the effort level. In Anthropic's testing, asking Sonnet 5.5 in the system prompt to think less didn't reliably reduce its thinking, telling Haiku 5.5 to answer directly didn't stop it from thinking, and an instruction to answer directly didn't stop Fable 5.2 from thinking at `medium` effort and above.

**System prompt guidance** shifts Claude's thinking threshold for every request in the conversation:

```
Extended thinking adds latency and should only be used when it
will meaningfully improve answer quality, typically for problems
that require multistep reasoning. When in doubt, respond directly.
```

To encourage thinking instead:

```
This task involves multistep reasoning. Think carefully before responding.
```

On Claude Fable 5.2, Claude Sonnet 5.5, and Claude Haiku 5.5, a prompt doesn't reliably reduce thinking; lower effort instead.

**Model-specific notes (live page):**

- When you ask for only a number at `low` or `medium` effort, Claude Opus 5.6 occasionally skips steps and miscalculates. To prevent that, have the model work out calculations (see Prompting Claude Opus 5.6, "quick calculations").
- On Claude Sonnet 5.6, asking for a direct answer can cause mistakes in multistep calculations. To reduce that model's thinking, start the conversation with the system prompt text from its prompting guide (Prompting Claude Sonnet 5.6, "migrate from thinking off").

Steering effectiveness can be sensitive to exact wording; if one phrasing doesn't work, try a more direct variant.

**Per-message steering:** appending `"Please think hard before responding."` to a user message encourages Claude to think on that turn; `"Answer directly without deliberating."` discourages it. This is useful when only some requests warrant extended reasoning (for example, an agent harness can append the encouraging phrase on planning steps without touching the system prompt). On Claude Haiku 5.5 and Claude Fable 5.2 the discouraging phrase doesn't reliably reduce thinking; where your platform supports it, use a per-message effort change (beta) instead, which also keeps the prompt cache.

**Verify steering on your workload:** treat prompt-based steering like any prompt change. Compare how often thinking triggers, output token usage, latency, and answer quality with and without the guidance. Steering Claude to think less often might reduce quality on tasks that benefit from reasoning; lowering effort is usually the better first lever because it is a calibrated control.

### Best Practices (live page)

- **Measure before you ship:** Run the same requests with and without a change. Compare how often Claude thinks, output tokens, latency, and answer quality.
- **Prefer effort to wording:** Effort levels are calibrated, and prompts are sensitive to exact words. If one phrasing has no effect, use a more direct one. Asking for less thinking can lower quality on tasks that need it.
- **Leave room in the output limit:** At `high` effort and higher, Claude is more likely to use all of `max_tokens`.
- **Expect less thinking in long conversations:** Thinking for each request tends to drop as a conversation grows, so steer a late, hard turn from the prompt.

### Fixed Budgets and Forced Tool Calls

- **Fixed budgets:** Adaptive thinking takes no `budget_tokens`. To move code that sets one, follow the Extended thinking migration guide.
- **Forced tool calls:** When `tool_choice` forces a call, the response starts with the call and has no thinking. Some models reject forced tool use.

### Cost Control

You don't set a thinking token budget. Two controls bound cost:

- `max_tokens` is a hard cap on total output for the request, thinking and response text combined. In a tool-use loop, each request in the turn has its own `max_tokens`, so it doesn't bound the whole turn's spend.
- `effort` is soft guidance on how much of that output Claude allocates to thinking; it doesn't guarantee a token count.

Because thinking counts toward `max_tokens`, set it high enough to leave room for both reasoning and the answer. At `high` effort and above, Claude is more likely to exhaust the budget. If you see `stop_reason: "max_tokens"`, either raise `max_tokens` (if the truncated responses needed the reasoning) or lower the effort level (if they were over-thought).

### Pricing

The thinking process incurs charges for:

- Tokens used during thinking (output tokens)
- Thinking blocks from prior assistant turns that remain in context, per the model's preservation default: all turns on keep-all models, only the last turn elsewhere (input tokens)
- Standard text output tokens

When using summarized thinking, the billed output token count will **not** match the visible token count in the response. You are billed for the full thinking process, not the thinking content visible in the response.

When thinking is active, the API automatically includes a specialized system prompt to support this feature. What you're billed for is the same regardless of the `display` setting (`"summarized"` or `"omitted"`); only what you see changes, and no charge applies for summary generation.

To see how many billed output tokens were spent on internal reasoning, read `usage.output_tokens_details.thinking_tokens` in the response:

```json
{
  "usage": {
    "input_tokens": 25,
    "output_tokens": 348,
    "output_tokens_details": {
      "thinking_tokens": 312
    }
  }
}
```

`output_tokens` remains the inclusive, authoritative total used for billing; `output_tokens_details` is a read-only breakdown for observability, always less than or equal to `output_tokens`. When streaming, this breakdown appears only on the final `message_delta` event.

## Availability

Adaptive thinking is available on select models and eligible for zero data retention (restrictions apply to Covered Models) and HIPAA readiness. Applicable endpoint: `/v1/messages`.

- **Messages API:** On by default. `thinking: {"type": "disabled"}` turns it off on models that accept that value. Where it is off by default, set `thinking` to `adaptive`. For each model's default, see Thinking configuration.
- **Managed Agents:** Always on.

| Platform | Models (Messages API) |
| :-- | :-- |
| Claude API | Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, Mythos 5, Mythos Preview, Opus 5.6, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5.6, Sonnet 5.5, Sonnet 5, Sonnet 4.6, Haiku 5.5 (same list for Managed Agents) |
| Amazon Bedrock | Fable 5.1, Mythos 5.1, Fable 5, Mythos 5, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Sonnet 5.5, Sonnet 5, Haiku 5.5 |
| Amazon Bedrock (bedrock-runtime) | Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, Opus 5.6, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5.6, Sonnet 5.5, Sonnet 5, Sonnet 4.6, Haiku 5.5 |
| Claude Platform on AWS | Fable 5.2, Fable 5.1, Fable 5, Opus 5.6, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5.6, Sonnet 5.5, Sonnet 5, Sonnet 4.6, Haiku 5.5 (also Managed Agents) |
| Claude Models on Google Cloud (Anthropic managed) | Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, Mythos 5, Opus 5.6, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5.6, Sonnet 5.5, Sonnet 5, Sonnet 4.6, Haiku 5.5 (also Managed Agents) |
| Claude Models on Google Cloud (Google managed), Microsoft Foundry (hosted on Anthropic) | Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, Mythos 5, Opus 5.6, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5.6, Sonnet 5.5, Sonnet 5, Sonnet 4.6, Haiku 5.5 |
| Microsoft Foundry (hosted on Azure) | Opus 5.5, Opus 5, Opus 4.8, Sonnet 5.6, Sonnet 5.5, Sonnet 5, Haiku 5.5 |
