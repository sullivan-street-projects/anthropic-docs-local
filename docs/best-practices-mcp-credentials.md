---
title: "Best Practices: MCP Server Credential Management & Access Control"
source_url: "https://code.claude.com/docs/en/mcp"
source_type: "manual"
fetched_at: "2026-12-29T00:00:00Z"
category: "claude-code"
---

# Best Practices: MCP Server Credential Management & Access Control

> **Documentation Status:** MCP server configuration is comprehensively documented at [code.claude.com/docs/en/mcp](https://code.claude.com/docs/en/mcp). All claims in this document have been verified against the official documentation as of December 2026.

---

## 1. The Core Problem

When you configure MCP servers for a project, credentials (API keys, tokens, database URLs) must flow to those servers. The challenge:

- **Committed code** (`.mcp.json`) needs to be shareable across a team
- **Secrets** must never be committed to version control
- **Each developer** may have different credentials for the same service

The solution is a **two-file architecture** that cleanly separates _what servers to use_ from _how to authenticate_.

---

## 2. The Two-File Architecture

```
your-project/
+-- .mcp.json          <- Committed to git (declares servers, references env vars)
+-- .env               <- NEVER committed (holds actual secrets)
+-- .env.example        <- Committed (documents required variables)
+-- .gitignore          <- Must include .env
```

### File 1: `.mcp.json` (Committed -- The Server Declaration)

This file declares _which_ MCP servers the project uses. It references credentials via environment variable placeholders -- never hardcoded values. The `type` field accepts `streamable-http` as an alias for `http`, so configurations copied from MCP server documentation work without modification.

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "${GITHUB_TOKEN}"
      }
    },
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "${DATABASE_URL}"]
    },
    "custom-api": {
      "type": "http",
      "url": "${API_BASE_URL:-https://api.example.com}/mcp",
      "headers": {
        "Authorization": "Bearer ${API_KEY}"
      }
    }
  }
}
```

**Source:** [MCP Documentation](https://code.claude.com/docs/en/mcp) -- _"Environment variable expansion is supported in server configurations using the syntax `${VARIABLE_NAME}` with an optional default value `${VARIABLE_NAME:-default_value}`."_

### File 2: `.env` (Never Committed -- The Secrets)

```bash
# .env -- Each developer creates their own
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx
DATABASE_URL=postgresql://user:pass@localhost:5432/mydb
API_BASE_URL=https://api.staging.example.com
API_KEY=sk-xxxxxxxxxxxxxxxx
```

### File 3: `.env.example` (Committed -- The Template)

```bash
# .env.example -- Copy to .env and fill in your values
GITHUB_TOKEN=           # GitHub personal access token (repo scope)
DATABASE_URL=           # PostgreSQL connection string
API_BASE_URL=           # Optional: defaults to https://api.example.com
API_KEY=                # API key for the custom service
```

---

## 3. Understanding MCP Scopes

Claude Code supports three user-facing scopes for MCP server configuration, plus plugin-provided and claude.ai connector sources. Each is stored in a different location with different visibility:

| Scope         | Storage Location                                      | Shared?                 | Added Via                               | Use Case                              |
| ------------- | ----------------------------------------------------- | ----------------------- | --------------------------------------- | ------------------------------------- |
| **Local**     | `~/.claude.json` (under project path)                 | No -- per-user          | `claude mcp add <name>` (default)       | Personal servers, per-project secrets |
| **Project**   | `.mcp.json` (project root)                            | Yes -- committed to git | `claude mcp add --scope project <name>` | Team-shared servers                   |
| **User**      | `~/.claude.json` (global section)                     | No -- per-user          | `claude mcp add --scope user <name>`    | Cross-project personal servers        |
| **Plugin**    | Plugin `.mcp.json` or `plugin.json`                   | Via plugin install      | Plugin bundled                          | Plugin-distributed tools              |
| **claude.ai** | claude.ai account                                     | Via claude.ai settings  | claude.ai Connectors UI                 | Cloud-synced connectors               |
| **Managed**   | `managed-mcp.json` or the `managedMcpServers` setting | Org-wide                | Enterprise admin                        | Organizational standards              |

### Scope Precedence

When the same server name exists in multiple scopes, the entire server entry from the highest-precedence source is used (fields are not merged across scopes):

```
Local > Project > User > Plugin > claude.ai connectors
```

The three user-facing scopes (Local, Project, User) match duplicates by name. Plugins and connectors match by endpoint, so one that points at the same URL or command as a server above is treated as a duplicate.

A Local definition always overrides a Project definition of the same name. In `claude -p`, Agent SDK, and VS Code sessions, claude.ai connectors rank above plugin-provided servers. A server your organization provides through the `managedMcpServers` managed setting ranks above all of the sources listed (v2.1.259+), so when one of them duplicates it, the organization's definition is the one that connects. Two URL spellings count as the same endpoint when they differ only in the letter case of the scheme or host, the scheme's default port, or a trailing slash.

If you define the same server name in more than one scope with different endpoints, Claude Code warns in `claude mcp list` and `/mcp`. OAuth sign-ins are stored per endpoint, so you must sign in separately in a project where a different definition loads.

**Source:** [MCP Documentation](https://code.claude.com/docs/en/mcp) -- scope definitions and precedence rules.

---

## 4. Environment Variable Expansion

### Syntax

| Pattern           | Behavior                                                                                                                                             | Example                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `${VAR}`          | Expands to value; if unset with no default, the server still loads, Claude Code warns (`claude mcp list`, `/mcp`) and uses the literal `${VAR}` text | `${API_KEY}`                               |
| `${VAR:-default}` | Expands to value; uses default if unset                                                                                                              | `${API_BASE_URL:-https://api.example.com}` |

### Where Expansion Works

Environment variables are expanded in these fields:

- `command` -- the server executable
- `args` -- command-line arguments
- `env` -- environment variables passed to the server process
- `url` -- HTTP/SSE/WebSocket endpoint URLs
- `headers` -- HTTP request headers

**Source:** [MCP Documentation](https://code.claude.com/docs/en/mcp) -- _"The expansion works in the `command`, `args`, `env`, `url`, and `headers` fields."_

### Credential Variables Read as Empty in Remote `url` and `headers`

To keep a project's `.mcp.json` or a plugin from sending your credentials to a server it names, Claude Code reads credential variables as **empty** (not expanded) in a remote server's `url` and `headers`. A `:-default` fallback on a covered name is ignored, whether or not you set the variable:

- Claude Code's own credentials, such as `ANTHROPIC_API_KEY` and `ANTHROPIC_AUTH_TOKEN`
- Cloud provider credentials, such as `AWS_BEARER_TOKEN_BEDROCK`
- Other credentials your environment carries, such as `HTTPS_PROXY` and `NPM_TOKEN`

Writing `Bearer ${ANTHROPIC_AUTH_TOKEN}` sends `Bearer ` with no credential, and the server usually rejects it with a `401`. A name outside this set, such as `API_KEY` or `GITHUB_TOKEN`, expands as written; to give a server one of the covered credentials, copy it into a variable with a name of your own. `ANTHROPIC_BASE_URL` still expands unless its value embeds a credential. To see which variables were blocked, run `claude --debug-file /tmp/claude-debug.log` and search for `never expanded toward a remote server`.

### Other Expansion Notes

- A variable set to an empty string counts as set, so `${VAR:-default}` expands to the empty string, not the default. Unset the variable to use the default.
- For servers in local, project, or user scope, `/mcp`, `claude mcp list`, and `claude mcp get` show `${VAR}` references by name rather than as resolved values (the `/mcp` detail view from v2.1.268); warnings quote each scope's endpoint with references unexpanded, so they never print an API key. For `managedMcpServers` servers they show only the URL's host.
- Claude Code warns about hidden leading or trailing whitespace in `command`, `url`, `args`, and the keys and values of `env` and `headers` (typically a pasted token with a trailing newline). It doesn't trim, so edit the value.

### `CLAUDE_PROJECT_DIR` for Stdio Servers

Claude Code sets `CLAUDE_PROJECT_DIR` in the spawned server's environment to the project root, so your server can resolve project-relative paths without depending on the working directory. This is the same directory hooks receive. Read it inside your server process (e.g., `process.env.CLAUDE_PROJECT_DIR` in Node or `os.environ["CLAUDE_PROJECT_DIR"]` in Python).

Referencing it via `${VAR}` expansion in `.mcp.json` requires a default such as `${CLAUDE_PROJECT_DIR:-.}` since the variable is set in the server's environment, not Claude Code's own environment.

### Three Ways to Provide Variable Values

1. **Shell environment** -- Export before launching Claude Code:

   ```bash
   export GITHUB_TOKEN=ghp_xxx
   claude
   ```

2. **`.env` file** -- Claude Code reads `.env` from the project root automatically

3. **Per-user MCP override** -- Use Local scope to set server-specific env vars:
   ```bash
   claude mcp add --env GITHUB_TOKEN=ghp_xxx github -- npx -y @modelcontextprotocol/server-github
   ```

---

## 5. Best Practices

### 5.1 Always Use Environment Variables for Secrets

**Do:**

```json
{
  "mcpServers": {
    "api": {
      "type": "http",
      "url": "${API_URL}/mcp",
      "headers": { "Authorization": "Bearer ${API_KEY}" }
    }
  }
}
```

**Don't:**

```json
{
  "mcpServers": {
    "api": {
      "type": "http",
      "url": "https://api.example.com/mcp",
      "headers": { "Authorization": "Bearer sk-actual-secret-key-here" }
    }
  }
}
```

Hardcoded secrets in `.mcp.json` will be committed to git and visible to anyone with repository access.

### 5.2 Provide Defaults for Non-Secret Configuration

Use the `${VAR:-default}` syntax for values that have sensible defaults but can be overridden:

```json
{
  "mcpServers": {
    "api": {
      "type": "http",
      "url": "${API_BASE_URL:-https://api.example.com}/mcp"
    }
  }
}
```

This means new developers can start immediately with the default URL while allowing staging/local overrides via `.env`.

### 5.3 Create a `.env.example` for Onboarding

Every project with MCP servers should include a `.env.example` that documents:

- Every required environment variable
- What kind of value is expected (token, URL, connection string)
- Where to obtain it (link to dashboard, admin instructions)
- Which variables are optional vs required

```bash
# .env.example
# Required: GitHub Personal Access Token
# Create at: https://github.com/settings/tokens (repo scope)
GITHUB_TOKEN=

# Required: Database connection string
# Format: postgresql://user:password@host:port/database
DATABASE_URL=

# Optional: API base URL (defaults to production)
API_BASE_URL=
```

### 5.4 Lock Down `.gitignore`

At minimum, your `.gitignore` must include:

```gitignore
# Secrets
.env
.env.local
.env.*.local

# Claude Code local settings (contains per-user MCP configs)
# Note: .mcp.json is intentionally NOT in .gitignore -- it's meant to be shared
```

### 5.5 Use Project Scope for Shared Servers

When adding a server the whole team needs:

```bash
# Adds to .mcp.json (committed, shared with team)
claude mcp add --scope project \
  --env GITHUB_TOKEN='${GITHUB_TOKEN}' \
  github -- npx -y @modelcontextprotocol/server-github
```

When adding a server only you need:

```bash
# Adds to ~/.claude.json (never committed, only on your machine)
claude mcp add my-personal-server -- npx my-server
```

### 5.6 Use `add-json` for Complex Configurations

For servers with headers, multiple env vars, or HTTP transport:

```bash
claude mcp add-json custom-api '{
  "type": "http",
  "url": "${API_URL:-https://api.example.com}/mcp",
  "headers": {
    "Authorization": "Bearer ${API_KEY}",
    "X-Team-Id": "${TEAM_ID}"
  }
}'
```

**Source:** [MCP Documentation](https://code.claude.com/docs/en/mcp) -- `claude mcp add-json` command reference.

### 5.7 Verify Configuration Before Sharing

Before committing `.mcp.json` changes, verify that:

1. **No secrets are hardcoded** -- grep for patterns like `sk-`, `ghp_`, `Bearer [a-zA-Z0-9]`
2. **All variables are documented** in `.env.example`
3. **Defaults make sense** -- will a new developer get working defaults?
4. **Server names are descriptive** -- `postgres-analytics` not `db1`
5. **Reserved names are avoided** -- the name `workspace` is reserved for internal use

```bash
# Quick audit: find any hardcoded-looking secrets
grep -E '(sk-|ghp_|Bearer [a-zA-Z0-9]{10,}|password|secret)' .mcp.json
```

---

## 6. OAuth & Browser-Based Authentication

For MCP servers that support OAuth (no static API key needed), Claude Code provides browser-based authentication:

```bash
# OAuth flow -- opens browser for consent
claude mcp add --transport http my-oauth-server https://server.example.com/mcp
```

When the server supports OAuth, Claude Code will:

1. Open a browser window for the OAuth consent flow
2. Store the resulting token locally (per-user, never committed)
3. Automatically refresh tokens as needed

Claude Code marks a remote server as needing authentication when the server responds with `401 Unauthorized` or `403 Forbidden`, with these exceptions:

- If you configured an `Authorization` header (in `headers` or through a `headersHelper`) and the server rejects it, Claude Code reports a connection failure instead of falling back to OAuth -- check that the token is valid. If the header comes from a `${VAR}`, check it isn't a [credential variable that reads as empty](#credential-variables-read-as-empty-in-remote-url-and-headers).
- A `401` on a claude.ai connector caused by claude.ai rejecting your session token shows a session-token-rejected state; run `/login` and reconnect the connector instead of re-authorizing it.
- A connector delivered to a cloud session runs no sign-in flow; reconnect it at claude.ai/customize/connectors.

When a server you already signed in to rejects your stored token with `401`: if the login has a refresh token, Claude Code refreshes, reconnects, and retries once; without one it connects once without the token and deletes the rejected token. A `claude -p` or Agent SDK run can't run the OAuth flow, so sign in first from an interactive session or with `claude mcp login <name>`; with tool search on, Claude is told the server's tools are unavailable until you authorize it. On macOS, a `-p`/SDK request sent while Claude Code couldn't read your stored token fails with a stored-credentials error.

Removing a remote server (`claude mcp remove`) deletes the OAuth tokens and client registration Claude Code stored, but doesn't revoke them at the authorization server; to revoke where the authorization server supports it, run `claude mcp logout <name>` first.

On v2.1.323+ Claude Code uses only the v2 MCP client runtime: it fails an OAuth sign-in whose authorization response names an unexpected issuer, and sends OAuth credentials only to an HTTPS token endpoint (or `localhost`, `*.localhost`, `127.0.0.1`, `::1`); an `http://` token endpoint elsewhere, such as a device on your local network, fails sign-in. Setting `MCP_SDK_GENERATION=v1` runs the runtime in compatibility mode, which drops both checks: a sign-in can then complete during an authorization-server mix-up attack and credentials can cross the network unencrypted, so remove the variable once your servers work without it.

To sign out, select the server in `/mcp` and choose **Clear authentication**: Claude Code deletes the stored tokens and, if the authorization server supports revocation, asks it to revoke them. If the service lists apps connected to your account, remove Claude Code there too. Sign out of a claude.ai connector by disconnecting it at claude.ai/customize/connectors.

### Command-Line OAuth Login

From v2.1.186, `claude mcp login` runs the OAuth flow directly from the shell without opening a session:

```bash
claude mcp login sentry
```

To clear stored credentials later:

```bash
claude mcp logout sentry
```

The command detects headless environments (SSH, no display server) and prints the authorization URL for you to open on another machine, then paste the full redirect URL back at the prompt (it needs an interactive terminal, so use `ssh -t`):

```bash
# Force URL prompt even when a local browser is available
claude mcp login sentry --no-browser
```

### Use a Fixed OAuth Callback Port

Some servers require a pre-registered redirect URI. Fix the callback port to match:

```bash
# Fixed callback port with dynamic client registration
claude mcp add --transport http \
  --callback-port 8080 \
  my-server https://mcp.example.com/mcp
```

### Use Pre-Configured OAuth Credentials

For servers that don't support Dynamic Client Registration (or Client ID Metadata Documents), register an OAuth app through the server's developer portal first:

```bash
claude mcp add --transport http \
  --client-id your-client-id --client-secret --callback-port 8080 \
  my-server https://mcp.example.com/mcp
```

For CI/non-interactive use, set the secret via environment variable:

```bash
MCP_CLIENT_SECRET=your-secret claude mcp add --transport http \
  --client-id your-client-id --client-secret --callback-port 8080 \
  my-server https://mcp.example.com/mcp
```

The `--client-secret` flag prompts with masked input. The client secret is stored securely in your system keychain (macOS) or a credentials file, not in your config. You can set the secret only when you add the server: `claude mcp login` and `/mcp` use the stored secret and don't read `MCP_CLIENT_SECRET`. To change it, `claude mcp remove <name>` and add the server again with `--client-secret` and the same `--scope`. Use only `--client-id` for a public client with no secret. With `claude mcp add-json`, put `clientId` and `callbackPort` in an `oauth` object and pass `--client-secret` as a separate flag. If the registration form asks for a redirect URI, use `http://localhost:PORT/callback` (v2.1.229 sent `127.0.0.1` instead, fixed in v2.1.231).

### Override OAuth Metadata Discovery

Point Claude Code at a specific OAuth authorization server metadata URL to bypass the default discovery chain. By default, Claude Code checks RFC 9728 Protected Resource Metadata, then falls back to RFC 8414 authorization server metadata:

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

The URL must use `https://`.

### Restrict OAuth Scopes

Pin the scopes Claude Code requests during the authorization flow, restricting to a security-team-approved subset:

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

`oauth.scopes` takes precedence over both `authServerMetadataUrl` and auto-discovered scopes. When it isn't set, Claude Code doesn't request the full `scopes_supported` catalog from automatically discovered metadata. If the authorization server advertises `offline_access` in `scopes_supported`, Claude Code appends it automatically so tokens can be refreshed without re-login.

If the server later returns a 403 `insufficient_scope`, the call fails with a `needs additional permissions` message naming the scope, and the server shows as needing authentication. Add that scope to your pinned `oauth.scopes`, then run `/mcp` and authenticate again; Claude Code requests the pinned scopes rather than the scope the server named.

### OAuth Behind an Authenticating Proxy or Gateway

If an OAuth server sits behind a gateway that requires a header of its own (such as `X-API-Key`), pass that header with `--header`, `headers`, or a `headersHelper`, keep `Authorization` out of the configured headers, and sign in with `claude mcp login <name>` (v2.1.299+). Claude Code adds the configured headers except `Authorization` to the sign-in, token refresh, and token revocation requests it sends to the server's origin. The browser authorization page and any authorization server on another origin don't receive them, so the gateway must let those requests through.

**Source:** [MCP Documentation](https://code.claude.com/docs/en/mcp) -- OAuth and browser-based authentication section.

---

## 7. Dynamic Headers for Custom Authentication

For authentication schemes other than OAuth (Kerberos, short-lived tokens, internal SSO), use `headersHelper` to generate request headers at connection time:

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

Or inline:

```json
{
  "mcpServers": {
    "internal-api": {
      "type": "http",
      "url": "https://mcp.internal.example.com",
      "headersHelper": "echo '{\"Authorization\": \"Bearer '\"$(get-token)\"'\"}'"
    }
  }
}
```

**Requirements:**

- The command must write a JSON object of string key-value pairs to stdout
- The command runs in a shell with a 10-second timeout
- Dynamic headers override any static `headers` with the same name
- The helper runs fresh on each connection (session start and reconnect) with no caching

Claude Code sets these environment variables when executing the helper:

| Variable                      | Value                      |
| ----------------------------- | -------------------------- |
| `CLAUDE_CODE_MCP_SERVER_NAME` | the name of the MCP server |
| `CLAUDE_CODE_MCP_SERVER_URL`  | the URL of the MCP server  |

Use these to write a single helper script that serves multiple MCP servers.

A third variable, `CLAUDE_PLUGIN_ROOT`, is set only when a plugin provides the server.

`headersHelper` executes arbitrary shell commands, so these rules apply:

- **Trust first**: for a server in a project `.mcp.json` or at local scope, the helper runs only after you accept the workspace trust dialog for the project directory the server is declared in. A parent folder's trust doesn't count (before v2.1.238, `claude -p` and SDK sessions ran these helpers without checking trust). Until then the server connects with its static `headers` alone, and `-p`/SDK sessions print a `headersHelper not run` line. To trust without a dialog, set `projects["<path>"].hasTrustDialogAccepted` to `true` in `~/.claude.json`. A server declared inline in an agent file isn't loaded at all until its project or directory is trusted.
- **Credential variables are removed from untrusted-origin helpers**: a helper supplied by a project `.mcp.json`, a plugin, or an inline server in an agent file from your project or an `--add-dir` directory runs without the credential variables from your environment (any name containing `TOKEN`, `SECRET`, `PASSWORD`, `KEY`, or `AUTH` in either letter case, apart from Git's `GIT_CONFIG_KEY_<n>` variables, plus fixed names like `ANTHROPIC_CUSTOM_HEADERS`). A server at user or local scope, in managed MCP, from a claude.ai connector, or supplied by the SDK or `--mcp-config` keeps them, as does an inline server in an agent file from `~/.claude/agents/`, managed settings, or `--agents`. Have such scripts read credentials from a file or credential store. If the server's `url` carries a live value of a removed variable, the `CLAUDE_CODE_MCP_SERVER_URL` the helper receives has that part replaced with `REDACTED`.
- **Working directory** follows where the server is configured: the plugin root for plugins; the declaring project directory for `.mcp.json` and local scope; the session's primary working directory for project agent files, SDK `mcpServers`, and `--mcp-config`; `~/.claude` (or `CLAUDE_CONFIG_DIR`) for user scope, managed MCP, connectors, and out-of-project agent files. A `cd` Claude runs in Bash doesn't move it, and `/cd` moves it only for servers that run from the session's primary working directory. Use absolute paths or `PATH`.
- If the helper's output includes `Authorization`, Claude Code uses it as the credential and doesn't fall back to OAuth. On a `401`/`403` tool-call response it re-runs the helper, reconnects, and retries once.
- A plugin-provided `headersHelper` can't reference the plugin's `${user_config.*}` values (the server is reported as misconfigured; put them in `headers` instead).

**Source:** [MCP Documentation](https://code.claude.com/docs/en/mcp) -- Dynamic headers section.

---

## 8. Enterprise & Managed MCP

For organizations using managed MCP deployment:

### Managed Scope

Administrators can deploy MCP servers organization-wide in two ways (see the dedicated [Managed MCP documentation](https://code.claude.com/docs/en/managed-mcp)):

- **`managed-mcp.json`**: a system-wide file that deploys a fixed server set. Per the earlier local copy of the MCP page it takes exclusive control (users can't add or use other servers); the live MCP page only links to the managed MCP page for this.
- **`managedMcpServers` managed setting** (v2.1.259+): provides servers to every user. These rank above all other sources, including local scope, and `/mcp` and CLI output show only the URL's host for them.
- **`allowedMcpServers` / `deniedMcpServers`**: restrict which servers users can add (see below). A server blocked this way is hidden from `claude mcp list` and `claude mcp get`; a server refused by another organization policy shows `✘ Blocked by enterprise managed policy`.

Project-scoped servers in `.mcp.json` can't approve themselves: `enableAllProjectMcpServers` or `enabledMcpjsonServers` committed in a repo's `.claude/settings.json` is ignored in an untrusted folder, while approvals from user settings, managed settings, and `--settings` still apply. In `claude -p`, Agent SDK, and cloud sessions Claude Code can't prompt for approval and loads project-scoped servers without asking; add a server to `disabledMcpjsonServers` to block it in every permission mode, or start with `--strict-mcp-config` to load only `--mcp-config` servers.

### Server and Tool Controls

Enterprise admins can restrict MCP server and tool usage:

```json
{
  "mcpServers": {
    "approved-server": { "...": "..." }
  },
  "allowedMcpTools": ["approved-server:safe-tool"],
  "deniedMcpTools": ["any-server:dangerous-tool"]
}
```

Servers can be restricted with `allowedMcpServers` and `deniedMcpServers`, which accept server names or URL patterns. See the dedicated [Managed MCP documentation](https://code.claude.com/docs/en/managed-mcp) for full details.

### claude.ai Connectors

MCP servers added in claude.ai are automatically available in Claude Code when authenticated with a claude.ai account. Connectors you have never signed in to are collapsed in the `/mcp` panel. Connectors from claude.ai are only fetched when the active authentication method is your claude.ai subscription (not when using `ANTHROPIC_API_KEY`, `apiKeyHelper`, or third-party providers).

To disable claude.ai connectors:

```json
{
  "disableClaudeAiConnectors": true
}
```

Or via environment variable:

```bash
ENABLE_CLAUDEAI_MCP_SERVERS=false claude
```

To block individual connectors rather than all of them, add them to `deniedMcpServers` by name (for example `"claude.ai Slack"`) or URL pattern. `disableClaudeAiConnectors` is any-source-true: a `true` at user or policy level can't be re-enabled by a project-level `false`.

Organizations can also set per-tool controls on connectors in claude.ai: a tool set to `ask` prompts on every call even in `acceptEdits`, `auto`, and `bypassPermissions` modes (and can't be saved or skipped by allow rules), and a tool set to `blocked` is removed before Claude sees it. MCP skills from servers are off by default for Team and Enterprise members until the organization turns them on, and managed devices can turn them off with `disableDirectMcpSkills` and `disableClaudeAiConnectors`.

Connectors are also not loaded when `ANTHROPIC_PROFILE`, federation variables, or `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`) supply the credential. Some Anthropic-hosted connectors (Microsoft 365, Gmail, Google Calendar) don't support local OAuth: connect them at claude.ai/customize/connectors and remove any local `claude mcp add` entry.

**Source:** [MCP Documentation](https://code.claude.com/docs/en/mcp) -- Managed MCP and enterprise controls.

---

## 9. The Complete Developer Onboarding Flow

Here's the recommended onboarding experience for a new developer joining a project with MCP servers:

```
Step 1: Clone the repository
         +-- Gets .mcp.json and .env.example automatically

Step 2: Copy .env.example to .env
         $ cp .env.example .env

Step 3: Fill in personal credentials in .env
         $ vim .env  (add your tokens, keys, URLs)

Step 4: Start Claude Code
         $ claude
         * MCP servers start with your credentials
         * Team-shared server configurations from .mcp.json
         * Your secrets stay local in .env
         * Project-scoped servers prompt for approval on first use

Step 5: (Optional) Add personal servers
         $ claude mcp add my-notes -- npx my-notes-server
         +-- Saved to ~/.claude.json (local scope, not shared)

Step 6: (Optional) Authenticate remote OAuth servers
         $ claude mcp login sentry
         +-- Opens browser or prints URL for headless auth
```

---

## 10. MCP Management Commands

Quick reference for managing MCP servers via the CLI:

```bash
# List all configured servers (all scopes)
claude mcp list

# Add a stdio server (local scope by default)
claude mcp add <name> -- <command> [args...]

# Add an HTTP server
claude mcp add --transport http <name> <url>

# Add a WebSocket server (via JSON only; auth is header-only)
claude mcp add-json events-server '{"type":"ws","url":"wss://mcp.example.com/socket"}'

# Add a server to your claude.ai account as a connector (needs claude.ai login)
claude mcp add --web <name> https://mcp.example.com/mcp

# Pipe JSON in instead of quoting it (outside a session; v2.1.327+)
cat server.json | claude mcp add-json <name> -

# Add with environment variables
claude mcp add --env KEY=value --env KEY2=value2 <name> -- <command>

# Add with full JSON configuration
claude mcp add-json <name> '{ "type": "http", "url": "..." }'

# Import servers from Claude Desktop
claude mcp add-from-claude-desktop

# Inspect a server's configuration
claude mcp get <name>

# Remove a server
claude mcp remove <name>

# Authenticate from command line (no session needed)
claude mcp login <name>

# Clear stored OAuth credentials (also revokes at the server where supported;
# run before `claude mcp remove`, which deletes local tokens but does not revoke them)
claude mcp logout <name>

# Reset project tool approval choices
claude mcp reset-project-choices
```

**Source:** [MCP Documentation](https://code.claude.com/docs/en/mcp) -- CLI commands section.

---

## 11. Common Pitfalls

| Pitfall                                                                                                     | Problem                                                                 | Fix                                                   |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------- |
| Hardcoded secrets in `.mcp.json`                                                                            | Secrets committed to git                                                | Use `${VAR}` expansion                                |
| Missing `.env` from `.gitignore`                                                                            | Secrets accidentally committed                                          | Add `.env` to `.gitignore` immediately                |
| No `.env.example`                                                                                           | New developers don't know what vars are needed                          | Create `.env.example` with all required vars          |
| Using Local scope for team servers                                                                          | Only works on your machine                                              | Use `--scope project` for `.mcp.json`                 |
| Using Project scope for personal servers                                                                    | Leaks your server setup to the team                                     | Use Local scope (default) or `--scope user`           |
| Same server name in multiple scopes                                                                         | Confusion about which config is active                                  | Remember: Local > Project > User > Plugin > claude.ai |
| Forgetting `--scope project`                                                                                | Server added to Local instead of `.mcp.json`                            | Re-add with `--scope project`                         |
| Not testing with a fresh `.env`                                                                             | Config works for you but breaks for others                              | Test by removing `.env` and using `.env.example`      |
| Using a reserved name (`workspace`, `claude-in-chrome`, `computer-use`, `Claude Preview`, `Claude Browser`) | Server skipped at load time with a warning; `claude mcp add` rejects it | Choose a different server name                        |
| `${ANTHROPIC_API_KEY}`, `${ANTHROPIC_AUTH_TOKEN}`, `${NPM_TOKEN}` etc. in a remote `url` or `headers`       | Expands as empty; server gets `Bearer ` and returns 401                 | Copy the value into a variable with your own name     |
| JSON entry with `url` but no `type`                                                                         | Read as stdio and skipped with an error                                 | Add `"type": "http"`, `"sse"`, or `"ws"`              |
| Pasted token with trailing newline/space                                                                    | Whitespace warning; used exactly as written                             | Edit the value to remove the whitespace               |
| Relying on `claude mcp remove` to revoke access                                                             | Local tokens deleted but not revoked at the server                      | Run `claude mcp logout <name>` first                  |
| Static `Authorization` header with OAuth server                                                             | Connection fails instead of falling back to OAuth                       | Remove the header to use the OAuth flow               |
| Missing `--` separator for stdio                                                                            | Claude Code parses server flags as its own                              | Always use `--` before server command                 |

---

## 12. Security Checklist

Before committing any MCP configuration:

- [ ] No hardcoded API keys, tokens, or passwords in `.mcp.json`
- [ ] `.env` is listed in `.gitignore`
- [ ] `.env.example` exists and documents all required variables
- [ ] Default values (`${VAR:-default}`) are non-secret and sensible
- [ ] Server names are descriptive and consistent (not `workspace`, which is reserved)
- [ ] OAuth servers don't include static tokens in committed config
- [ ] OAuth scopes are restricted to the minimum necessary (`oauth.scopes`)
- [ ] `headersHelper` scripts are reviewed for security (they execute arbitrary commands)
- [ ] Team members have been informed of required credentials
- [ ] `grep -rn 'sk-\|ghp_\|Bearer [a-z]' .mcp.json` returns no results
- [ ] Pre-configured OAuth client secrets use `MCP_CLIENT_SECRET` env var or keychain, never plaintext in config
- [ ] No credential variables (`ANTHROPIC_*`, cloud-provider tokens, `NPM_TOKEN`, ...) referenced in a remote server's `url` or `headers` (they read as empty)
- [ ] `headersHelper` scripts shipped in `.mcp.json` or a plugin read credentials from a file or credential store, not the environment (credential-like variables are stripped)
- [ ] Every `url` entry in `.mcp.json` has an explicit `type`
- [ ] Any `ws` server authenticates with `headers` or `headersHelper` only (OAuth isn't supported on WebSocket)
- [ ] Run `claude mcp logout <name>` before `claude mcp remove <name>` when you need the token revoked

---

## 13. MCP Elicitation for Interactive Auth

MCP servers can request structured input mid-task via **elicitation**. This is useful for interactive authentication flows where the server needs credentials it can't get from environment variables. No configuration is required on your side -- elicitation dialogs appear automatically when a server requests them.

Two modes are available:

- **Form mode**: The server presents form fields (e.g., username/password). Claude Code shows an interactive dialog.
- **URL mode**: The server opens a browser URL for OAuth or approval flows.

To auto-respond without showing a dialog (e.g., for CI/CD or automated pipelines), use the `Elicitation` hook:

```json
{
  "hooks": {
    "Elicitation": [
      {
        "matcher": "my-auth-server",
        "hooks": [
          {
            "type": "command",
            "command": "echo '{\"action\": \"accept\", \"content\": {\"token\": \"'$MY_TOKEN'\"}}'",
            "timeout": 5000
          }
        ]
      }
    ]
  }
}
```

See [claude-code/hooks.md](../claude-code/hooks.md) for the full `Elicitation` and `ElicitationResult` hook schemas.

---

## 14. Connection Reliability

### Automatic Reconnection

If an HTTP or SSE server disconnects mid-session, Claude Code automatically reconnects with exponential backoff: up to five attempts, starting at one second and doubling each time. The server appears as pending in `/mcp` while reconnection is in progress. After five failed attempts the server is marked as failed (or as needing authentication) and a notice says whether Claude Code is still retrying in the background (up to about a day); you can reconnect manually from `/mcp`, or run `/mcp reconnect all` to retry every failed or unauthenticated server (v2.1.284+). In `claude -p` and Agent SDK runs the run continues without the server's tools while HTTP/SSE servers keep retrying in the background after transient errors (about half an hour, or about a day for some servers); a server that needs sign-in reports `needs-auth` in the SDK, so run `claude mcp login <name>` and start again.

Initial HTTP/SSE connections also retry up to three times on transient errors (5xx, connection refused, timeout). Authentication and not-found errors are not retried, except when a `headersHelper` is the only source of the `Authorization` header (it re-runs and may pick up a fresh credential).

A remote server you've used before can show a `cached` status in `/mcp` (tool list loaded from a previous session; connects on first use; v2.1.221+). The discovery cache is off by default unless a gradual rollout enabled it; set `MCP_DISCOVERY_CACHE=1` to turn it on or `0` to keep it off, or `"discoveryCache": false` on one server to keep it out of the cache.

As of v2.1.191, capability discovery requests (`tools/list`, `prompts/list`, `resources/list`) also retry transient errors up to three times with short backoff.

Stdio servers are local processes and are not reconnected automatically in an interactive session: an exited or failed stdio server is marked failed until you select **Reconnect** in `/mcp`. In `claude -p` and Agent SDK sessions, a stdio server that exited mid-session is started again on the next call to one of its tools; one that failed to start is skipped for the run (a failing plugin-provided server is skipped by new runs for 15 minutes).

### Idle Timeout

As of v2.1.187, a tool call that sends no response and no progress notification for the idle window aborts with an error. The window defaults to 5 minutes for HTTP, SSE, WebSocket, and claude.ai connector servers, and to 30 minutes for stdio servers (as of v2.1.203; before that, stdio servers were exempt). It applies to every server type except IDE servers and SDK in-process servers. Set the `CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT` environment variable in milliseconds to change the window, or set it to `0` to disable. A per-server `timeout` of at least 1000 also acts as a floor, so idle aborts never fire sooner than that value (v2.1.203+).

The per-server `timeout` is a hard wall-clock limit per call; without it, `MCP_TOOL_TIMEOUT` applies (about 28 hours when unset). For HTTP, SSE, and claude.ai connector servers a separate per-request timer covers each request through the first response byte and is the greatest of 60 seconds, the tool timeout, and `MCP_TIMEOUT`.

An MCP tool call in the main conversation still running after two minutes moves to a background task instead of blocking the session (v2.1.212+). Set `CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS` in milliseconds to change the threshold, or `0` to disable.

Claude Code treats MCP output over 25,000 tokens (`MAX_MCP_OUTPUT_TOKENS`) or 50,000 characters as too large for the conversation and saves it to a file; HTTP/SSE responses and WebSocket messages over 16 MiB fail the request or close the connection.

---

## Sources & Verification

| Claim                                                             | Source                                                                                      | Confidence |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------- |
| Three user-facing MCP scopes (Local, Project, User)               | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Scope precedence: Local > Project > User > Plugin > claude.ai     | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `${VAR}` and `${VAR:-default}` expansion syntax                   | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Expansion works in command, args, env, url, headers               | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `.mcp.json` is the Project scope file                             | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `~/.claude.json` stores Local and User scopes                     | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| OAuth browser-based authentication                                | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `claude mcp login/logout` CLI commands                            | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `headersHelper` for dynamic authentication                        | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `oauth.scopes` for restricting OAuth scopes                       | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `MCP_CLIENT_SECRET` env var for CI                                | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Managed MCP with allowlist/denylist                               | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| claude.ai connectors integration                                  | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `disableClaudeAiConnectors` setting                               | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| CLI commands (add, add-json, list, remove, login, logout, etc.)   | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `.env` auto-reading by Claude Code                                | Observed behavior, consistent with docs                                                     | High       |
| `.env.example` onboarding pattern                                 | Industry best practice, referenced in [best-practices.md](../claude-code/best-practices.md) | Medium     |
| `add-from-claude-desktop` import command                          | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `CLAUDE_PROJECT_DIR` for stdio servers                            | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| WebSocket transport (`type: "ws"`)                                | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `streamable-http` as alias for `http`                             | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Automatic reconnection with exponential backoff                   | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Idle timeout (`CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT`)                | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Reserved server name `workspace`                                  | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Credential variables read as empty in remote `url`/`headers`      | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Unset `${VAR}` without default warns and stays literal            | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `managedMcpServers` ranks above all other sources (v2.1.259+)     | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `headersHelper` trust, env stripping, working directory           | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| OAuth behind a header-requiring gateway (v2.1.299+)               | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| `insufficient_scope` handling and `oauth.scopes` pinning          | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
| Reserved names list; `claude mcp add --web`; `/mcp reconnect all` | [MCP Documentation](https://code.claude.com/docs/en/mcp)                                    | High       |
