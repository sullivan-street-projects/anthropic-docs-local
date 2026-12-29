---
title: "Claude Code MCP Servers"
source_url: "https://code.claude.com/docs/en/mcp"
source_type: "manual"
fetched_at: "2026-12-29T00:00:00Z"
category: "claude-code"
---

# MCP (Model Context Protocol) in Claude Code

MCP is an open standard for AI-tool integrations, enabling Claude to connect to hundreds of external tools and data sources. MCP servers give Claude Code access to your tools, databases, and APIs. Connect a server when you find yourself copying data into chat from another tool. For a first server, see the [MCP quickstart](https://code.claude.com/docs/en/mcp-quickstart); this page is the full reference.

## What You Can Do with MCP

With MCP servers connected, you can ask Claude Code to:

- **Implement features from issue trackers**: "Add the feature described in JIRA issue ENG-4521 and create a PR on GitHub."
- **Analyze monitoring data**: "Check Sentry and Statsig to check the usage of the feature described in ENG-4521."
- **Query databases**: "Find emails of 10 random users who used feature ENG-4521, based on our PostgreSQL database."
- **Integrate designs**: "Update our standard email template based on the new Figma designs that were posted in Slack."
- **Automate workflows**: "Create Gmail drafts inviting these 10 users to a feedback session about the new feature."
- **React to external events**: An MCP server can act as a channel that pushes messages into your session, so Claude reacts to Telegram messages, Discord chats, or webhook events while you're away.

## Find and Build MCP Servers

Browse reviewed connectors in the [Anthropic Directory](https://claude.ai/directory). Directory connectors use the same MCP infrastructure as Claude Code, so you can add any remote server listed there with `claude mcp add`.

> **Warning:** Verify you trust each server before connecting it. Servers that fetch external content can expose you to prompt injection risk.

To build your own server, see the [MCP server guide](https://modelcontextprotocol.io/docs/develop/build-server) for protocol fundamentals and the [Claude connector building docs](https://claude.com/docs/connectors/building) for authentication, testing, and Directory submission. You can also have Claude scaffold a server with the official `mcp-server-dev` plugin:

```
/plugin install mcp-server-dev@claude-plugins-official
/mcp-server-dev:build-mcp-server
```

If the install reports `Marketplace "claude-plugins-official" not found`, run `/plugin marketplace add anthropics/claude-plugins-official`; if it reports the plugin not found, run `/plugin marketplace update claude-plugins-official`, then retry.

## Available MCP Server Categories

| Category           | Examples                              |
| ------------------ | ------------------------------------- |
| Code & Development | GitHub, GitLab, Sentry                |
| Data & Databases   | PostgreSQL, MongoDB, Airtable, Notion |
| Communication      | Slack, Gmail, Twilio                  |
| Project Management | Jira, Asana, Linear                   |
| Monitoring         | Datadog, New Relic, Prometheus        |
| Cloud              | AWS, GCP, Azure                       |
| APIs               | Stripe, PayPal, Shopify               |

## Installing MCP Servers

### Option 1: Remote HTTP Server (Recommended)

```bash
# Basic syntax
claude mcp add --transport http <name> <url>

# Real example: Connect to Notion
claude mcp add --transport http notion https://mcp.notion.com/mcp

# Example with Bearer token
claude mcp add --transport http secure-api https://api.example.com/mcp \
  --header "Authorization: Bearer your-token"
```

In `.mcp.json`, `~/.claude.json`, or `claude mcp add-json`, `type` accepts `streamable-http` as an alias for `http` (the MCP specification name). A JSON entry that has a `url` but no `type` is a configuration error: Claude Code reads an entry with no `type` as stdio, skips it, and reports `MCP server "<name>" has a "url" but no "type"; add "type": "http" (or "sse" / "ws")`. Only an SDK host application (Agent SDK app, desktop app) can register an in-process `"type": "sdk"` server; Claude Code skips such an entry in config files. In `--output-format stream-json` runs, a skipped `--mcp-config` entry is also reported in the `system/init` event's `mcp_server_errors` field.

### Option 2: Remote SSE Server (Deprecated)

SSE is deprecated; use HTTP where available. For SSE-only services, the same `claude mcp add --transport http <name> <url>` command works: Claude Code tries HTTP first and switches to SSE when the server doesn't accept it (automatic switch requires v2.1.265+). On earlier versions, or to force SSE:

```bash
claude mcp add --transport sse asana https://mcp.asana.com/sse
claude mcp add --transport sse private-api https://api.company.com/sse \
  --header "X-API-Key: your-key-here"
```

### Option 3: Local Stdio Server

```bash
# Basic syntax
claude mcp add [options] <name> -- <command> [args...]

# Real example: Add Airtable server
claude mcp add --env AIRTABLE_API_KEY=YOUR_KEY --transport stdio airtable \
  -- npx -y airtable-mcp-server
```

Claude Code sets `CLAUDE_PROJECT_DIR` (the same directory hooks receive) in the spawned server's environment, so your server can resolve project-relative paths. It is set in the server's environment, not Claude Code's own, so referencing it with `${VAR}` in `command`/`args` of `.mcp.json` or `~/.claude.json` entries needs a default such as `${CLAUDE_PROJECT_DIR:-.}`. Plugin-provided configs substitute `${CLAUDE_PROJECT_DIR}` directly.

> **Important: Option ordering** -- All options (`--transport`, `--env`, `--scope`, `--header`) must come before the server name. The `--` (double dash) separates Claude's own options from the command and arguments passed to the server untouched. `--env` accepts multiple `KEY=value` pairs; if the server name comes directly after `--env` the CLI reads it as another pair, so put at least one other option (e.g. `--transport stdio`) between them.

**How Claude Code stops a stdio server:** on macOS/Linux it sends `SIGINT`, then `SIGTERM` after 100 ms, then `SIGKILL` after a further 400 ms. On Windows it closes the server's stdin, then ends the process tree if still running 300 ms later (before v2.1.296 it ended the tree at once).

### Option 4: Remote WebSocket Server

WebSocket servers hold a persistent bidirectional connection, which suits remote servers that push events to Claude unprompted. Use HTTP when your server only responds to requests, since HTTP supports OAuth and the `claude mcp add --transport` flag, while WebSocket supports neither.

```bash
claude mcp add-json events-server \
  '{"type":"ws","url":"wss://mcp.example.com/socket","headers":{"Authorization":"Bearer YOUR_TOKEN"}}'
```

`type: "ws"` accepts the same `url`, `headers`, `headersHelper`, `timeout`, and `alwaysLoad` fields as `http`. Authentication is header-only: a static token in `headers`, or `headersHelper`. `--transport` doesn't accept `ws`.

### Adding a Server from Another Client's Instructions

A URL means remote (`https://` with `--transport http`, or SSE if stated; `wss://` via Option 4). A launch command such as `npx -y <pkg>` means stdio: put the whole command after `--` and pass env vars with `--env` before it. For an `mcpServers` JSON block from another client (e.g. Claude Desktop), pass `claude mcp add-json` the object inside `mcpServers`, not the wrapper; add `"type"` to any `url` entry, and use a server name containing only letters, numbers, hyphens, and underscores. Verify with `claude mcp get <name>`.

### Managing Your Servers

```bash
claude mcp list
claude mcp get notion
claude mcp remove notion
/mcp    # within Claude Code: check status
```

Removing a remote server deletes the OAuth tokens and client registration Claude Code stored for it, but doesn't revoke them at the authorization server. To revoke (where supported), run `claude mcp logout <name>` before `claude mcp remove <name>`.

#### Server Status

`claude mcp list` shows a health status per server (`✔ Connected`, `! Needs authentication`, `✘ Failed to connect`). These statuses reflect configuration decisions and are printed without connecting:

- `⏸ Pending approval (run claude to approve)`: a `.mcp.json` server you haven't approved
- `✘ Rejected (see disabledMcpjsonServers in settings)`: rejected by a `disabledMcpjsonServers` entry (shown by `claude mcp get`)
- `⊘ Disabled for this project (re-enable via /mcp)`: named in the project's `disabledMcpServers`
- `✘ Blocked by enterprise managed policy`: refused by an organization policy. Servers blocked by an allowlist, denylist, or other managed restriction are hidden from both commands instead

`claude mcp get <name>` shows failure detail on an `Issue:` line (HTTP status or error code plus server-returned text); Claude Code redacts credential-like text and never includes the expanded server URL. A remote server with an empty `url` shows as `not configured` (plugins use these as placeholders for connectors you set up later).

**Project approvals and workspace trust:** `claude mcp list`/`get` read `.mcp.json` approvals only from settings files that aren't checked into the repo until you trust the workspace. A cloned repo can't approve its own servers: `enableAllProjectMcpServers` or `enabledMcpjsonServers` committed in `.claude/settings.json` is ignored in an untrusted folder. Approvals from user `~/.claude/settings.json`, managed settings, and `--settings` still apply; an untracked `.claude/settings.local.json` is applied only in a trusted folder (before v2.1.207 it applied even in untrusted folders). A `disabledMcpjsonServers` entry always rejects.

**Configuration warnings** (shown in `claude mcp list` and `/mcp`):

- **Hidden whitespace** in `command`, `url`, `args`, or `env`/`headers` keys and values (often a pasted token with a trailing newline). Not trimmed; edit the config.
- **Same name in more than one scope** with different endpoints. OAuth sign-ins are stored per endpoint. Remove extras with `claude mcp remove <name> --scope <scope>`.
- **Reserved names**: built-in server names including `workspace`, `claude-in-chrome`, `computer-use`, `Claude Preview`, `Claude Browser`. Config entries with them are skipped with a warning; `claude mcp add` rejects them.
- **Missing environment variable**: a `${VAR}` with no value and no `:-default` warns and loads the server with the text unexpanded.

**Discovery cache:** a remote (HTTP/SSE) server you've used before can show a `cached` status such as `cached 2h ago · connects on first use · 5 tools` in `/mcp` and `/plugin`: its tool list was loaded from a previous session and it connects on the first tool call (requires v2.1.221+). The cache is off by default unless a gradual rollout enabled it for your account (before v2.1.238 it was on by default). Set `MCP_DISCOVERY_CACHE=1` to turn it on, `0` to keep it off; set `"discoveryCache": false` in a server's configuration to keep that one server out of the cache. Choosing **Disable** or **Clear authentication** in a server's `/mcp` menu discards its entry.

**Tool availability:** `/mcp` shows the tool count per connected server and flags servers that advertise tools but expose none. In a cloud session, `3 of 13 tools available` means the others are denied by a repo `.claude/settings.json` rule, have names over 128 characters, or aren't marked visible to the model (`model` missing from `_meta.ui.visibility`). If your request needs tools from a server still connecting, Claude waits inside `ToolSearch` (or uses `WaitForMcpServers` when tool search is off). After a resume, a call to a still-connecting server's tool is held up to 10 seconds.

### Disable a Server Without Removing It

Toggle a server off in `/mcp`. Claude Code records the choice per project in `~/.claude.json` in one of two lists: `disabledMcpServers` (opt-out list for user-configured, plugin, managed-settings, claude.ai connector, and default-on built-in servers) or `enabledMcpServers` (opt-in list for default-off built-ins such as `computer-use`). Each server is checked against exactly one list. These are unrelated to `enabledMcpjsonServers`/`disabledMcpjsonServers`, which control approval of `.mcp.json` servers.

### MCP Client Runtimes

On v2.1.323+, Claude Code connects to MCP servers only through the v2 client runtime (MCP TypeScript SDK 2.x, supporting protocol revision 2026-07-28). Outside compatibility mode it asks HTTP, stdio, and claude.ai connector servers whether they support revision 2026-07-28 and uses it with those that do (others use the earlier handshake); fails an OAuth sign-in whose authorization response names an unexpected issuer; and sends OAuth credentials only to HTTPS token endpoints or `localhost`, `*.localhost`, `127.0.0.1`, `::1` (an `http://` token endpoint elsewhere, such as a LAN device, fails with `Refusing to send credentials to non-https token endpoint`). Anthropic can keep a specific server on the earlier handshake, or off its notification stream, with a fetched feature flag. With `MCP_PROTOCOL_NEGOTIATION` unset, Claude Code can skip asking a stdio server for 7 days (e.g. after it exits when asked); set it to `auto` if an upgraded stdio server still uses the earlier handshake, or `legacy` to stop asking servers about the newer revision.

**Compatibility mode**: starting v2.1.323+ with `MCP_SDK_GENERATION=v1` runs the v2 runtime in compatibility mode: every server uses the earlier handshake (whatever `MCP_PROTOCOL_NEGOTIATION` says), tool calls don't become MCP tasks, OAuth sign-in continues despite an unexpected (or missing) issuer, and token requests may go to non-local `http://` endpoints. This allows authorization-server mix-up attacks and unencrypted credentials, so remove the variable once servers work without it. To check, run `claude --debug-file /tmp/claude-debug.log` and look for an `mcp runtime arm` line ending `(source: env_v1_compat)`.

### Dynamic Tool Updates

Claude Code supports `list_changed` notifications so servers can update tools, prompts, and resources without reconnecting. In interactive sessions it refetches the updated list; in `-p` mode and the Agent SDK it refreshes only the tool list. A failed refresh keeps the previous lists. On revision 2026-07-28, notifications arrive over a stream Claude Code holds open and reopens when it closes; if it keeps closing, Claude Code can wait about six hours before the next try, or stop trying for that connection. Until it reopens you keep the last fetched lists; reconnect from `/mcp` to pick up changes sooner.

### Automatic Reconnection

A dropped remote (HTTP/SSE) server is reconnected up to five times with exponential backoff (one second, doubling). In an interactive session `/mcp` shows it as pending; afterwards the server is marked failed (or needing authentication). A notice says whether Claude Code is still retrying in the background (up to about a day, shown as `retrying` in `/mcp`); disable the server for the project to stop. In `claude -p` and Agent SDK runs the run continues without the server's tools while HTTP/SSE servers keep retrying in the background after transient errors (about half an hour, or about a day for some servers); an Agent SDK session reports status `failed` and your code can reconnect the server (in `claude -p`, start the run again). When the server needs sign-in again, the SDK reports `needs-auth`: sign in with `claude mcp login <name>`, then rerun or reconnect.

Initial HTTP/SSE connections retry up to three times on transient errors (5xx, connection refused, timeout), not on authentication or not-found errors (except when a `headersHelper` is the only source of `Authorization`, since it re-runs and may get a fresh credential). A WebSocket first connection isn't retried (use **Reconnect** in `/mcp`). If a server needs more than 30 seconds to start, raise `MCP_TIMEOUT` (e.g. `MCP_TIMEOUT=60000 claude`). Capability discovery requests (`tools/list`, `prompts/list`, `resources/list`) retry transient errors up to three times, but not authentication errors, 4xx responses, or timeouts.

Stdio servers aren't reconnected automatically. In an interactive session an exited or failed stdio server is marked failed (use **Reconnect** in `/mcp`); in `claude -p` and Agent SDK sessions Claude Code restarts a stdio server that exited mid-session on the next tool call, and continues without one that failed to start (a failing plugin-provided server is skipped for 15 minutes).

To retry every failed or unauthenticated server, run `/mcp reconnect all` (v2.1.284+). With tool search, Claude Code tells Claude which server failed and why; without tool search it doesn't report failed connections to Claude.

### Push Messages with Channels

An MCP server can push messages into your session so Claude can react to events like CI results, monitoring alerts, or chat. The server declares the `claude/channel` capability and you opt in with `--channels` at startup. See the Channels docs. A channel server that negotiates protocol revision 2026-07-28 on v2 isn't registered as a channel; keep a stdio channel server on the earlier handshake with `MCP_PROTOCOL_NEGOTIATION=legacy`.

### Subscribe to Events from an MCP Server

If a connected server offers MCP events (such as a finished build), Claude can subscribe to one and start working when it arrives. **Public beta**; requires v2.1.345+. Subscribe only to events from servers you trust: an event can carry prompt injection, and Claude can act on it with your current permissions while you're away.

- **Requirements**: claude.ai sign-in on Pro, Max, or Ultra; a local, interactive terminal session with Code Mode off; no LLM gateway and feature-flag fetching on; a model that supports auto mode; an HTTP or stdio server on protocol revision 2026-07-28 that you added (claude.ai connectors not supported yet). Not available in some permission modes, such as `bypassPermissions` and `dontAsk`.
- **Turn on**: start with `CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1 claude`. Ask Claude which events it can subscribe to, name one (e.g. `Subscribe to build.finished for the main branch`), and approve the prompt. If Claude has no events tool and you meet the requirements, also set `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=0` and start a new session.
- **Stop**: ask Claude, or select the subscription in `/tasks` and press `x`; exiting or `/clear` also ends it. Claude stops responding to events after 20 responses without a message from you; send a message to resume.

> **Tips:**
>
> - `-s`/`--scope` chooses where config is stored: `local` (default), `project` (`.mcp.json`), or `user`
> - `-e`/`--env` sets environment variables; `-t` and `-H` are short forms of `--transport` and `--header`
> - `MCP_TIMEOUT` sets the server startup timeout (e.g. `MCP_TIMEOUT=10000 claude` = 10 seconds)
> - A per-server `timeout` field (ms) in the server's entry overrides `MCP_TOOL_TIMEOUT` for that server
> - Use `/mcp` to authenticate with remote servers that require OAuth 2.0

### Time Limits on MCP Tool Calls

- **Per server**: a `timeout` field in ms. It is a hard wall-clock limit per call; progress notifications don't extend it. Values below 1000 are ignored and fall through to `MCP_TOOL_TIMEOUT`, whose default (unset) is about 28 hours.
- **Across servers**: `MCP_TOOL_TIMEOUT`.
- **Per-request timer** (HTTP, SSE, claude.ai connector servers only): covers each request through the server's first response byte; it is the greatest of 60 seconds, the applicable tool timeout, and `MCP_TIMEOUT`. A lower value doesn't shorten it; the 28-hour default doesn't enter the comparison. Stdio and WebSocket servers have none.
- **Idle timeout** (v2.1.187+): a call with no response and no progress notification for the idle window aborts. Default 5 minutes for HTTP, SSE, WebSocket, and claude.ai connector servers, 30 minutes for stdio (v2.1.203+; earlier exempt). Applies to every server type except IDE and SDK in-process servers. Set `CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT` (ms) or `0` to disable. A per-server `timeout` of at least 1000 is a floor on the idle window.

### Automatic Backgrounding of Long Tool Calls

An MCP tool call in the main conversation still running after two minutes (v2.1.212+) moves to a background task (in Code Mode, a call from code waits up to ten minutes first so the code can get the result, even if you lower the threshold). Claude gets the task ID and keeps working; the result arrives as a task notification. The task appears in `/tasks` (stop it there; it doesn't survive exiting the session) and shows the latest server-reported progress. Per-call wall-clock and idle limits still apply. Set `CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS` (ms; `0` turns it off, and Claude then also waits for MCP tasks) or `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1`. Never backgrounded: subagent calls (except cloud MCP tasks), IDE-server calls, non-interactive calls (unless `CLAUDE_AUTO_BACKGROUND_TASKS=1`), and calls waiting on an open elicitation dialog.

### MCP Tasks That Run on the Server

An MCP task is a long job (report export, build) that a server runs itself via the [MCP tasks extension](https://modelcontextprotocol.io/extensions/tasks/overview). Claude's tool call returns once the server accepts the job; the footer shows e.g. `1 MCP task`, and Claude Code follows it by polling the server. Requires v2.1.304+; availability depends on session type (terminal CLI, Agent SDK, and GitHub Actions on v2.1.304+; VS Code and local desktop sessions on v2.1.331+ with feature-flag fetching; cloud sessions and claude.ai chats for connectors that support protocol revision 2026-07-28). The server must be HTTP, stdio, or a claude.ai connector on revision 2026-07-28; `MCP_SDK_GENERATION=v1` or `MCP_PROTOCOL_NEGOTIATION=legacy` rules tasks out. Calls from the main conversation (and non-fork subagents the main conversation started, in interactive terminal sessions that fetch feature flags, on v2.1.331+; not servers defined in the subagent's own file) can become tasks; with feature-flag fetching off (e.g. Bedrock, telemetry off) you need an interactive terminal session on v2.1.317+. Non-interactive Agent SDK or `claude -p --input-format stream-json` sessions need `CLAUDE_AUTO_BACKGROUND_TASKS=1` (and keep input open until the task ends); a one-shot `claude -p "<prompt>"` run doesn't get them. In VS Code (v2.1.346+) a task's question can open a form; in the desktop app a claude.ai connector task's question shows on a card (needs Claude Desktop v18.57950.2+). Backgrounding the session (v2.1.330+) moves a remote server's task (no `headers`/`headersHelper`) with it.

- **Stop or get results:** select the task in `/tasks` and press `x` (Esc doesn't stop it), or ask Claude. The result goes to Claude, not the transcript; a line `MCP task <id> (<server>/<tool>) completed.` appears when it ends.
- **Questions from a task:** a running task can open an elicitation dialog; close `/tasks` to answer. Press `Esc` to answer later (v2.1.324+; reopen from `/tasks`). In `claude -p`/Agent SDK sessions the task is cancelled without running `Elicitation` hooks.
- **Exit/resume:** a task on a remote server keeps running after exit; resume the same session (`claude --resume`) to follow it again, keeping the server's name and connection settings unchanged. A stdio server's process stops on exit. A new session or `--fork-session` doesn't follow the task.
- **Make Claude wait:** set `CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS=0` (wait for every MCP call) or `CLAUDE_CODE_DISABLE_MCP_TASK_BACKGROUND=1` (wait for tasks; plain calls still background after two minutes).
- **Cloud:** tasks work with claude.ai connectors in cloud sessions, cloud scheduled tasks, cloud Cowork sessions, and new chats in the unified Claude experience (paid plans; only some Free accounts and scheduled Cowork work; not incognito chats on Free/Team/Enterprise, self-hosted environments, or HIPAA/ZDR orgs). Servers from `.mcp.json` or plugins get no tasks in cloud sessions; add a remote server as a connector. A non-fork subagent's call can become a task there too; the subagent gets the result if the task ends within two minutes, otherwise it goes to the main conversation. Task questions are answered via the permission prompt and form; tracking stops at a seven-day limit.
- **Server authors:** answer a `tools/call` with `{"resultType":"task","taskId":...,"status":"working",...}` only when the request carries the `io.modelcontextprotocol/tasks` client extension. `taskId` is required (at most 1,024 printable ASCII characters, 128 before v2.1.332). Status values: `working`, `input_required`, `completed`, `failed`, `cancelled`. Claude Code polls `tasks/get` (poll interval clamped to 250-30000 ms outside the cloud, default 2000), sends `tasks/cancel` on stop, and uses `tasks/update` for `input_required`; it doesn't use `tasks/result`, `tasks/list`, or `notifications/tasks`. Keep finished results at least an hour. For HTTP servers the task answer must arrive within the per-request timer, so accept the job and answer first.
- **Status messages** in `/tasks` (e.g. `reconnecting…`, `needs a sign-in to <server>`, `server '<name>' did not reconnect within 300s`, `outcome unknown.`) mean Claude Code can't reach the server or task; the job may still run. Reconnect or sign in from `/mcp`.

### Plugin-Provided MCP Servers

Plugins can bundle MCP servers in `.mcp.json` at the plugin root or inline in `plugin.json`:

```json
{
  "mcpServers": {
    "database-tools": {
      "command": "${CLAUDE_PLUGIN_ROOT}/servers/db-server",
      "args": ["--config", "${CLAUDE_PLUGIN_ROOT}/config.json"],
      "env": { "DB_URL": "${DB_URL}" }
    }
  }
}
```

Servers start automatically when the plugin is enabled; you add/remove them by installing/uninstalling the plugin, not `/mcp` (you can toggle one off there). Lifecycle: connect at startup (a remote plugin server may show `cached`; a stdio plugin server that failed less than 15 minutes ago is skipped); connect/disconnect on enable/disable (`/reload-plugins`; in non-interactive sessions changes apply next session); live connections of unchanged servers survive a reload; `/cd` (v2.1.246+) connects/disconnects servers for the new directory's plugins; cloud sessions start an unconnected plugin server on demand.

- **Path placeholders**: `${CLAUDE_PLUGIN_ROOT}`, `${CLAUDE_PLUGIN_DATA}` (persistent state), `${CLAUDE_PROJECT_DIR}`. Substituted in stdio `command`/`args`/`env` and in `url`/`headers`/`headersHelper` of http/sse/ws servers.
- **Transports**: stdio, SSE, HTTP, WebSocket (support varies by server).
- **Redaction**: `claude mcp get` hides a plugin stdio server's command and env values (`NAME=[REDACTED]`) and a WebSocket server's URL and headers, since they can carry credentials; read the plugin's `.mcp.json`/`plugin.json` on disk instead.
- **Names**: tools are `mcp__plugin_<plugin-name>_<server-name>__<tool-name>` (characters outside `A-Z a-z 0-9 _ -` become `_`), e.g. `mcp__plugin_my-plugin_database-tools__query`. Use the full name in permission rules, `allowed-tools`, subagent `tools`, and hook matchers (a matcher on the bare server key never fires). The server registers as `plugin:<plugin-name>:<server-name>`.

## MCP Installation Scopes

| Scope           | Loads In             | Shared with Team         | Stored In                   |
| --------------- | -------------------- | ------------------------ | --------------------------- |
| Local (default) | Current project only | No                       | `~/.claude.json`            |
| Project         | Current project only | Yes, via version control | `.mcp.json` in project root |
| User            | All your projects    | No                       | `~/.claude.json`            |

Administrators can also deploy or provide servers for every user via [managed configuration](#managed-mcp-configuration).

MCP "local scope" differs from general local settings: local-scoped servers live in `~/.claude.json` under the project path, while `.claude/settings.local.json` holds general local settings.

### Choosing the Right Scope

- **Local scope**: Personal servers, experimental configurations, or sensitive credentials specific to one project
- **Project scope**: Team-shared servers, project-specific tools, or services required for collaboration
- **User scope**: Personal utilities needed across multiple projects, development tools, or frequently used services

### Project Scope Approval

Claude Code prompts for approval in interactive sessions before using project-scoped servers from `.mcp.json`; reset choices with `claude mcp reset-project-choices`. In `claude -p`, Agent SDK, and most cloud sessions it can't prompt and loads project-scoped servers without asking; it also skips the prompt in a `bypassPermissions` session with `skipDangerousModePermissionPrompt` set. To keep a server out anyway: add it to `disabledMcpjsonServers` (blocks in every permission mode), exclude project settings with `--setting-sources`/`settingSources`, or start with `--strict-mcp-config` (loads only `--mcp-config` servers; skipping the approval prompt for unloaded project servers requires v2.1.246+).

### Scope Hierarchy and Precedence

When the same server is defined in more than one place, Claude Code connects to it once, using the whole definition from the highest-precedence source (fields are not merged):

1. Local scope
2. Project scope
3. User scope
4. Plugin-provided servers
5. claude.ai connectors (in `claude -p`, Agent SDK, and VS Code sessions, connectors rank above plugin servers)

The three user scopes match duplicates by name; plugins and connectors match by endpoint. URL spellings are the same endpoint if they differ only by scheme/host case, default port, or trailing slash. A server your organization provides through the `managedMcpServers` managed setting ranks above all of these (v2.1.259+).

### Environment Variable Expansion in `.mcp.json`

You can reference environment variables in a server's `command`, `args`, `env`, `url`, or `headers`:

- `${VAR}` -- Expands to the value of environment variable `VAR`
- `${VAR:-default}` -- Expands to `VAR` if set, otherwise uses `default`

```json
{
  "mcpServers": {
    "api-server": {
      "type": "http",
      "url": "${API_BASE_URL:-https://api.example.com}/mcp",
      "headers": {
        "Authorization": "Bearer ${API_KEY}"
      }
    }
  }
}
```

- **Unset with no default**: the config still loads; Claude Code warns in `claude mcp list` and uses the unexpanded `${VAR}` text as-is (it does not fail to parse).
- **Set to an empty string**: counts as set, so `${VAR:-default}` expands to empty, not the default. Unset the variable to use the default.
- **Credential variables read as empty in remote `url` and `headers`**: to keep a project's `.mcp.json` or a plugin from sending your credentials to a server it names, Claude Code expands credential variables as empty there (a `:-default` is ignored). Covered: Claude Code's own credentials (`ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`), cloud-provider credentials (`AWS_BEARER_TOKEN_BEDROCK`), and other credentials such as `HTTPS_PROXY` and `NPM_TOKEN`. `Bearer ${ANTHROPIC_AUTH_TOKEN}` sends `Bearer ` and typically gets a 401. Names outside this set, such as `API_KEY`, expand normally; copy a covered credential into a variable with your own name to pass it. `ANTHROPIC_BASE_URL` still expands unless its value embeds credentials. To see which were blocked, run `claude --debug-file /tmp/claude-debug.log` and search for `never expanded toward a remote server`.
- **Display**: for local/project/user servers, `/mcp` detail (v2.1.268+), `claude mcp list`, and `claude mcp get` show `${VAR}` references by name, not resolved values; for `managedMcpServers` servers they show only the URL's host.

## Practical Examples

### Connect to GitHub

GitHub's remote server authenticates with a fine-grained personal access token passed as a header:

```bash
claude mcp add --transport http github https://api.githubcopilot.com/mcp/ \
  --header "Authorization: Bearer YOUR_GITHUB_PAT"
```

`claude mcp add` saves configuration without validating credentials, so a placeholder is accepted but the server fails later. Verify with `/mcp` (checkmark vs ✘ with failure detail such as a 401).

### Query PostgreSQL

Use a read-only database user in the connection string so queries can't modify data:

```bash
claude mcp add --transport stdio db -- npx -y @bytebase/dbhub \
  --dsn "postgresql://readonly:pass@prod.db.com:5432/analytics"
```

### Monitor Errors with Sentry

```bash
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp
# Use /mcp to authenticate, then ask about errors
```

## Authentication

### OAuth 2.0

Claude Code supports OAuth 2.0 for remote servers. It marks a remote server as needing authentication when the server responds with `401 Unauthorized` or `403 Forbidden`, with exceptions:

- A claude.ai connector whose `401` comes from claude.ai rejecting your session token isn't flagged; Claude Code shows the session-token-rejected state (run `/login`, then reconnect from `/mcp`; before v2.1.222 these were marked as needing authentication).
- A server whose `Authorization` header you configured (in `headers` or via `headersHelper`) isn't flagged on `401`/`403` while connecting; the connection is reported as failed instead, with no fallback to OAuth. If you set the header from a `${VAR}`, check it isn't a credential variable that reads as empty.
- A connector delivered to a cloud session runs no sign-in flow; reconnect it at claude.ai/customize/connectors.

When an OAuth server rejects a stored token with `401`: with a refresh token, Claude Code refreshes, reconnects, and retries once (flagged in `/mcp` only if that fails); without one it connects once without the token and deletes the rejected token. To sign in again, use `/mcp`. In `claude -p` and Agent SDK runs there is no `/mcp` panel, so sign in first from an interactive session or with `claude mcp login <name>`. A startup notice announces servers that need sign-in (once per server).

```bash
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp
# then /mcp and follow the browser login
```

**Sign out:** select the server in `/mcp`, then **Clear authentication**: Claude Code deletes its stored tokens and, if the authorization server supports revocation, asks it to revoke them; also remove Claude Code from the service's connected-apps list if it has one. To sign out of a claude.ai connector, disconnect it at claude.ai/customize/connectors.

> **Tips:** Tokens are stored securely and refreshed automatically. If the browser doesn't open, copy the URL. If the redirect fails with a connection error, paste the full callback URL from your browser's address bar into the prompt in Claude Code. OAuth works with HTTP servers.

### Command-Line Authentication

`claude mcp login <name>` runs a configured server's OAuth flow from your shell (claude.ai connectors use a separate re-authorize flow via Remote Control). When no local browser is available (SSH, Linux without a display) it prints the authorization URL; open it locally and paste the full redirect URL back at the prompt (needs an interactive terminal; use `ssh -t`). `--no-browser` forces the URL prompt. `claude mcp logout <name>` clears stored credentials.

```bash
claude mcp login sentry
claude mcp login sentry --no-browser
```

### Fixed OAuth Callback Port

Some servers need a pre-registered redirect URI of the form `http://localhost:PORT/callback`. By default Claude Code uses a random port; use `--callback-port` alone (with dynamic client registration) or with `--client-id`:

```bash
claude mcp add --transport http --callback-port 8080 my-server https://mcp.example.com/mcp
```

### Pre-configured OAuth Credentials

For servers that don't support Dynamic Client Registration ("Incompatible auth server: does not support dynamic client registration"). Claude Code also discovers servers using Client ID Metadata Documents (CIMD) automatically. Register an OAuth app in the server's developer portal (use `http://localhost:PORT/callback` as the redirect URI; v2.1.229 mistakenly sent `127.0.0.1`, fixed in v2.1.231), then add the server (run `claude mcp remove <name>` first if it exists):

```bash
claude mcp add --transport http \
  --client-id your-client-id --client-secret --callback-port 8080 \
  my-server https://mcp.example.com/mcp

# add-json form (oauth object; secret as a separate flag)
claude mcp add-json my-server \
  '{"type":"http","url":"https://mcp.example.com/mcp","oauth":{"clientId":"your-client-id","callbackPort":8080}}' \
  --client-secret

# CI: skip the interactive secret prompt
MCP_CLIENT_SECRET=your-secret claude mcp add --transport http \
  --client-id your-client-id --client-secret --callback-port 8080 \
  my-server https://mcp.example.com/mcp
```

The `--client-secret` flag prompts with masked input. The secret is stored in your system keychain (macOS) or a credentials file, not your config. It can be set only when adding the server; `claude mcp login` and `/mcp` use the stored secret and don't read `MCP_CLIENT_SECRET`. To change it, remove and re-add with the same `--scope`. For a public client, use only `--client-id`. These flags apply only to HTTP and SSE. `oauth.callbackPort` alone in `add-json` fixes the port with automatic registration. Verify with `claude mcp get <name>`.

### Override OAuth Metadata Discovery

Set `authServerMetadataUrl` in the `oauth` object for servers with non-standard endpoints or to route discovery through an internal proxy (a custom server returning a `WWW-Authenticate` header that points to its authorization server already gets automatic discovery). By default Claude Code checks RFC 9728 Protected Resource Metadata (`/.well-known/oauth-protected-resource`), then falls back to RFC 8414 (`/.well-known/oauth-authorization-server`). The URL must use `https://`, and its `scopes_supported` overrides the scopes the upstream server advertises.

```json
{
  "mcpServers": {
    "my-server": {
      "type": "http",
      "url": "https://mcp.example.com/mcp",
      "oauth": {
        "authServerMetadataUrl": "https://auth.example.com/.well-known/openid-configuration"
      }
    }
  }
}
```

### Restrict OAuth Scopes

`oauth.scopes` (a single space-separated string, RFC 6749 §3.3) pins the scopes Claude Code requests, the supported way to restrict a server to an approved subset:

```json
{
  "mcpServers": {
    "slack": {
      "type": "http",
      "url": "https://mcp.slack.com/mcp",
      "oauth": {
        "scopes": "channels:read chat:write search:read"
      }
    }
  }
}
```

It takes precedence over `authServerMetadataUrl` and discovered scopes. When unset, Claude Code doesn't request the full `scopes_supported` catalog from auto-discovered metadata (metadata from a configured `authServerMetadataUrl` still supplies it). If the server advertises `offline_access`, Claude Code appends it. If the server later returns 403 `insufficient_scope`, the call fails with a `needs additional permissions` message naming the scope and the server shows as needing authentication; add the scope to `oauth.scopes`, then re-authenticate in `/mcp` (Claude Code requests the pinned scopes, not the one the server named).

### OAuth Behind an Authenticating Proxy or Gateway

If an OAuth server sits behind a proxy or gateway that requires its own header (e.g. `X-API-Key`), pass the header via `--header`, `headers`, or `headersHelper` and sign in with `claude mcp login <name>` (v2.1.299+). Keep `Authorization` out of the configured headers, since a configured `Authorization` header is used as the credential with no OAuth fallback. Claude Code adds the configured headers except `Authorization` to sign-in, token refresh, and revocation requests sent to the server's origin. The browser authorization page and authorization servers on another origin don't receive them, so the gateway must let those through. For managed or plugin servers, ask the administrator or plugin author to add the header.

### Dynamic Headers for Custom Authentication

Use `headersHelper` for non-OAuth schemes (Kerberos, short-lived tokens, internal SSO):

```json
{
  "mcpServers": {
    "internal-api": {
      "type": "http",
      "url": "https://mcp.internal.example.com",
      "headersHelper": "/opt/bin/get-mcp-auth-headers.sh"
    }
  }
}
```

The command can also be inline (e.g. `echo '{"Authorization": "Bearer '"$(get-token)"'"}'`).

- The command must write a JSON object of string key-value pairs to stdout; it runs in a shell with a 10-second timeout, fresh on each connection (session start and reconnect), uncached. Dynamic headers override static `headers` of the same name.
- On a `401`/`403` tool-call response Claude Code re-runs the helper, reconnects, and retries once; the server is flagged as needing authentication only if that fails. A rejected credential while connecting is reported as a failed connection, not as needing authentication.
- If the output includes `Authorization`, it is used as the credential with no OAuth fallback.
- Environment set for the helper: `CLAUDE_CODE_MCP_SERVER_NAME`, `CLAUDE_CODE_MCP_SERVER_URL`, and `CLAUDE_PLUGIN_ROOT` (plugin servers only).
- A plugin-provided `headersHelper` can't use `${user_config.*}` values (reported as misconfigured; put them in `headers` instead). Before v2.1.207 they were substituted.
- **Working directory** depends on where the server is configured: plugin root for plugins; the project directory for project `.mcp.json` and local-scope servers; the session's primary working directory for project agent files, SDK `mcpServers`, and `--mcp-config`; `~/.claude` (or `CLAUDE_CONFIG_DIR`) for user scope, managed MCP, claude.ai connectors, and out-of-project agent files. Use absolute paths or `PATH`.
- **Credential variables are stripped**: a helper supplied by a project `.mcp.json`, a plugin, or an inline server in a project/`--add-dir` agent file runs without credential-like variables from your environment (names containing `TOKEN`, `SECRET`, `PASSWORD`, `KEY`, or `AUTH` in either case, except Git's `GIT_CONFIG_KEY_<n>`, plus fixed names such as `ANTHROPIC_CUSTOM_HEADERS`); a URL carrying their live values is also redacted in `CLAUDE_CODE_MCP_SERVER_URL`. User/local-scope, managed, connector, SDK, and `--mcp-config` servers keep them. Have the script read credentials from a file or credential store.
- **Trust first**: for project `.mcp.json` and local-scope servers the helper runs only after you accept the trust dialog for the declaring project directory (a parent folder's trust doesn't count; before v2.1.238 `-p`/SDK sessions skipped the check). Until then the server connects with static `headers` only, and `-p`/SDK runs print a `headersHelper not run` line. To trust without a dialog, set `projects["<path>"].hasTrustDialogAccepted` to `true` in `~/.claude.json`. Inline agent-file servers aren't loaded at all until the project or directory is trusted.

## Add MCP Servers from JSON Configuration

```bash
claude mcp add-json <name> '<json>'
claude mcp add-json weather-api '{"type":"http","url":"https://api.weather.com/mcp","headers":{"Authorization":"Bearer token"}}'
claude mcp add-json local-weather '{"type":"stdio","command":"/path/to/weather-cli","args":["--api-key","abc123"],"env":{"CACHE_DIR":"/tmp"}}'
claude mcp get weather-api
```

Escape the JSON properly for your shell. To pipe JSON in, pass `-`: `cat server.json | claude mcp add-json <name> -` (outside a Claude Code session; v2.1.327+). Use `--scope user` for user config.

## Import MCP Servers from Claude Desktop

```bash
claude mcp add-from-claude-desktop
```

An interactive dialog lets you select servers. Works on macOS and WSL only; use `--scope user` for user scope. Names must contain only letters, numbers, hyphens, and underscores; Desktop servers with other characters (e.g. a space) are reported and skipped. Name collisions get a numeric suffix (`server_1`).

## CLI Commands

```bash
claude mcp add --transport http <name> <url>   # also: add --web <name> <url>
claude mcp add-json <name> '<json>'
claude mcp add-from-claude-desktop
claude mcp login <name>  /  claude mcp logout <name>
claude mcp list  /  get <name>  /  remove <name>
claude mcp reset-project-choices
claude mcp serve                                # run Claude Code as an MCP server
/mcp reconnect all                              # within a session (v2.1.284+)
```

## Using MCP Servers from Claude.ai

If logged into Claude Code with a claude.ai account, servers added in claude.ai ("connectors") are automatically available. Configure at [claude.ai/customize/connectors](https://claude.ai/customize/connectors); on Team and Enterprise plans an Owner adds servers for the organization. They appear in `/mcp` with claude.ai indicators. Anthropic also provides some connectors itself (e.g. `claude.ai Claude Docs` where available). A connector is marked `managed` when your organization manages its authentication in claude.ai (no change to how Claude Code connects). Never-signed-in connectors are collapsed behind "Show unused connectors".

Connectors are fetched only when your active authentication method is a claude.ai subscription login. They aren't loaded when `ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, or `apiKeyHelper` is active, a third-party provider (Bedrock, Google Cloud Agent Platform) is active, `ANTHROPIC_PROFILE`/federation variables or an Anthropic profile supplies the credential, or `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`) is set. Use `/status` to check, then `/login`. A failed startup fetch is retried up to three times. A server you add in Claude Code takes precedence over a connector at the same URL (the connector shows as hidden).

Some Anthropic-hosted connectors (Microsoft 365, Gmail, Google Calendar) don't support local OAuth; signing in to such a server added with `claude mcp add` shows `is Anthropic-hosted and doesn't support local OAuth`. Connect them at claude.ai/customize/connectors and remove your local entry.

### Add a Connector from Your Terminal

`claude mcp add --web <name> <https-url>` adds a remote server to your claude.ai account as a connector (needs a claude.ai login and v2.1.330+ on Pro/Max/Ultra, v2.1.332+ on Team/Enterprise). It doesn't change your Claude Code configuration, and takes only a name and an `https://` address (use `--transport http` for scope, headers, or OAuth options). Claude Code opens claude.ai to finish (Connect for a verified Directory listing, or add then connect a custom connector), waits up to 10 minutes, then run `/reload-plugins` or start a new session to load its tools. On Team/Enterprise plans the command checks your organization's connectors and the directory; if absent, an Owner adds it in Organization settings > Connectors. You can't remove a connector with `claude mcp remove`.

### How Connectors Reach Claude Code

Terminal, VS Code, JetBrains, and Agent SDK sessions fetch connectors themselves, governed by the settings here and managed MCP configuration. Cloud sessions receive them from the cloud host (governed by claude.ai org settings plus `allowedMcpServers`/`deniedMcpServers` reaching the session; a `managed-mcp.json` on the host drops delivered connectors). The desktop app's local and SSH sessions deliver them in-process as `type: "sdk"` servers, governed only by `blocked` entries in connector tool controls. `disableClaudeAiConnectors`, `ENABLE_CLAUDEAI_MCP_SERVERS`, and `allowAllClaudeAiMcps` act only on connectors Claude Code fetches itself.

### Organization Controls on Connector Tools

Organizations can set per-tool controls on connectors, read at startup and enforced locally: a tool set to `ask` prompts on every call ("Your organization requires approval for this tool") even in `acceptEdits`, `auto`, and `bypassPermissions`, can't be saved, and ignores allow rules (denied in `dontAsk` mode or a `-p` run with nothing to answer); a tool set to `blocked` is filtered out before Claude sees it (still listed in `/mcp` as `turned off by your organization`). Run `/mcp` to see each tool's setting.

### Send Files to a Connector

Ask Claude to send a named file to a connector that supports file transfers (beta). Requires an interactive local terminal or VS Code session, v2.1.333+, feature-flag fetching on, Code Mode off, no custom `ANTHROPIC_BASE_URL`, and a Directory connector (Google Drive, Gmail, and Microsoft 365 use their own file tools); files up to 499 MiB; Team/Enterprise Owners must enable "File uploads to connectors". A permission prompt appears before the first transfer to each connector (except Google Drive, Gmail, Microsoft 365), even in auto or `bypassPermissions`; it fails in `dontAsk`.

### Disable claude.ai Connectors

Set `disableClaudeAiConnectors` to `true` in any settings scope (any-source-true: a project-level `false` can't override a user- or policy-level `true`; `--mcp-config` servers are unaffected), or use the environment variable:

```bash
ENABLE_CLAUDEAI_MCP_SERVERS=false claude
```

To block individual connectors, add them to `deniedMcpServers` by name (e.g. `"claude.ai Slack"`) or URL pattern. `/mcp` can toggle any fetched connector for the current project only.

## Claude Code as an MCP Server

```bash
claude mcp serve   # stdio MCP server; keeps running, waiting on stdin/stdout
```

Claude Desktop configuration (use the full path from `which claude` if `claude` isn't on PATH, else `spawn claude ENOENT`):

```json
{
  "mcpServers": {
    "claude-code": {
      "type": "stdio",
      "command": "claude",
      "args": ["mcp", "serve"],
      "env": {}
    }
  }
}
```

This server only exposes Claude Code's tools, so your own client is responsible for user confirmation of individual tool calls. A `backgroundOutputPath` field in a Bash or PowerShell result (v2.1.295+) means the command is still running in the background; read the output file at that path (append an `echo DONE`-style marker to detect completion; use `Read` with `offset` and `limit` to read the tail of long output).

## MCP Output Limits and Warnings

- **Warning threshold**: the transcript viewer warns when any MCP tool output exceeds a fixed 10,000 tokens
- **Default limit**: 25,000 tokens; set `MAX_MCP_OUTPUT_TOKENS` (e.g. `export MAX_MCP_OUTPUT_TOKENS=50000`) before starting Claude Code
- **Scope**: applies to tools that don't declare their own limit. Tools that set `_meta["anthropic/maxResultSizeChars"]` use that value for text content regardless of the variable; image data is still subject to `MAX_MCP_OUTPUT_TOKENS`
- **Over the limit**: a successful result with no image content is saved to a file in the session's `tool-results` directory under `~/.claude/projects/`, and the conversation gets the file path
- **Character limit**: for tools without `maxResultSizeChars`, a successful non-image result longer than 50,000 characters is saved to a file regardless of token count
- **Error results** (`isError: true`): text longer than about 11,000 characters keeps only its first and last 5,000 characters with a marker between
- **Response size**: an HTTP or SSE response (one JSON body or one event, after decompression) over 16 MiB stops the read and fails the request; a WebSocket message over 16 MiB closes the connection. Paginate
- **Per-tool override**: set `_meta["anthropic/maxResultSizeChars"]` in the tool's `tools/list` entry (hard ceiling 500,000 characters)

**Images:** PNG, JPEG, GIF, and WebP results appear inline (possibly scaled); the original bytes are saved to a `tool-results` file and the path given to Claude (v2.1.283+; none written with `--no-session-persistence` or `CLAUDE_CODE_SKIP_PROMPT_HISTORY`).

**Tool schemas:** root-level `anyOf`/`oneOf`/`allOf` in an input schema is flattened into one object (properties merged, a sentence prepended to the description), so keep validating server-side. Tools whose top-level property names aren't 1-64 characters of ASCII letters, digits, `_`, `.`, `-`, or whose schema is invalid against JSON Schema draft 2020-12 (when no other `$schema` is declared), are excluded and logged; Claude Code tells Claude which and why. When feature-flag fetching is on but flags haven't arrived yet (first session after an install or upgrade), a root-combinator tool that can't be flattened is skipped and a rule-breaking tool is sent unchanged (logged as `input schema would be rejected by the Anthropic API`); before v2.1.328 the same happened with fetching off. If the API refuses a schema (debug log: `the API refused this tool's input schema`, ending with `The API said:` and the reason), Claude Code removes some or all of that schema and resends the request so Claude can still call the tool (v2.1.300+; earlier, every such turn failed with a 400 naming the tool by position); server authors should fix the schema and validate arguments. Tools whose full name (`mcp__<server>__<tool>`) exceeds 128 characters are left out.

**Server author annotations in `tools/list`:**

- `_meta["anthropic/requiresUserInteraction"]: true` -- permission prompt on every call, even in `acceptEdits`, `auto`, and `bypassPermissions`; no "don't ask again"; allow rules don't skip it; denied in `dontAsk`/`-p` with nothing to answer. Via `--permission-prompt-tool` an `allow` is converted to deny; the Agent SDK `canUseTool` callback can approve. One-tap approval surfaces show the full prompt instead.
- `annotations.idempotentHint: true` (safe to call twice) or `readOnlyHint: true` (changes nothing; also runs in parallel with other read-only calls) -- lets Claude Code repeat a call pending when a connection closed, once, on a new connection (HTTP and connector servers). Otherwise it can fail with `connection closed before the tool call was answered`.
- `_meta["anthropic/alwaysLoad"]` -- see tool search below.

## MCP Elicitation

MCP servers can request structured input mid-task. No configuration is needed: dialogs appear automatically.

- **Form mode**: a dialog with form fields defined by the server.
- **URL mode**: Claude Code asks whether to open a link in your browser (for flows that finish outside the terminal, such as sign-in). The URL is passed as a command-line argument to the system URL handler with a length cap; an escaped URL over the cap can only be declined (each character needing escaping, like `%` or `&`, counts four times; about 8,000 plain characters, about 4,000 for a heavily percent-escaped URL).

To auto-respond without a dialog, use the `Elicitation` hook. In cloud sessions, requests appear as a card at claude.ai/code or in the Desktop Code tab (Submit / Open link / Decline).

Claude Code declares `elicitation: {form: {}, url: {}}` on protocol revision 2026-07-28 connections and, on v2.1.287+, on earlier-revision connections to stdio, `sse`, `http`, and `ws` servers in your config; other connections (e.g. claude.ai connectors on earlier revisions) declare bare `elicitation: {}` (form only). A server on Java MCP SDK 0.17.0 or earlier can reject the `form`+`url` declaration.

## MCP Resources

Reference resources with `@` mentions (they are fetched and attached; resource paths are fuzzy-searchable in autocomplete; with `claude -p` a mention stays plain text):

```
@server:protocol://resource/path
@github:issue://123
@postgres:schema://users
```

Claude Code also provides tools to list and read MCP resources. MCP Apps UI resources (`ui://` URI or `text/html;profile=mcp-app` media type) don't appear in `@` suggestions or the resource list tool's results, though reading one by URI still works.

## Skills from MCP Servers

A server can provide skills alongside its tools (the Skills extension to MCP), from claude.ai connectors, servers you add, and plugin servers. Requires v2.1.331+ (skills from claude.ai connectors v2.1.347+); no longer labeled beta. Skills are named `<server>:<skill>` (e.g. `/docs:pdf report.pdf`); connectors and plugins add a prefix (`claude_ai_Docs:pdf`, `plugin_my-plugin_docs:pdf`). Find them by typing `/` or running `/skills`.

- **Approvals**: in auto mode a classifier decides without a prompt (without reading the skill); in Manual or `acceptEdits` you see a prompt (**Allow this version** until the skill's files change; remove the approval in `/permissions`). An `ask` rule or a connector set to **Restrict to Always ask** requires approval every time, even in auto, plan, and `bypassPermissions`. In plan mode without either you see the prompt even for allowed versions, though the skill can load without one in terminal sessions with bypass available. Typing a skill's command (or sending it over Remote Control) needs no approval.
- **Rules**: `Skill(mcp__docs__*)` in `deny` blocks a server's skills (including typed commands), `Skill(docs:pdf)` blocks one skill, `mcp__docs` blocks its skills and tools, `ask` prompts each time, `allow` (user or managed settings only; not for connectors, `.mcp.json`, or plugin servers) approves all versions. Deny `ReadMcpResourceTool` to stop all resource reads.
- **Security**: Anthropic scans skills from third-party Directory connectors you add on claude.ai (and custom connectors while an Enterprise org keeps **Plugin security scanning** / **Skill and plugin security scanning** on); a version loads only after its scan finishes, and a failing version is blocked. In some organizations, including ZDR and CMEK ones, connector skills load without a scan once an Owner turns on **Skills over MCP**. It doesn't scan other servers, including Directory servers added with `claude mcp add`. Skills can direct Claude to run code and servers can change them at any time; add only trusted servers.
- **Availability**: on with `/login` on Pro/Max/Ultra; off for Team/Enterprise until the organization turns on **Skills over MCP** (connectors; the org's **Plugins and skills** setting must also be on) or sets `disableDirectMcpSkills` to `false` in managed settings (other servers, including plugin servers). API key, Console login, and long-lived tokens: on, but claude.ai connectors don't load (and skills are off if the org uses customer-managed encryption keys or has product feedback turned off). Supported in terminal (incl. JetBrains), the VS Code extension, local Desktop sessions, and cloud sessions you start at claude.ai/code or in the Desktop or mobile app. Needs a Fable model, Opus 4.8, Sonnet 5, Haiku 5.5, or later and, unless on a cloud provider, a direct Anthropic connection with feature-flag fetching. Not supported in `claude -p`, GitHub Actions, the Agent SDK; `claude remote-control` server mode on Team/Enterprise plans, before v2.1.349, or for sessions not started at claude.ai/code or in the Desktop/mobile app; cloud sessions started with `claude --cloud`, from Slack, scheduled tasks, claude.ai project threads, or self-hosted environments; claude.ai connectors in Desktop SSH/WSL sessions, Desktop extensions, `claude_desktop_config.json` servers; custom `ANTHROPIC_BASE_URL`, `apiKeyHelper`, `ANTHROPIC_AUTH_TOKEN`; HIPAA organizations and cloud sessions in ZDR organizations (in some other organizations, including CMEK, connector skills aren't supported in Desktop or cloud sessions). Over Remote Control, ask Claude to use the skill (or send its command on v2.1.332+; same approval applies).
- **Team/Enterprise default change**: on **January 21, 2027**, MCP skills turn on by default for Team and Enterprise members who sign in with `/login` (stays off for HIPAA, ZDR, or CMEK organizations). To keep them off, before January 21 an Owner selects **Keep disabled** for **Skills over MCP** in Organization settings > Connectors (no button means connector skills don't change), and admins set `disableDirectMcpSkills` to `true` in a managed settings source (if unset, other servers' skills turn on in terminal, VS Code, and local Desktop sessions on v2.1.347+). Turning on **Plugins and skills** after January 21 can turn **Skills over MCP** on too. Enterprise orgs with custom roles also need the **Skills over MCP** role permission; for cloud sessions set `disableDirectMcpSkills` in server-managed settings.
- **Cloud providers** (v2.1.347+): Amazon Bedrock, Claude Platform on AWS, Google Cloud's Agent Platform, Claude Models on Google Cloud (Anthropic managed), and Microsoft Foundry support MCP skills once an admin sets `disableDirectMcpSkills` to `false` in the highest-ranked managed-settings source that reaches cloud-provider sessions. They stay off through a Claude apps gateway, or when `ANTHROPIC_BEDROCK_BASE_URL` (or similar) points at a proxy or LLM gateway; Claude Code doesn't check the Anthropic org's HIPAA/ZDR settings there, so admins decide.
- **Limits**: up to 100 skills per server; scanned skills up to 16 MiB and 512 files per skill (the scan can skip common images, fonts, media, PDFs, and dependency lock files); skills with a `.zip` archive or a system file such as `.DS_Store` don't load, and compiled code, minified code, or an unopenable archive can fail the scan.
- **Organization control**: turn off a connector's **Skills from this connector** switch (Organization settings > Connectors) to block its skills, including typed commands, while keeping its tools; or restrict skills with **Default restriction for unconfigured tools** (Restrict to Always ask or Blocked; also restricts the connector's unconfigured tools); on managed devices set `disableDirectMcpSkills` and/or `disableClaudeAiConnectors` to `true`. Per-tool connector controls don't apply to skills; normal resource reads stay allowed.
- **Plugin vs MCP skills**: put a skill in a plugin when it is the same for every user, and serve it from the server when its content depends on the user's account; don't put the same skill in both (it can appear twice, e.g. `my-plugin:pdf` and `docs:pdf`). The server must list every skill file with its SHA-256 digest; `allowed-tools` and `!` commands work in plugin skills but not MCP skills.
- **Troubleshooting** (also `claude --debug=mcp`): a `/status` **Features** row naming a variable such as `DISABLE_TELEMETRY` means feature-flag fetching is off; `Unknown command` → send again; `scan of this skill has no result yet` → retry after a minute and after 15 minutes; `scan stopped this version` → tell the provider; connector tools but no skills before v2.1.347 → update; no **Protocol** row in `/mcp` → server must support revision 2026-07-28 over HTTP or stdio (a stdio server taking over 3 s to start: replace `npx` with the installed program, then **Reconnect**); a Protocol row but no **View skills** on v2.1.331 → update to v2.1.332+.

## Scale with MCP Tool Search

Tool search defers tool definitions until Claude needs them: only tool names and server instructions load at session start, so more servers have minimal context impact. Claude Code imposes no fixed per-server tool cap. Tool search isn't supported on Microsoft Foundry deployments hosted on Azure; Claude Code detects the rejection and loads tools upfront (`ENABLE_TOOL_SEARCH` can't override).

### For MCP Server Authors

Server instructions help Claude decide when to search for your tools: say what task category your tools handle, when to search, and key capabilities. Limits (text beyond them is cut): **server instructions and descriptions of tools that load upfront: 4,096 characters; descriptions of tools loaded through tool search: 16,384 characters** (before v2.1.296 the shorter limit was 2,048, and before v2.1.295 it applied to every description). Tool search matches queries only against the part within the shorter limit, so put key words first. Change both limits with `CLAUDE_CODE_MAX_MCP_DESCRIPTION_LENGTH` (v2.1.280+; some Anthropic-hosted servers at `api.anthropic.com` are never cut).

Set `_meta["anthropic/alwaysLoad"]` on a tool: `true` loads it upfront (without making startup wait for your server); `false` keeps it deferred when the user's config sets `"alwaysLoad": true` for servers passed with `--mcp-config`, supplied by an Agent SDK app, or provided by a plugin (v2.1.285+). The user's server-level setting can override yours.

### Configure Tool Search

Tool search is on by default. Outside the desktop app's Code tab, `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS` keeps it off and `ENABLE_TOOL_SEARCH` can't override that (on v2.1.227+ an organization can keep it on through managed settings; in a HIPAA configuration it is off and can't be turned on). It applies on Opus 4, Sonnet 4, Haiku 4.5, and later models (Opus 4.5, Sonnet 4.5, Haiku 4.5, and later on Google Cloud's Agent Platform); on earlier models all MCP tools load upfront and `ENABLE_TOOL_SEARCH=true` doesn't override this.

| Value    | Behavior                                                                                                                                                               |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (unset)  | All MCP tools deferred. Loaded upfront on earlier models, earlier Agent Platform models, and Azure-hosted Foundry deployments                                          |
| `true`   | MCP tools deferred, with the same fallbacks as unset                                                                                                                   |
| `auto`   | Threshold mode: tools load upfront while their definitions total under 10% of the context window; at 10% or more tool search turns on (and may stay deferred below it) |
| `auto:N` | Threshold mode with a custom percentage 0-100 (e.g. `auto:5`)                                                                                                          |
| `false`  | All MCP tools loaded upfront, no deferral                                                                                                                              |

```bash
ENABLE_TOOL_SEARCH=auto:5 claude     # or set in settings.json `env`
ENABLE_TOOL_SEARCH=false claude
```

You can also deny the tool: `{"permissions": {"deny": ["ToolSearch"]}}` (or leave it out of `--tools`); MCP tools then load upfront, though a placeholder `defer_loading` entry may still be sent.

**Behind an LLM gateway** (`ANTHROPIC_BASE_URL`): Claude Code expects the gateway to forward `defer_loading` fields and `tool_reference` blocks with the `anthropic-beta` header. Tool search is on by default behind a gateway (before v2.1.304 it needed `ENABLE_TOOL_SEARCH` of `true`, `auto`, or `auto:N`). On v2.1.305+ Claude Code can retry a request without tool search after a `400`/`422`, loading tools upfront.

### Exempt a Server from Deferral

Set `alwaysLoad: true` in a server's configuration (any server type) to load all its tools at session start regardless of tool search settings; use for a few tools needed every turn:

```json
{
  "mcpServers": {
    "core-tools": {
      "type": "http",
      "url": "https://mcp.example.com/mcp",
      "alwaysLoad": true
    }
  }
}
```

This makes startup wait for the server's tools, capped at the standard 5-second connect timeout (a remote server with a valid `cached` entry doesn't hold startup). Other servers connect in the background by default; set `MCP_CONNECTION_NONBLOCKING=0` to make startup wait for them too. Conversely, `"alwaysLoad": false` keeps all of a server's tools deferred, including tools its author marked to load upfront (v2.1.287+).

## MCP Prompts as Commands

Servers expose prompts as commands, listed as `/servername:promptname (MCP)`; `/mcp__servername__promptname [args]` also runs one (characters in the server name outside `A-Z a-z 0-9 _ -` become `_`). Arguments are space-separated tokens (split on whitespace). Prompts from a server named `anthropic-skills` don't appear (reserved for synced skills); rename the server.

```
/mcp__github__list_prs
/mcp__github__pr_review 456
/mcp__jira__create_issue login-bug high
```

## Environment Variables

| Variable                                  | Description                                                                                          |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `MCP_TIMEOUT`                             | Server startup timeout in ms; also a floor on the per-request timer for remote servers               |
| `MCP_TOOL_TIMEOUT`                        | Per-tool wall-clock timeout in ms (default about 28 hours)                                           |
| `MAX_MCP_OUTPUT_TOKENS`                   | Output token limit (default 25000)                                                                   |
| `ENABLE_TOOL_SEARCH`                      | Tool search behavior (`auto`, `auto:N`, `true`, `false`)                                             |
| `ENABLE_CLAUDEAI_MCP_SERVERS`             | Set `false` to disable claude.ai connectors                                                          |
| `CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT`       | Idle timeout in ms (default 5 min remote / 30 min stdio); `0` disables                               |
| `CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS`      | Threshold (ms) before long calls background (default 2 min); `0` disables and Claude waits for tasks |
| `CLAUDE_CODE_DISABLE_MCP_TASK_BACKGROUND` | `1` makes Claude wait for MCP task results                                                           |
| `CLAUDE_CODE_MAX_MCP_DESCRIPTION_LENGTH`  | Override the 4,096 / 16,384 character description limits (v2.1.280+)                                 |
| `MCP_DISCOVERY_CACHE`                     | `1` turns on cached discovery, `0` keeps it off                                                      |
| `MCP_CONNECTION_NONBLOCKING`              | `0` makes startup wait for all servers to connect                                                    |
| `MCP_SDK_GENERATION`                      | `v1` runs the v2 runtime in compatibility mode (v2.1.323+; weaker sign-in checks)                     |
| `MCP_PROTOCOL_NEGOTIATION`                | `auto` or `legacy` to control asking servers about the newer protocol revision                       |
| `MCP_CLIENT_SECRET`                       | OAuth client secret for non-interactive `claude mcp add --client-secret`                             |

## Managed MCP Configuration

For centralized control over which MCP servers users can connect to, see [Managed MCP configuration](https://code.claude.com/docs/en/managed-mcp). It covers deploying a fixed server set with `managed-mcp.json`, providing servers to every user with the `managedMcpServers` setting (ranks above every other scope), restricting servers with `allowedMcpServers` and `deniedMcpServers`, and what users see when a server is blocked. The details below are retained from the earlier local copy; the live page now only links to the managed MCP page, so they were not re-verified.

### Exclusive Control (`managed-mcp.json`)

System-wide file that takes exclusive control; users can't add, modify, or use other servers.

| Platform  | Location                                                   |
| --------- | ---------------------------------------------------------- |
| macOS     | `/Library/Application Support/ClaudeCode/managed-mcp.json` |
| Linux/WSL | `/etc/claude-code/managed-mcp.json`                        |
| Windows   | `C:\Program Files\ClaudeCode\managed-mcp.json`             |

### Policy Control (Allowlist/Denylist)

Each entry must have exactly one of `serverName`, `serverCommand`, or `serverUrl`:

```json
{
  "allowedMcpServers": [
    { "serverName": "github" },
    { "serverCommand": ["npx", "-y", "package"] },
    { "serverUrl": "https://mcp.company.com/*" }
  ],
  "deniedMcpServers": [{ "serverName": "dangerous-server" }]
}
```

- Denylist takes absolute precedence over allowlist
- `allowedMcpServers: undefined` (default) = no restrictions; `[]` = complete lockdown
- Command arrays must match exactly (command and all arguments in order)
- URL patterns support wildcards (`*`)

## Sources

- [MCP Documentation](https://code.claude.com/docs/en/mcp)
- [MCP Quickstart](https://code.claude.com/docs/en/mcp-quickstart)
- [MCP Registry](https://api.anthropic.com/mcp-registry/docs)
- [MCP Protocol](https://modelcontextprotocol.io/introduction)
- [Managed MCP Configuration](https://code.claude.com/docs/en/managed-mcp)
- [Channels](https://code.claude.com/docs/en/channels)
