---
title: "Web Search Tool"
source_url: "https://platform.claude.com/docs/en/docs/agents-and-tools/tool-use/web-search-tool"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "api"
---

# Web Search Tool

**API support**: On the Messages API, add a `web_search` tool to the request's `tools`; settings such as `max_uses`, domain lists and `user_location` go on that tool. On Managed Agents, web search is on by default in the agent toolset, without `max_uses`, `citations` or `cache_control` (domain lists and `user_location` go on the toolset's `web_search` entry; see Domain Filtering and Localization below).

The web search tool gives Claude direct access to real-time web content, allowing it to answer questions with up-to-date information beyond its knowledge cutoff. The response includes citations for sources drawn from search results.

With `web_search_20260209` and later versions, Claude can write and run code that filters the search results before they reach the context window (**dynamic filtering**), keeping only relevant information. Dynamic filtering is available with Claude 4.6 and later models and Claude Mythos Preview.

Three versions of the web search tool are available:

- `web_search_20250305`: basic web search
- `web_search_20260209`: adds dynamic filtering
- `web_search_20260318`: adds response inclusion control for agentic workflows

The examples on this page use `web_search_20250305` for basic search and `web_search_20260318` for dynamic filtering.

For Claude Mythos Preview, web search is supported on the Claude API, Claude Models on Google Cloud (Google managed), and Microsoft Foundry.

For web search's Zero Data Retention eligibility and the related `allowed_callers` configuration, see the server tools documentation.

## Supported Models

Web search is available on every model. The live page's supported-model list: Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, Mythos 5, Mythos Preview, Opus 5.6, Opus 5.5, Opus 5, Sonnet 5.6, Sonnet 5.5, Sonnet 5, Haiku 5.5, Haiku 4.5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 4.6, Opus 4.5. For model support, the live page now points to the Tool reference.

To check whether a model accepts web search before you send a request, read its `capabilities.server_tools.web_search.supported` value from the Models API.

## How Web Search Works

When you add the web search tool to your API request:

1. Claude determines when to search based on the prompt.
2. The API runs the searches and provides Claude with the results. This process can repeat multiple times throughout a single request.
3. At the end of its turn, Claude provides a final response with cited sources.

### When Claude Searches

Claude searches when the request depends on information that is current, changing, or outside its training data:

- Recent events, news, or announcements
- Current prices, rates, scores, or statistics
- Information about specific organizations, people, or products that might have changed
- Explicit requests to search or look something up

Claude answers directly without searching when the request draws on stable knowledge:

- Established facts, math, science fundamentals, or coding concepts
- Creative writing or brainstorming
- Analysis of content already provided in the conversation
- Conversational turns and greetings

Triggering is steerable through your system prompt: you can encourage Claude to search more readily or to prefer answering directly. To enforce a limit, use `max_uses` to cap the number of searches in a turn.

### Dynamic Filtering

With basic web search, every search result is loaded into Claude's context window, and much of that content can be irrelevant to the request. With `web_search_20260209` or later, Claude instead writes and runs code that filters the results first, so only relevant content reaches the context window. This reduces token use on search-heavy requests.

Dynamic filtering runs web search from inside code execution: on `web_search_20260209` and later, the tool's `allowed_callers` field defaults to `["code_execution_20260120"]`, and when dynamic filtering runs, the API provisions the code execution it needs for the request automatically. You don't need to add the code execution tool to `tools` yourself. There are no additional charges for code execution calls made this way beyond the standard token costs.

To call web search directly, without dynamic filtering, set `allowed_callers: ["direct"]`. Models that don't support programmatic tool calling require this setting. Without it, the API returns a 400 error that tells you to set it.

The web search tool (with and without dynamic filtering) is available on the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Microsoft Foundry. On Microsoft Foundry, deployments hosted on Azure support only the basic web search tool (`web_search_20250305`, without dynamic filtering); deployments hosted on Anthropic support all versions. On Claude Models on Google Cloud (Google managed), only the basic web search tool is available.

Zero Data Retention and HIPAA readiness: `web_search_20260209` and later versions are not eligible for Legacy ZDR, EFS ZDR, or HIPAA readiness by default because they use dynamic filtering. To turn off dynamic filtering, set `"allowed_callers": ["direct"]` on the tool (see ZDR and allowed_callers in the Server tools guide).

## Usage

> **Note:** Web search is enabled for your organization unless an administrator has disabled it in the Claude Console (Settings > Capabilities), where they can also restrict which domains it searches. If it's disabled, a Messages API request that includes the tool fails with a 400 `invalid_request_error` that says web search is not enabled, rather than an error code inside a search result. For how your organization's web search settings apply in Claude Managed Agents sessions, see Restrict web search and web fetch domains.

### Basic Web Search

**cURL:**

```bash
curl https://api.anthropic.com/v1/messages \
    --header "x-api-key: $ANTHROPIC_API_KEY" \
    --header "anthropic-version: 2026-10-21" \
    --header "content-type: application/json" \
    --data '{
        "model": "claude-opus-5-6",
        "max_tokens": 1024,
        "messages": [
            {
                "role": "user",
                "content": "What is the weather in NYC?"
            }
        ],
        "tools": [{
            "type": "web_search_20250305",
            "name": "web_search",
            "max_uses": 5
        }]
    }'
```

**Python:**

```python
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content": "What's the weather in NYC?"}],
    tools=[{"type": "web_search_20250305", "name": "web_search", "max_uses": 5}],
)
print(response)
```

**TypeScript:**

```typescript
const client = new Anthropic();

const response = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 1024,
  messages: [
    {
      role: "user",
      content: "What's the weather in NYC?",
    },
  ],
  tools: [
    {
      type: "web_search_20250305",
      name: "web_search",
      max_uses: 5,
    },
  ],
});

console.log(response);
```

### Dynamic Filtering Example

```python
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=4096,
    messages=[
        {
            "role": "user",
            "content": "Search for the current prices of AAPL and GOOGL, then calculate which has a better P/E ratio.",
        }
    ],
    tools=[{"type": "web_search_20260318", "name": "web_search"}],
)
print(response)
```

## Tool Definition

The web search tool supports the following parameters:

```json
{
  "type": "web_search_20250305",
  "name": "web_search",
  "max_uses": 5,
  "allowed_domains": ["example.com", "trusteddomain.org"],
  "blocked_domains": ["untrustedsource.com"],
  "user_location": {
    "type": "approximate",
    "city": "San Francisco",
    "region": "California",
    "country": "US",
    "timezone": "America/Los_Angeles"
  }
}
```

All web search tool versions accept `allowed_callers`, which controls whether Claude calls web search directly or from code execution. On `web_search_20260209` and later it defaults to `["code_execution_20260120"]` instead of `["direct"]`. `web_search_20260318` and later also accept `response_inclusion`.

### Max Uses

The `max_uses` parameter limits the number of searches in a single turn. Single-fact queries typically use 1-3 searches; comparative or multi-entity research can use 10 or more.

Failed searches count against the limit. If Claude calls web search directly more times than allowed, the `web_search_tool_result` is an error with the `max_uses_exceeded` error code. If Claude calls web search from code execution more times than allowed, the code execution run ends with an error.

A turn can span several requests: a request continues a turn when it resumes after `pause_turn` or when its last message contains only `tool_result` blocks. Searches from earlier requests in that turn count against the limit, unless Claude ran them from code execution through dynamic filtering.

If you resume a turn with a resumption token, `max_uses` applies to each request, not to the whole turn. The turn can then make more than `max_uses` calls. For Resumable Messages, which are in beta, see [Controlling spend](https://platform.claude.com/docs/en/build-with-claude/resumption-pricing#controlling-spend) in Resumable Messages pricing.

### Domain Filtering

Provide `allowed_domains` or `blocked_domains`, not both. If a request includes both, the API returns a 400 error. Entries are bare domains with an optional path, for example `example.com` or `example.com/blog`, without a scheme. For the full domain filtering rules, see Domain filtering in the Server tools guide. On Claude Managed Agents, set these fields (and `user_location`) on the `web_search` entry of the agent toolset.

### Localization

The `user_location` parameter allows you to localize search results based on a user's location. Provide at least one of `city`, `region`, `country`, or `timezone`.

- `type`: The type of location (must be `approximate`)
- `city`: The city name
- `region`: The region or state
- `country`: The two-letter ISO 3166-1 alpha-2 country code. The API rejects unsupported country codes with a 400 error.
- `timezone`: The IANA timezone ID

### Response Inclusion

Requires `web_search_20260318` or later. The `response_inclusion` parameter controls how search result blocks appear in the API response when the result was consumed by a completed code execution call in the same turn. Set `"response_inclusion": "excluded"` to drop those nested `server_tool_use` and result block pairs entirely from the response, for agentic workflows that don't need the raw search content. Token usage is unaffected, because Claude reads the code's output rather than these blocks. The default is `"full"`. Results from direct calls, or from code execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

```json
{
  "tools": [
    {
      "type": "web_search_20260318",
      "name": "web_search",
      "response_inclusion": "excluded"
    }
  ]
}
```

## Response

Example response structure:

```json
{
  "role": "assistant",
  "content": [
    {
      "type": "text",
      "text": "I'll search for when Claude Shannon was born."
    },
    {
      "type": "server_tool_use",
      "id": "srvtoolu_01WYG3ziw53XMcoyKL4XcZmE",
      "name": "web_search",
      "input": {
        "query": "claude shannon birth date"
      }
    },
    {
      "type": "web_search_tool_result",
      "tool_use_id": "srvtoolu_01WYG3ziw53XMcoyKL4XcZmE",
      "content": [
        {
          "type": "web_search_result",
          "url": "https://en.wikipedia.org/wiki/Claude_Shannon",
          "title": "Claude Shannon - Wikipedia",
          "encrypted_content": "EqgfCioIARgBIiQ3YTAwMjY1Mi1mZjM5LTQ1NGUtODgxNC1kNjNjNTk1ZWI3Y...",
          "page_age": "April 30, 2025"
        }
      ]
    },
    {
      "text": "Based on the search results, ",
      "type": "text"
    },
    {
      "text": "Claude Shannon was born on April 30, 1916, in Petoskey, Michigan",
      "type": "text",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://en.wikipedia.org/wiki/Claude_Shannon",
          "title": "Claude Shannon - Wikipedia",
          "encrypted_index": "Eo8BCioIAhgBIiQyYjQ0OWJmZi1lNm..",
          "cited_text": "Claude Elwood Shannon (April 30, 1916 - February 24, 2001) was an American mathematician, electrical engineer, computer scientist, cryptographer and i..."
        }
      ]
    }
  ],
  "id": "msg_a930390d3a",
  "usage": {
    "input_tokens": 6039,
    "output_tokens": 931,
    "server_tool_use": {
      "web_search_requests": 1
    }
  },
  "stop_reason": "end_turn"
}
```

When a search runs through dynamic filtering, the response also contains the code execution tool's result blocks, and each nested `server_tool_use` and `web_search_tool_result` pair carries a `caller` field identifying the code execution call that made it.

### Search Results

Search results include:

- `url`: The URL of the source page
- `title`: The title of the source page
- `page_age`: When the site was last updated
- `encrypted_content`: Encrypted content that you must pass back in multi-turn conversations

To continue a conversation that contains search results, send the assistant's content blocks back exactly as you received them, including each result's `encrypted_content`. The API decrypts that content in later requests to restore the search results in Claude's context. If `encrypted_content` is missing or modified, the request fails with a 400 validation error.

### Citations

Citations are always enabled for web search, and each `web_search_result_location` includes:

- `url`: The URL of the cited source
- `title`: The title of the cited source
- `encrypted_index`: A reference that must be passed back for multi-turn conversations
- `cited_text`: Up to 150 characters of the cited content

The web search citation fields `cited_text`, `title`, and `url` do not count toward input or output token usage.

When displaying API outputs directly to end users, citations must be included to the original source. If you modify API outputs, including by reprocessing or combining them with your own material, display citations as appropriate based on consultation with your legal team.

### Errors

When the web search tool encounters an error (such as hitting rate limits), the Claude API still returns a 200 (success) response. The error is represented within the response body:

```json
{
  "type": "web_search_tool_result",
  "tool_use_id": "srvtoolu_a93jad",
  "content": {
    "type": "web_search_tool_result_error",
    "error_code": "max_uses_exceeded"
  }
}
```

On an error, `content` is a single error object rather than a list of result blocks. A search that succeeds but matches no results returns an empty `content` list, not an error.

Possible error codes:

- `too_many_requests`: Rate limit exceeded
- `invalid_tool_input`: Invalid search query parameter
- `max_uses_exceeded`: Maximum web search tool uses exceeded
- `query_too_long`: Query exceeds maximum length
- `request_too_large`: The search request is too large, typically because of a long domain filter list
- `unavailable`: An internal error occurred

### `pause_turn` Stop Reason

The API can pause a long-running search turn and return `stop_reason: "pause_turn"`. To continue, send the paused assistant message back unchanged in a new request.

If Claude calls web search and one of your client tools in the same group of parallel tool calls, the API returns `stop_reason: "tool_use"` instead and does not run the search yet. To continue, return the client tool results, and the API runs the search in the next request (see "Mixing server tools and client tools in one turn" and "The server-side loop and pause_turn" in the Server tools guide).

If the request enables Resumable Messages, which are in beta, continue a `pause_turn` response with its resumption token. A continuation request that enables Resumable Messages and has no token can return a 400 error. For the steps, see [Server tools](https://platform.claude.com/docs/en/build-with-claude/resumption-special-cases#server-tools) in Resumable Messages with other features.

## Prompt Caching

For caching tool definitions across turns, see the tool use with prompt caching documentation.

## Streaming

With streaming enabled, you receive search events as part of the stream: a `server_tool_use` content block starts, the search query streams as `input_json_delta` events, there is a pause while the search runs, then a `web_search_tool_result` block arrives, followed by Claude's response with citations.

## Batch Requests

You can include the web search tool in the Messages Batches API. Web search tool calls through the Messages Batches API are priced the same as those in regular Messages API requests.

To protect shared capacity, the Batches API throttles web search requests per organization, so large batches with many searches might take longer to complete. You can see your organization's web search rate limit on the Rate limits page in the Claude Console. To request a higher limit, contact sales from that page.

## Usage and Pricing

Web search usage is charged in addition to token usage and reported in `usage.server_tool_use.web_search_requests`. On the Claude API, web search costs **$10 USD per 1,000 searches**, plus standard token costs for search-generated content. Search results count as input tokens, both while Claude keeps searching within a turn and in later conversation turns.

Each web search counts as one use, regardless of the number of results returned. A web search that fails with an error is not billed.
