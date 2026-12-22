---
title: "Effort Parameter"
source_url: "https://platform.claude.com/docs/en/docs/build-with-claude/effort"
source_type: "web-extracted"
fetched_at: "2026-12-22T00:00:00Z"
category: "api"
---

# Effort Parameter

This feature is eligible for Zero Data Retention (ZDR). When your organization has a ZDR arrangement, data sent through this feature is not stored after the API response is returned.

The effort parameter lets you control how many tokens Claude spends when responding to requests. You can trade off between response thoroughness and token efficiency with a single model. The effort parameter is available on all supported models with no beta header required.

**API support:** in the Messages API, set `output_config.effort` on the request; with no value, the model's default level applies. In Managed Agents, set `effort` on the agent's model object or in a session's model override; with no value, Managed Agents fills in the model's default.

> **Tip:** To learn how effort interacts with thinking, see "Thinking and effort" on the live Thinking page. Where adaptive thinking is available, effort is the recommended way to control thinking depth.

## Supported Models

The effort parameter is supported by Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1, Claude Mythos 5.1, Claude Fable 5, Claude Mythos 5, Claude Mythos Preview, Claude Opus 5.6, Claude Opus 5.5, Claude Opus 5, Claude Sonnet 5.6, Claude Sonnet 5.5, Claude Sonnet 5, Claude Haiku 5.5, Claude Opus 4.8, Claude Opus 4.7, Claude Opus 4.6, Claude Sonnet 4.6, and Claude Opus 4.5. It is available on all supported platforms and is eligible for zero data retention (excluding Covered Models) and HIPAA readiness.

For Claude Opus 4.6 and Sonnet 4.6, effort replaces `budget_tokens` as the recommended way to control thinking depth. Combine effort with adaptive thinking (`thinking: {type: "adaptive"}`) for the best experience; `budget_tokens` is deprecated there.

## How Effort Works

Higher effort levels spend more tokens for more capability; lower levels give up some capability for faster, cheaper responses. Claude Opus 5.6, Claude Opus 5.5, Claude Sonnet 5.6, and Claude Haiku 5.5 default to `medium`; every other model that supports effort defaults to `high`. You can raise the effort level to `max` for the absolute highest capability, or lower it to be more conservative with token usage, optimizing for speed and cost while accepting some reduction in capability.

Setting `effort` to the model's default (`"medium"` on Claude Opus 5.6, Claude Opus 5.5, Claude Sonnet 5.6, and Claude Haiku 5.5, `"high"` on other models) produces exactly the same behavior as omitting the `effort` parameter entirely.

The effort parameter affects **all tokens** in the response, including:

- Text responses and explanations
- Tool calls and function arguments
- Thinking (when active)

Because effort applies to every output token, it works with or without thinking. Lower effort also means fewer and terser tool calls.

### Effort Levels

| Level    | Description                                                                                                                                                                                                             | Typical use case                                                                           |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `max`    | Absolute maximum capability with no constraints on token spending other than the output token limit. Available on Claude 4.7 and later models, plus Claude Mythos Preview, Claude Opus 4.6, and Claude Sonnet 4.6.| Tasks requiring the deepest possible reasoning and most thorough analysis                  |
| `xhigh`  | Extended capability for long-horizon work. Available on Claude 4.7 and later models (Mythos Preview, Opus 4.6, and Sonnet 4.6 support `max` but not `xhigh`). | Long-running agentic and coding tasks (over 30 minutes) with token budgets in the millions |
| `high`   | Spends as many tokens as the task needs for excellent results. The default on every model that supports effort except Opus 5.6, Opus 5.5, Sonnet 5.6, and Haiku 5.5.| Complex reasoning, difficult coding problems, agentic tasks                                |
| `medium` | Balanced approach with moderate token savings. The default on Claude Opus 5.6, Opus 5.5, Sonnet 5.6, and Haiku 5.5.| Agentic tasks that require a balance of speed, cost, and performance                       |
| `low`    | Most efficient. Significant token savings with some capability reduction.                                                                                                                                               | Simpler tasks that need the best speed and lowest costs, such as subagents                 |

Effort is a behavioral signal, not a strict token budget. At lower effort levels, Claude still thinks on sufficiently difficult problems, but thinks less than it would at higher effort levels for the same problem.

The per-model recommendations that follow override this table where they differ.

### Recommended Effort Levels for Claude Fable 5.2 and Mythos 5.2

For demanding reasoning and long-horizon agentic work. Supports all five effort levels; the API default is `high`. Adaptive thinking is always on, so effort is your main control for thinking depth, latency, and cost. Start with `high`: most of the capability gain is already present there. Step up to `xhigh` for your hardest long-running coding and agentic work where you've measured a gain; step down to `medium` or `low` where evals show quality holds. Reserve `max` for measuring the model's ceiling; it runs slower and costs more than `xhigh`, often for only a small gain. Run an effort sweep on your own evals rather than carrying settings over from Fable 5.1. At `high` and above, set a large `max_tokens` (a hard limit on total output, thinking plus response text). Effort barely changes reply length, so use your prompt to change length and tone. The same applies to Mythos 5.2. On supported platforms, these models also support changing effort mid-conversation with a per-message `output_config`, which preserves the prompt cache.

### Recommended Effort Levels for Claude Opus 5.6

For long-running agentic coding and knowledge work. Supports all five effort levels. **Start with `medium`, the default.** Set it explicitly, and then test other levels on your own tasks. Use `low` where quality holds; use a higher level where the gain in quality is worth the cost. Adaptive thinking is always on, so effort is your main control for how much the model thinks and what a request costs. To change the level mid-conversation and keep the prompt cache, use per-message effort on supported platforms.

Thinking counts toward `max_tokens` even when its content isn't returned, so leave room for it. For agentic coding, set the limit to 128,000 tokens, the model's maximum. For other work at `xhigh` or `max` effort, start at 64,000. With limits this large, stream the response.

If you're moving from an earlier model:

- **Retest your effort level.** A level doesn't produce the same amount of thinking as on Claude Opus 5.5. The default is also one level lower than on Claude Opus 5 and earlier Opus models.
- **If you run with thinking off, omit the `thinking` field.** Sending `thinking: {"type": "disabled"}` returns a 400 error at every effort level.

See also: Prompting Claude Opus 5.6 (calibrate effort).

### Recommended Effort Levels for Claude Sonnet 5.6

The best combination of speed and intelligence. Supports all five effort levels. **Start with `medium`, the default.** Set it explicitly, and then test other levels on your own tasks. At `low`, the model uses fewer tokens but checks its work less. If `medium` isn't enough, try `high` and `xhigh` before `max`, which can use many more tokens for no gain. Adaptive thinking is always on, so effort is your main control for how much the model thinks and what a request costs. To change the level mid-conversation and keep the prompt cache, use per-message effort on supported platforms.

Thinking counts toward `max_tokens`, so leave room for it. The model can reach that limit before it answers, especially at `max` effort. If it does, lower the effort level or raise the limit, up to 128,000 tokens. With a large limit, stream the response.

If you're moving from an earlier model:

- **Retest your effort level.** The levels' calibration is different from Claude Sonnet 5.5's. The default is also one level lower than on earlier Sonnet models that support effort.
- **If you run with thinking off, omit the `thinking` field and start with `low` effort.** A thinking type of `"disabled"` or `"between_tools"` returns a 400 error at every effort level. For the full steps, see the Claude Sonnet 5.6 migration guide (turn off up-front thinking).

See also: Prompting Claude Sonnet 5.6 (calibrate effort).

### Recommended Effort Levels for Claude Opus 5.5

For long-running agentic coding and knowledge work. Supports all five effort levels, and **`medium` is the default** (Opus 5 and earlier Opus models default to `high`, so a request that omits `effort` runs one level lower on Opus 5.5). Adaptive thinking is always on and can't be turned off: requests that set `thinking: {"type": "disabled"}` return a 400 error at every effort level, so effort is the primary control for reasoning and cost. Run an effort sweep on your own evals rather than carrying settings over. At `xhigh` or `max`, set a large `max_tokens`. Supports per-message effort changes (which preserve the prompt cache).

### Recommended Effort Levels for Claude Sonnet 5.5

The best combination of speed and intelligence. Supports all five effort levels; `high` is the default on the Claude API. Its levels are calibrated differently from Claude Sonnet 5, so run a fresh effort sweep rather than carrying over settings. Start with `high` unless your workload is agentic or latency-sensitive: for agentic coding and multistep tool use, start with `medium` for well-specified tasks and move to `high` for harder or longer ones; for chat and other latency-sensitive work, start with `medium` or `low`. Use `xhigh` or `max` only where evals show a gain. Thinking counts toward `max_tokens` even when thinking content isn't returned; for agentic coding, set `max_tokens` to 128,000 (the model's maximum) and stream the response. To respond without thinking first, send `thinking: {"type": "between_tools"}` (not `"disabled"`); it works at `low`, `medium`, and `high` effort and returns a 400 error at `xhigh` or `max`. With `between_tools`, effort can't change mid-conversation (a per-message `output_config.effort` at a different level returns a 400 error); use adaptive thinking to vary effort per turn. Supports per-message effort on supported platforms.

### Recommended Effort Levels for Claude Haiku 5.5

For high-volume, latency-sensitive tasks such as classification, extraction, and routing. Supports all five effort levels; **`medium` is the default**. Start with `medium` for most work, including agentic coding. Use `low` (cheapest and fastest) for chat, short tool tasks, and simple high-volume requests; in long agent prompts the model is more likely to skip a search, stop early, or skip a check at `low`. Use `high` for knowledge work, longer agent tasks, and strict instruction following. Use `xhigh` or `max` only where evals show a gain, and compare with Sonnet 5.6 on performance, cost, and speed. Thinking is on by default and counts toward `max_tokens`. To get less thinking, lower effort; you can also send `thinking: {"type": "disabled"}` at `high` effort or below (400 error at `xhigh` or `max`, where you should omit `thinking` or use adaptive). With `thinking: {"type": "disabled"}`, effort can't change mid-conversation (400 error); use adaptive thinking to vary effort per turn.

### Recommended Effort Levels for Claude Fable 5.1 and Mythos 5.1

Supports all five effort levels. Start with `high`, the default. Step up to `xhigh` or `max` for the most capability-sensitive agentic and coding work, and step down to `medium` or `low` for routine or latency-sensitive work once evals show quality holds. At `high` and above, set a large `max_tokens`. Supports per-message effort changes.

### Recommended Effort Levels for Claude Sonnet 5

Claude Sonnet 5 defaults to `high` effort on the Claude API and Claude Code.

- **High effort (default):** Suitable for complex reasoning, coding, and agentic tasks where quality matters more than speed or cost.
- **Xhigh effort:** For the hardest coding and agentic tasks.
- **Medium effort:** Cost-saving step-down from the default. Comparable to Claude Sonnet 4.6 at high effort.
- **Low effort:** For high-volume or latency-sensitive workloads. Suitable for chat and non-coding use cases where faster turnaround is prioritized.
- **Max effort:** For tasks requiring the absolute highest capability with no constraints on token spending.

### Recommended Effort Levels for Sonnet 4.6

Sonnet 4.6 defaults to `high` effort. Set effort explicitly to avoid unexpected latency:

- **Medium effort** (recommended default): Best balance of speed, cost, and performance for most applications. Suitable for agentic coding, tool-heavy workflows, and code generation.
- **Low effort:** For high-volume or latency-sensitive workloads. Suitable for chat and non-coding use cases where faster turnaround is prioritized.
- **High effort:** For complex reasoning and tasks where quality matters more than speed or cost.
- **Max effort:** For tasks requiring the absolute highest capability with no constraints on token spending.

### Recommended Effort Levels for Claude Opus 4.7

**Start with `xhigh` for coding and agentic use cases**, and use `high` as the minimum for most intelligence-sensitive workloads. Step down to `medium` for cost-sensitive workloads, or up to `max` only when your evals show measurable headroom at `xhigh`.

The API default is `high`. To use `xhigh`, set `effort` explicitly; the value you pass overrides the default.

| Effort   | Guidance for Claude Opus 4.7                                                                                                                                                                                               |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `low`    | Efficient, but best for short, scoped tasks. Pair `low` with explicit checklists if your task has multiple sections.                                                                                                       |
| `medium` | The drop-in for the average workflow where you want good results while reducing costs.                                                                                                                                     |
| `high`   | Advanced use cases that still need a balance of intelligence and token consumption. This is often the sweet spot balancing quality and token efficiency.                                                                   |
| `xhigh`  | The recommended starting point for coding and agentic work, and for exploratory tasks like repeated tool calling, detailed web search, and knowledge-base search. Expect meaningfully higher token usage than `high`.      |
| `max`    | Reserve for genuinely frontier problems. On most workloads `max` adds significant cost for relatively small quality gains, and on some structured-output or less intelligence-sensitive tasks it can lead to overthinking. |

Claude Opus 4.7 also respects effort levels more strictly than Claude Opus 4.6, especially at `low` and `medium`. At lower effort levels, the model scopes its work to what was asked rather than going above and beyond. If you observe shallow reasoning on complex problems with Claude Opus 4.7, raise effort rather than prompting around it. If you must keep effort low for latency, add targeted guidance like "This task involves multi-step reasoning. Think carefully before responding."

When running Claude Opus 4.7 at `xhigh` or `max` effort, set a large `max_tokens` so the model has room to think and act across subagents and tool calls. Starting at 64k tokens and tuning from there is a reasonable default.

### Recommended Effort Levels for Claude Opus 4.8

The guidance for Claude Opus 4.7 also applies to Claude Opus 4.8. **Start with `xhigh` for coding and agentic use cases**, use `high` for most other intelligence-sensitive workloads, and step down to `medium` or `low` only when you've measured that the lower level holds quality on your evals.

The API default is `high`. Set `effort` explicitly to use a different level; the value you pass overrides the default.

When running Claude Opus 4.8 at `xhigh` or `max` effort, set a large `max_tokens` so the model has room to think and act across subagents and tool calls. Starting at 64k tokens and tuning from there is a reasonable default.

### Recommended Effort Levels for Claude Opus 5

Claude Opus 5 supports all five effort levels and defaults to `high` (the API default). **Start with `high`, the default**, and adjust based on your evals: step up to `xhigh` for demanding coding and agentic work, or to `max` when a task justifies unconstrained token spending, and use `low` and `medium` liberally as your primary control for token cost and response time wherever your evals show quality holds. If you carried effort settings over from an earlier model, run a fresh effort sweep on your evals rather than reusing them.

Effort controls thinking volume, not visible response length: on Claude Opus 5, changing effort does not reliably shorten responses, so prompt for length instead.

On Claude Opus 5, thinking cannot be disabled at `xhigh` or `max` effort: requests that set `thinking: {"type": "disabled"}` at those levels return a 400 error.

When running Claude Opus 5 at `xhigh` or `max` effort, set a large `max_tokens` so the model has room to think and act across subagents and tool calls. Starting at 64k tokens and tuning from there is a reasonable default. Opus 5 also supports per-message effort changes on supported platforms.

### Recommended Effort Levels for Claude Fable 5

Effort is the primary control for trading off intelligence, latency, and cost on Claude Fable 5. **Start with `high`, the default, for most tasks**, use `xhigh` for the most capability-sensitive workloads, and step down to `medium` or `low` for routine work. Lower effort settings on Claude Fable 5 still perform well and often exceed `xhigh` performance on prior models. At `high` and `xhigh`, set a large `max_tokens`: it is a hard limit on total output, thinking plus response text.

Reduce effort if a task completes but takes longer than necessary, or if you want a faster, more interactive working style. The same recommendations apply to Claude Mythos 5. For fuller guidance, see the prompting guide for Claude Fable 5.

## Basic Usage

**cURL:**

```bash
curl https://api.anthropic.com/v1/messages \
    --header "x-api-key: $ANTHROPIC_API_KEY" \
    --header "anthropic-version: 2026-10-21" \
    --header "content-type: application/json" \
    --data '{
        "model": "claude-opus-5-6",
        "max_tokens": 4096,
        "messages": [{
            "role": "user",
            "content": "Analyze the trade-offs between microservices and monolithic architectures"
        }],
        "output_config": {
            "effort": "medium"
        }
    }'
```

**Python:**

```python
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=4096,
    messages=[
        {
            "role": "user",
            "content": "Analyze the trade-offs between microservices and monolithic architectures",
        }
    ],
    output_config={"effort": "medium"},
)

print(response.content[0].text)
```

**TypeScript:**

```typescript
const client = new Anthropic();

const response = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 4096,
  messages: [
    {
      role: "user",
      content:
        "Analyze the trade-offs between microservices and monolithic architectures",
    },
  ],
  output_config: {
    effort: "medium",
  },
});

const textBlock = response.content.find(
  (block): block is Anthropic.TextBlock => block.type === "text",
);
console.log(textBlock?.text);
```

**Go:**

```go
client := anthropic.NewClient()

response, err := client.Messages.New(context.TODO(), anthropic.MessageNewParams{
	Model:     anthropic.ModelClaudeOpus5_6,
	MaxTokens: 4096,
	Messages: []anthropic.MessageParam{
		anthropic.NewUserMessage(anthropic.NewTextBlock("Analyze the trade-offs between microservices and monolithic architectures")),
	},
	OutputConfig: anthropic.OutputConfigParam{
		Effort: anthropic.OutputConfigEffortMedium,
	},
})
if err != nil {
	log.Fatal(err)
}
fmt.Println(response.Content[0].Text)
```

## Effort with Tool Use

When using tools, the effort parameter affects both the explanations around tool calls and the tool calls themselves. Lower effort levels tend to:

- Combine multiple operations into fewer tool calls
- Make fewer tool calls
- Proceed directly to action without preamble
- Use terse confirmation messages after completion

Higher effort levels might:

- Make more tool calls
- Explain the plan before taking action
- Provide detailed summaries of changes
- Include more comprehensive code comments

## Effort with Thinking

The `thinking` parameter controls whether Claude thinks in thinking blocks before answering; the `effort` parameter controls how much work Claude puts into the whole response, which in adaptive mode includes how often and how deeply it thinks. Don't pass `adaptive` as an `effort` value: `adaptive` is a thinking mode, not an effort level.

At higher effort levels, Claude thinks more readily and at greater length. In a tool-use loop, follow-up requests that only process tool results can still skip thinking at any level. At lower levels, Claude can skip thinking entirely for simpler problems. Effort works with or without thinking.

Per-model behavior (see the live per-model thinking configuration table for the authority):

- **Claude Fable 5.x and Mythos 5.x** use adaptive thinking, which is always on. `thinking: {type: "disabled"}` is rejected.
- **Claude Opus 5.6** has adaptive thinking always on; if you run with thinking off, omit the `thinking` field, since `thinking: {"type": "disabled"}` returns a 400 error at every effort level.
- **Claude Sonnet 5.6** has adaptive thinking always on; `thinking: {"type": "disabled"}` or `{"type": "between_tools"}` returns a 400 error at every effort level.
- **Claude Opus 5.5** has adaptive thinking always on; disabling returns a 400 error at every effort level. **Claude Opus 5** cannot disable thinking at `xhigh` or `max` effort (400 error).
- **Claude Haiku 5.5** has thinking on by default; `thinking: {"type": "disabled"}` works at `high` effort or below and returns a 400 error at `xhigh`/`max`.
- **Claude Sonnet 5.5** can run without up-front thinking via `thinking: {"type": "between_tools"}` at `low`, `medium`, and `high`.
- **Claude Mythos Preview** uses adaptive thinking by default; `thinking: {type: "disabled"}` is rejected.
- **Claude Opus 4.8 and Opus 4.7** use adaptive thinking (`thinking: {type: "adaptive"}`); manual `budget_tokens` returns a 400 error. Without `thinking: {type: "adaptive"}`, requests run without thinking.
- **Claude Sonnet 5** uses adaptive thinking on by default; manual `budget_tokens` returns a 400 error; pass `thinking: {type: "disabled"}` to turn it off.
- **Claude Opus 4.6 and Sonnet 4.6** use adaptive thinking with effort; `budget_tokens` is still accepted but deprecated.
- **Claude Opus 4.5** is the only extended-thinking-only model that supports effort; it works alongside `budget_tokens`: set the effort level for your task, then set the thinking token budget based on how much reasoning depth the task needs. Opus 4.5 is deprecated on Anthropic-operated platforms (see Model deprecations); partner-operated platforms set their own schedules.

## Change Effort Mid-Conversation

You can run later turns of a conversation at a different effort level in two ways. A **per-message effort** change (beta on supported platforms; a `system` message in `messages` sets a new level) keeps the prompt cache. A **new top-level value on the next request** can invalidate all or part of the prompt cache, because top-level effort shapes the rendered prompt. If you rely on prompt caching across a long session and your model doesn't support per-message effort, pick an effort level at the start and keep it constant.

## Best Practices

1. **Set effort explicitly:** The API defaults to `high` (`medium` on Claude Opus 5.6, Claude Opus 5.5, Claude Sonnet 5.6, and Claude Haiku 5.5), but the right starting point depends on your model and workload.
2. **Use low for speed-sensitive or simple tasks:** When latency matters or tasks are straightforward, low effort can significantly reduce response times and costs.
3. **Test your use case:** The impact of effort levels varies by task type. Evaluate performance on your specific use cases before deploying.
4. **Consider dynamic effort:** Adjust effort based on task complexity. Simple queries might warrant low effort, whereas agentic coding and complex reasoning benefit from high effort. See the next item before varying it within one conversation.
5. **Hold top-level effort constant within cached conversations:** Changing the top-level effort value between requests can invalidate all or part of the prompt cache, so vary it across workloads rather than within a conversation that relies on cache hits. On models that support it, use a per-message effort change instead, which preserves the cache.
