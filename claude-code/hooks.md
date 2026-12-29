---
title: "Claude Code Hooks"
source_url: "https://code.claude.com/docs/en/hooks"
source_type: "manual"
fetched_at: "2026-12-29T00:00:00Z"
category: "claude-code"
---

# Claude Code Hooks

Hooks are user-defined shell commands, HTTP endpoints, MCP tool calls, LLM prompts, or agents that execute automatically at specific points in Claude Code's lifecycle. Claude Code fires the same hook events wherever it runs: terminal sessions, IDE extensions, the Desktop app, and cloud sessions. A plugin can also register hooks as JavaScript functions that run in Claude Code's own process (a "mod"); those are covered in the plugins/mods docs, not here. Use this reference to look up event schemas, configuration options, JSON input/output formats, and advanced features like async hooks, HTTP hooks, and MCP tool hooks.

## Hook Lifecycle

Hooks fire at specific points during a Claude Code session. When an event fires and a matcher matches, Claude Code passes JSON context about the event to your hook handler. For command hooks, input arrives on stdin. For HTTP hooks, it arrives as the POST request body. Your handler can then inspect the input, take action, and optionally return a decision. Some events fire once per session, while others fire repeatedly inside the agentic loop. Events fall into three cadences: per session (`SessionStart`, `SessionEnd`), per turn (`UserPromptSubmit`, `Stop`, `StopFailure`, `Interrupt`), and on every tool call in the agentic loop (`PreToolUse`, `PostToolUse`; `EndConversation` calls skip both).

## Hook Events (35 Total)

| Event                 | Description                                                        | Matcher                                                                                                                                                                                                                                                                        | Fires                      |
| --------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `SessionStart`        | Session begins or resumes                                          | `startup`, `resume`, `clear`, `compact`, `fork`                                                                                                                                                                                                                                | Once per session           |
| `Setup`               | `claude --init-only` or `claude -p --init`/`--maintenance`         | `init`, `maintenance`                                                                                                                                                                                                                                                          | Once                       |
| `InstructionsLoaded`  | CLAUDE.md or `.claude/rules/*.md` loaded into context              | `session_start`, `nested_traversal`, `path_glob_match`, `include`, `compact`                                                                                                                                                                                                   | Session start + lazy loads |
| `UserPromptSubmit`    | Before Claude processes user input                                 | No matcher support                                                                                                                                                                                                                                                             | Each user message          |
| `UserPromptExpansion` | User-typed command expands into prompt (e.g., `/skill`); can block   | Command names                                                                                                                                                                                                                                                                  | Each expansion             |
| `PreSkillShellCommand` | Before a skill's injected shell command (`` !`cmd` `` / ```` ```! ```` block) runs (can block) | Tool that runs the command: `Bash`, `PowerShell` | Each injected command |
| `PreToolUse`          | Before tool executes (can block)                                   | Tool name                                                                                                                                                                                                                                                                      | Each tool call             |
| `PermissionRequest`   | Permission dialog appears                                          | Tool name                                                                                                                                                                                                                                                                      | Each permission prompt     |
| `PermissionDenied`    | Auto mode classifier denies tool                                   | Tool name                                                                                                                                                                                                                                                                      | Auto mode denials          |
| `PostToolUse`         | After tool succeeds                                                | Tool name                                                                                                                                                                                                                                                                      | Each tool call             |
| `PostToolUseFailure`  | After tool fails                                                   | Tool name                                                                                                                                                                                                                                                                      | Each failed tool call      |
| `PostToolBatch`       | Full batch of parallel tool calls resolves                         | No matcher support                                                                                                                                                                                                                                                             | Before next model call     |
| `Notification`        | Notification events fire                                           | `permission_prompt`, `idle_prompt`, `auth_success`, `auth_storage_failure`, `elicitation_dialog`, `elicitation_url_dialog`, `elicitation_complete`, `elicitation_response`, `agent_needs_input`, `agent_completed`, `quota_auto_resume_fired`, `quota_auto_resume_stale`, `quota_auto_resume_disabled`, `plugin_notification` | Various                    |
| `MessageDisplay`      | Assistant message text is displayed                                | No matcher support                                                                                                                                                                                                                                                             | Each display               |
| `SubagentStart`       | Subagent spawned                                                   | Agent type                                                                                                                                                                                                                                                                     | Each subagent spawn        |
| `SubagentStop`        | Subagent finishes                                                  | Agent type                                                                                                                                                                                                                                                                     | Each subagent finish       |
| `Stop`                | Main Claude finishes responding                                    | No matcher support                                                                                                                                                                                                                                                             | Each response              |
| `StopFailure`         | Turn ends due to API error                                         | Error type: `rate_limit`, `authentication_failed`, `oauth_org_not_allowed`, `account_on_hold`, `billing_error`, `cloud_credential_error`, `invalid_request`, `model_not_found`, `server_error`, `max_output_tokens`, `unknown`                                   | API errors                 |
| `Interrupt`           | An interrupt (e.g., `Esc`) ends the main conversation's turn (v2.1.335+); output/exit code ignored except `terminalSequence` | Interrupt source: `user`, `session`, `system` | Interrupted turns |
| `TeammateIdle`        | Agent team teammate about to go idle                               | Teammate role                                                                                                                                                                                                                                                                  | Agent teams                |
| `TaskCreated`         | Task created via TaskCreate tool                                   | No matcher support                                                                                                                                                                                                                                                             | Task creation              |
| `TaskCompleted`       | Task marked as completed                                           | No matcher support                                                                                                                                                                                                                                                             | Task completion            |
| `CwdChanged`          | Working directory changes                                          | No matcher support                                                                                                                                                                                                                                                             | Directory changes          |
| `DirectoryAdded`      | A working directory is added mid-session                           | `slash_command`, `register_repo_root`                                                                                                                                                                                                                                          | Directory added            |
| `FileChanged`         | Watched file changes on disk                                       | Literal filenames (basename)                                                                                                                                                                                                                                                   | File modifications         |
| `ConfigChange`        | Configuration file changes during session                          | `user_settings`, `project_settings`, `local_settings`, `policy_settings`, `skills`                                                                                                                                                                                             | Config changes             |
| `WorktreeCreate`      | Worktree being created via `--worktree`, `isolation: "worktree"`, or for a background session | No matcher support                                                                                                                                                                                                                                                             | Worktree creation          |
| `WorktreeRemove`      | Worktree that a `WorktreeCreate` hook created is being removed     | No matcher support                                                                                                                                                                                                                                                             | Worktree removal           |
| `PreCompact`          | Before context compaction                                          | `manual`, `auto`                                                                                                                                                                                                                                                               | Each compaction            |
| `PostCompact`         | After context compaction                                           | `manual`, `auto`                                                                                                                                                                                                                                                               | Each compaction            |
| `PreModelSwitch`      | Before Claude Code applies a requested model switch (can block)    | Canonical model name (e.g., `claude-opus-5`, `claude-opus-4-6\|claude-opus-5`, `.*opus.*`)                                                                                                                                                                                     | Before model changes       |
| `PostModelSwitch`     | After the session's model changes, including auto-switches         | Canonical model name                                                                                                                                                                                                                                                           | After model changes        |
| `Elicitation`         | MCP server requests user input                                     | MCP server name                                                                                                                                                                                                                                                                | MCP elicitation requests   |
| `ElicitationResult`   | User responds to MCP elicitation                                   | MCP server name                                                                                                                                                                                                                                                                | MCP elicitation responses  |
| `SessionEnd`          | Session terminates                                                 | `clear`, `resume`, `logout`, `prompt_input_exit`, `other`                                                                                                                                                                                       | Once per session           |

## Hook Types

### Command Hooks (`type: "command"`)

Execute shell scripts. Receive JSON input on stdin, communicate via exit codes and stdout/stderr.

```json
{
  "type": "command",
  "command": "./scripts/validate.sh",
  "timeout": 30,
  "shell": "bash"
}
```

**Exec form vs Shell form:**

- **Exec form** (when `args` present): Direct executable spawn, no shell interpretation
- **Shell form** (when `args` absent): Shell tokenization, pipes, `&&`, globs allowed

Prefer exec form for any hook that references a path placeholder (`${CLAUDE_PROJECT_DIR}`, `${CLAUDE_PLUGIN_ROOT}`, `${CLAUDE_PLUGIN_DATA}`); in shell form wrap each placeholder in double quotes. On Windows, exec form needs `command` to resolve to a real executable (not a `.cmd`/`.bat` shim). In plugin hooks, `${user_config.*}` is substituted in exec form only; in shell form read `$CLAUDE_PLUGIN_OPTION_<KEY>` instead (a shell-form hook referencing `${user_config.*}` errors).

### HTTP Hooks (`type: "http"`)

Send JSON input as POST request body to an HTTP endpoint. The response body is parsed as JSON output.

```json
{
  "type": "http",
  "url": "https://hooks.example.com/pre-tool-use",
  "timeout": 10,
  "headers": {
    "Authorization": "Bearer $MY_TOKEN"
  },
  "allowedEnvVars": ["MY_TOKEN"]
}
```

HTTP hook error handling differs from command hooks: non-2xx responses, connection failures, and timeouts all produce non-blocking errors (unless `onFailure: "block"` is set). A 2xx response with an empty body is success; a 2xx JSON object body is parsed with the same schema as command-hook JSON output; a 2xx plain-text body is a non-blocking error and is not added to context. To block a tool call, return a 2xx response with a JSON body containing the appropriate decision fields. Admins can restrict HTTP hooks with the `allowedHttpHookUrls` and `httpHookAllowedEnvVars` settings (allowlists; when defined, only matching URLs run and only listed env vars are interpolated into headers).

### MCP Tool Hooks (`type: "mcp_tool"`)

Call a tool on a connected MCP server. The hook input is available via `${path}` substitution in the `input` field.

```json
{
  "type": "mcp_tool",
  "server": "my-server",
  "tool": "validate",
  "input": { "file": "${tool_input.file_path}" },
  "timeout": 600
}
```

For a plugin-bundled MCP server, `server` is the scoped name `plugin:<plugin-name>:<server-name>`. Claude Code reads the tool's text content like command-hook stdout; `isError: true` is a non-blocking error unless `onFailure: "block"`. On blocking-capable events (e.g. `PreToolUse`, `Stop`) Claude Code waits for a still-connecting server (up to `MCP_TIMEOUT` and the hook's `timeout`); on observational events it does not. `SessionStart` at launch (including `--continue`/`--resume`) and every `Setup` fire before MCP servers are available, so their `mcp_tool` hooks are skipped (use a command hook); `SessionStart` after `/clear` or compaction does run them. A server in the `cached` status connects when the hook calls its tool; if it isn't connected then, the hook fails (the hook never starts an OAuth flow, so authenticate the server from `/mcp` first). If Claude Code can't read the tool's answer because it was too large (`gave no answer that could be read` / `answered without its text`), the hook gives no verdict: on `PreToolUse` the checked tool call is refused, on other events it is a non-blocking error; return less data or change the hook's `tool`/`input`.

### Prompt-Based Hooks (`type: "prompt"`)

Single LLM turn for decision-making. The model responds with `{"ok": true}` or `{"ok": false, "reason": "...", "impossible": true|false}`. If `$ARGUMENTS` is absent from the prompt, the input JSON is appended. `model` defaults to the model Claude Code uses for background functionality. `continueOnBlock: true` feeds an `ok: false` reason back to Claude and continues instead of ending the turn (applies to `PreToolUse`, `PostToolUse`, `TeammateIdle`, `TaskCompleted` at end of a teammate turn). `impossible: true` with `ok: false` on `Stop`/`SubagentStop` lets the turn end instead of feeding the reason back. `ok: false` on `PermissionRequest` does not deny; on `PermissionDenied` it has no effect.

```json
{
  "type": "prompt",
  "prompt": "Check if this edit follows our coding standards",
  "model": "claude-haiku-4-5",
  "timeout": 30
}
```

### Agent-Based Hooks (`type: "agent"`)

Experimental (behavior may change; prefer command hooks for production). Spawns a subagent for multi-turn verification that can use tools like Read, Grep, and Glob; up to 50 turns, then returns `{"ok": true/false}`. `ok: false` is handled like a prompt hook with `continueOnBlock: true`; agent hooks have no `continueOnBlock` field.

**Which events support which handler types:** all five types (`command`, `http`, `mcp_tool`, `prompt`, `agent`): `PreToolUse`, `PostToolUse`, `PostToolUseFailure`, `PostToolBatch`, `PermissionDenied`, `Stop`, `SubagentStop`, `TaskCreated`, `TaskCompleted`, `TeammateIdle`, `UserPromptSubmit`, `UserPromptExpansion`. `PermissionRequest`: all except `agent`. `command`/`http`/`mcp_tool` only (no prompt/agent): `ConfigChange`, `CwdChanged`, `DirectoryAdded`, `Elicitation`, `ElicitationResult`, `FileChanged`, `InstructionsLoaded`, `MessageDisplay`, `Notification`, `PostCompact`, `PostModelSwitch`, `PreCompact`, `PreModelSwitch`, `PreSkillShellCommand`, `SessionEnd`, `StopFailure`, `SubagentStart`, `WorktreeCreate`, `WorktreeRemove`. `Setup`: `command` only. `SessionStart`: `command` and `mcp_tool` only.

```json
{
  "type": "agent",
  "prompt": "Verify the test suite still passes after this change",
  "timeout": 60
}
```

## Configuration

Hooks are defined in JSON settings files. The configuration has three levels of nesting:

1. **Event level**: Which lifecycle event triggers the hook
2. **Matcher level**: Which specific events to match (regex pattern)
3. **Handler level**: What to execute when the hook fires

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "./scripts/lint-check.sh",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
```

## Configuration Locations

| Location                      | Scope                     | Shareable                      |
| ----------------------------- | ------------------------- | ------------------------------ |
| `~/.claude/settings.json`     | All your projects         | No, local to your machine      |
| `.claude/settings.json`       | Single project            | Yes, can be committed to repo  |
| `.claude/settings.local.json` | Single project            | No, gitignored                 |
| Managed policy settings       | Organization-wide         | Yes, admin-controlled          |
| Plugin `hooks/hooks.json`     | When plugin is enabled    | Yes, bundled with plugin       |
| Skill frontmatter             | While skill is active     | Yes, defined in skill file     |
| Subagent frontmatter          | While subagent is running | Yes, defined in subagent file  |

Hooks from settings files, managed policy, and plugins also run inside subagents (tool events carry `agent_id`/`agent_type`). Cloud sessions do not read your local `~/.claude/settings.json`.

For enterprise administrators, `allowManagedHooksOnly` blocks user, project, local, and plugin hooks (plugins force-enabled in managed `enabledPlugins` are exempt), narrows `statusLine` and `fileSuggestion` to managed settings, and disables plugins with a `command` source (v2.1.229+) unless `disableCommandPluginSources` is `false`. Hook entries merge across settings levels; `disableAllHooks` outside managed settings cannot disable managed hooks. If a handler's working directory no longer exists, command hooks fall back to the session start directory, project root, home, then temp dir.

## Hooks in Skills and Agents

Hooks can be defined directly in skills and subagents using frontmatter. These hooks are scoped to the component's lifecycle and only run when that component is active.

All hook events are supported. For subagents, `Stop` hooks are automatically converted to `SubagentStop`. Skill hooks do not run before the skill is invoked and are removed on exit, `/clear`, or `/resume`. Frontmatter hooks in a project subagent run only after the workspace trust dialog is accepted (`-p` does not count); the `strictPluginOnlyCustomization` managed setting can lock hooks to plugins/managed settings so a non-plugin skill's frontmatter hooks do not run. If a skill's hooks don't fire, run `/hooks` and search the debug log for `registers none of its hooks`.

**Per-source limits (Claude Code v2.1.304+):** each skill source — the project, the personal skills folder, and each plugin — can register at most **1,024 hooks per session**, and its matchers can total at most **16,384 characters**. A handler defined in more than one settings file runs once (duplicates are de-duplicated).

```yaml
---
name: secure-operations
description: Perform operations with security checks
hooks:
  PreToolUse:
    - matcher: "Bash"
      hooks:
        - type: command
          command: "./scripts/security-check.sh"
---
```

## Hook Handler Fields

### Common Fields

| Field           | Required | Description                                                                                                                          |
| --------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `type`          | Yes      | `"command"`, `"http"`, `"mcp_tool"`, `"prompt"`, or `"agent"`                                                                        |
| `if`            | No       | One permission rule to filter (e.g., `"Bash(git *)"`, `"Edit(*.ts)"`); no `&&`, `\|\|`, or list syntax. Evaluated only on `PreToolUse`, `PostToolUse`, `PostToolUseFailure`, `PermissionRequest`, `PermissionDenied`, `PreSkillShellCommand`; on other events a hook with `if` does not run. `Edit(src/**)` matches only `src/` in the cwd (use `**/src/**` for any depth) |
| `timeout`       | No       | Seconds before canceling (not enforced on `async: true` command hooks). Defaults: 600 command/http/mcp_tool, 30 prompt, 60 agent; lowered to 30 on `UserPromptSubmit`, `Interrupt`, `PreModelSwitch`, `PostModelSwitch` and 10 on `MessageDisplay`; `SessionEnd` hooks share a 1.5 s budget (raised to the largest per-hook `timeout`, up to 60 s) |
| `statusMessage` | No       | Custom spinner message displayed while hook runs                                                                                     |
| `once`          | No       | If `true`, removes the hook after its first successful run (skill frontmatter only; ignored in settings files and agent frontmatter) |

### Command Hook Fields

| Field         | Required | Description                                                 |
| ------------- | -------- | ----------------------------------------------------------- |
| `command`     | Yes      | Shell command to execute                                    |
| `args`        | No       | Argument list for exec form (no shell interpretation)       |
| `shell`       | No       | `"bash"` (Git Bash on Windows, `sh` on macOS/Linux) or `"powershell"`; defaults to bash, or PowerShell on Windows without Git Bash. Ignored when `args` is set |
| `async`       | No       | If `true`, runs in background without blocking              |
| `asyncRewake` | No       | If `true`, runs in background and wakes Claude on exit 2 (stderr, or stdout if stderr empty, shown as a system reminder) |
| `onFailure`   | No       | `"continue"` or `"block"`: whether the triggering action proceeds when the hook fails (requires v2.1.295+; also valid on `http` hooks, and on `mcp_tool` hooks from v2.1.328) |

### HTTP Hook Fields

| Field            | Required | Description                                                                      |
| ---------------- | -------- | -------------------------------------------------------------------------------- |
| `url`            | Yes      | URL to send the POST request to                                                  |
| `headers`        | No       | Additional HTTP headers as key-value pairs. Values support env var interpolation |
| `allowedEnvVars` | No       | List of env var names that may be interpolated into header values; unlisted references become empty strings, so it is required for any interpolation |
| `onFailure`      | No       | `"continue"` or `"block"` (see "Block the action when a hook fails") |

### MCP Tool Hook Fields

| Field    | Required | Description                                                |
| -------- | -------- | ---------------------------------------------------------- |
| `server` | Yes      | Configured MCP server name                                 |
| `tool`   | Yes      | Tool name on that server                                   |
| `input`  | No       | Tool arguments with `${path}` substitution from hook input |
| `onFailure` | No    | `"continue"` or `"block"` (v2.1.328+)                      |

### Prompt and Agent Hook Fields

| Field    | Required | Description                                                      |
| -------- | -------- | ---------------------------------------------------------------- |
| `prompt` | Yes      | Prompt text. Use `$ARGUMENTS` as placeholder for hook input JSON |
| `model`  | No       | Model to use for evaluation. Defaults to the model Claude Code uses for background functionality |

## Matcher Patterns

Matcher evaluation types:

- `"*"`, `""`, or omitted = match all
- Only letters, digits, `_`, `-`, spaces, commas, and pipes = exact string, or a list of exact strings separated by `|` or `,` (e.g., `Edit|Write`, `Edit, Write`)
- Any other character = JavaScript regex, unanchored (`RegExp.prototype.test`): `Edit.*` matches `Edit` and `NotebookEdit`; use `^Edit$` for whole-string
- `FileChanged` and `StopFailure` use a narrower exact set (letters, digits, `_`, `|` only); a hyphen, space, or comma there puts the matcher on the regex path and only `|` separates alternatives
- A `matcher` on an event without matcher support is silently ignored

| Event                                                                                                                                                           | What Matcher Filters         | Example Matcher Values                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `PreToolUse`, `PostToolUse`, `PostToolUseFailure`, `PermissionRequest`, `PermissionDenied`                                                                      | Tool name                    | `Bash`, `Edit\|Write`, `mcp__.*`                                                                                                                                                                                                                                               |
| `PreSkillShellCommand`                                                                                                                                          | Tool that runs the command   | `Bash`, `PowerShell`                                                                                                                                                                                                                                                           |
| `SessionStart`                                                                                                                                                  | How session started          | `startup`, `resume`, `clear`, `compact`, `fork`                                                                                                                                                                                                                                |
| `Setup`                                                                                                                                                         | CLI flag                     | `init`, `maintenance`                                                                                                                                                                                                                                                          |
| `SessionEnd`                                                                                                                                                    | Why session ended            | `clear`, `resume`, `logout`, `prompt_input_exit`, `other`                                                                                                                                                                                       |
| `FileChanged`                                                                                                                                                   | Literal filenames (basename) | `.envrc`, `.env`                                                                                                                                                                                                                                                               |
| `Notification`                                                                                                                                                  | Notification type            | `permission_prompt`, `idle_prompt`, `auth_success`, `auth_storage_failure`, `elicitation_dialog`, `elicitation_url_dialog`, `elicitation_complete`, `elicitation_response`, `agent_needs_input`, `agent_completed`, `quota_auto_resume_fired`, `quota_auto_resume_stale`, `quota_auto_resume_disabled`, `plugin_notification` |
| `DirectoryAdded`                                                                                                                                                | How directory was added      | `slash_command`, `register_repo_root`                                                                                                                                                                                                                                          |
| `SubagentStart`, `SubagentStop`                                                                                                                                 | Agent type                   | `general-purpose`, `Explore`, `Plan`, custom agent names, or plugin-scoped names like `^my-plugin:reviewer$`                                                                                                                                                                                                                               |
| `PreCompact`, `PostCompact`                                                                                                                                     | What triggered compaction    | `manual`, `auto`                                                                                                                                                                                                                                                               |
| `PreModelSwitch`, `PostModelSwitch`                                                                                                                             | Canonical model name         | `claude-opus-5`, `claude-opus-4-6\|claude-opus-5`, `.*opus.*`                                                                                                                                                                                                                  |
| `ConfigChange`                                                                                                                                                  | Configuration source         | `user_settings`, `project_settings`, `local_settings`, `policy_settings`, `skills`                                                                                                                                                                                             |
| `Elicitation`, `ElicitationResult`                                                                                                                              | MCP server name              | Server-specific elicitation events                                                                                                                                                                                                                                             |
| `StopFailure`                                                                                                                                                   | Error type                   | `rate_limit`, `authentication_failed`, `account_on_hold`, `billing_error`, `cloud_credential_error`, `oauth_org_not_allowed`, `invalid_request`, `model_not_found`, `server_error`, `max_output_tokens`, `unknown`                                               |
| `Interrupt`                                                                                                                                                     | Interrupt source             | `user`, `session`, `system` |
| `InstructionsLoaded`                                                                                                                                            | Load reason                  | `session_start`, `nested_traversal`, `path_glob_match`, `include`, `compact`                                                                                                                                                                                                   |
| `UserPromptExpansion`                                                                                                                                           | Command name                 | Expanded command names                                                                                                                                                                                                                                                         |
| `UserPromptSubmit`, `Stop`, `TeammateIdle`, `TaskCreated`, `TaskCompleted`, `WorktreeCreate`, `WorktreeRemove`, `PostToolBatch`, `MessageDisplay`, `CwdChanged` | No matcher support           | Always fires on every occurrence                                                                                                                                                                                                                                               |

### Match MCP Tools

MCP server tools appear as regular tools in tool events. MCP tools follow the naming pattern `mcp__<server>__<tool>`:

- `mcp__memory__create_entities`: Memory server's create entities tool
- `mcp__filesystem__read_file`: Filesystem server's read file tool
- `mcp__github__search_repositories`: GitHub server's search tool

Use regex patterns to target specific MCP tools or groups:

- `mcp__memory__.*` matches all tools from the `memory` server
- `mcp__.*__write.*` matches any tool whose name starts with `write` from any server
- The `.*` is required: `mcp__memory` alone is an exact string and matches no tool
- Plugin-bundled MCP servers use a scoped name: `mcp__plugin_<plugin-name>_<server-name>__<tool>` (e.g., `mcp__plugin_my-plugin_db__.*`); a matcher on the bare server key never fires

### Match Monitor Commands

A `PreToolUse` or `PermissionRequest` hook with a `Bash` matcher (including `Bash|PowerShell`, `^Bash$`, `Bash.*`) also runs on commands started by the Monitor tool (v2.1.314+), but its `allow` and `updatedInput` have no effect on them (deny/ask still work). To allow or rewrite a Monitor command use a matcher that includes Monitor (`Bash|Monitor`, `.*`, or none) and `if` such as `Monitor(tail *)`. A `Bash` matcher doesn't run for WebSocket watches, and `PostToolUse` with a `Bash` matcher doesn't run for Monitor.

### Bash `if` Condition Matching

The `if` field uses permission rule syntax for fine-grained filtering:

| Pattern       | Command                | Matches? | Why                       |
| ------------- | ---------------------- | -------- | ------------------------- |
| `Bash(git *)` | `FOO=bar git push`     | Yes      | Assignments stripped      |
| `Bash(git *)` | `npm test && git push` | Yes      | Each subcommand checked   |
| `Bash(rm *)`  | `echo $(rm -rf /)`     | Yes      | Commands in `$()` checked |
| `Bash(rm *)`  | `echo $(date)`         | No       | No subcommand matches     |

Leading `VAR=value` assignments are stripped. A pattern that specifies more than the command name (e.g., `Bash(git push *)`) still runs the hook on `$()`, backticks, or `$VAR`. When Claude Code can't split the command into subcommands it runs the hook regardless, so the `if` filter is best-effort; use the permission system for hard allow/deny.

## Exit Codes

| Code  | Behavior                                                                                           |
| ----- | -------------------------------------------------------------------------------------------------- |
| `0`   | Success. JSON on stdout is applied; the action proceeds unless the JSON blocks it                  |
| `2`   | Blocking error on events that can block (stderr is the reason). Cannot be combined with JSON to allow |
| Other | Non-blocking error (action proceeds) unless the hook has `onFailure: "block"`                      |

Stdout/exit-code combinations (for an event such as `PreToolUse`):

- Valid JSON object + exit 0: fields apply. + exit 2: blocking error; fields still read but `PreToolUse` stays blocked even with `"allow"` or `continue: false`. + other code: the JSON alone decides (exit code ignored).
- Invalid or schema-failing JSON: exit 0 or other = non-blocking error; exit 2 = still blocks, stderr is the reason.
- Plain text or nothing: exit 0 = success; exit 2 = blocking error; other = non-blocking error.
- Stdout counts as JSON only when it is exactly one JSON object (one or several lines) with nothing else around it; a startup `echo` from a shell profile breaks parsing. Plain-text stdout on exit 0 is added as context on `UserPromptSubmit`, `UserPromptExpansion`, `SessionStart`, and `PostModelSwitch`; on `PreCompact` it becomes compaction-summary instructions. Claude never sees stderr from an exit-0 hook.
- Special cases: `WorktreeCreate` any non-zero exit fails creation; `WorktreeRemove` non-zero fails removal if the directory still exists; for `Stop`, `SubagentStop`, `TaskCompleted`, `TeammateIdle` and a plugin's `UserPromptSubmit`, blank stdout with stderr containing `No such file` or `can't open` is treated as a missing script (exit 2 becomes non-blocking); `Elicitation`/`ElicitationResult` apply `hookSpecificOutput` only on exit 0; events that discard output (e.g. `StopFailure`) still honor `terminalSequence`.

### Timeouts

Apart from `async: true` command hooks, a `command`, `http`, or `mcp_tool` hook that reaches its `timeout` is canceled and its output discarded, so on most events no decision is rendered. On `PreToolUse` a timed-out hook does NOT block the call (normal permission flow continues) unless `onFailure: "block"`; an Agent SDK callback hook that times out does block. On `PreModelSwitch` a timed-out hook blocks the switch.

### Hooks That Start a Background Process

Redirect stdout and stderr of any background program (`cmd > log 2>&1 &`); otherwise a non-async hook takes up to 10 seconds to finish after its process exits. Print the decision before starting the background process. If a hook prints `allow` and then starts a background process without redirecting its output, Claude Code blocks the tool call (error mentions `stdio went quiet` / `refusing to honor the suspect capture`).

### Block the Action When a Hook Fails (`onFailure`)

By default a failing or timed-out hook lets the action proceed (a policy hook with a wrong path fails open). Set `"onFailure": "block"` on a `command`, `http`, or `mcp_tool` hook (v2.1.295+; `mcp_tool` v2.1.328+) to make failure do what exit 2 does on that event (on `PermissionRequest` it denies). Counted as failures: can't start; exit code other than 0 or 2 (even with allowing JSON); HTTP connection failure or non-2xx; MCP server not connected or tool error (with `block` on events such as `PreToolUse`/`UserPromptSubmit`, a non-empty `mcp_tool` answer also counts unless it's `{}` or JSON that sets a hook output field other than `reason`); timeout; invalid JSON output (for HTTP, a 2xx body that is neither empty nor a JSON object). Plain-text command stdout is not a failure. No effect on `Stop`, `SubagentStop`, `TaskCompleted`, `TeammateIdle`, or on `async`/`asyncRewake` command hooks. On Windows without Git Bash, a shell-form `PreToolUse`, `PermissionRequest`, or `PreSkillShellCommand` command hook with `onFailure` unset can block on any exit other than 0 or 2 (message: `blocking because Git Bash wasn't found`); set `onFailure` explicitly and `"shell": "powershell"` for PowerShell guards. If the error also says `PowerShell started no program`, the `command` was only quoted strings, which PowerShell prints instead of running: set `"shell": "powershell"` and put `&` before the quoted path (use `$env:NAME` for variables), or for one `.exe` at a path without `$` drop the inner quotes and use exec form (`"args": []` if no arguments) with `"onFailure": "block"`.

### Exit Code 2 Behavior Per Event

**Can block (exit 2 stops action):**

| Hook Event             | What Happens on Exit 2                                                 |
| ---------------------- | ---------------------------------------------------------------------- |
| `PreToolUse`           | Blocks the tool call                                                   |
| `UserPromptSubmit`     | Blocks prompt processing and erases the prompt                         |
| `UserPromptExpansion`  | Blocks the expansion                                                   |
| `PreSkillShellCommand` | Blocks the command; the skill loads without its output                 |
| `Stop`                 | Prevents Claude from stopping, continues conversation                  |
| `SubagentStop`         | Prevents the subagent from stopping                                    |
| `TeammateIdle`         | Prevents teammate from going idle                                      |
| `TaskCreated`          | Rolls back task creation                                               |
| `TaskCompleted`        | Prevents task from being marked completed                              |
| `ConfigChange`         | Blocks the reload that follows the change (except `policy_settings`)   |
| `PostToolBatch`        | Stops the agentic loop before the next model call                      |
| `PreCompact`           | Blocks compaction                                                      |
| `PreModelSwitch`       | Blocks the model switch and shows stderr to the user                   |
| `Elicitation`          | Declines the request, no dialog appears                                |
| `ElicitationResult`    | Blocks response (action becomes decline)                               |
| `WorktreeCreate`       | Any non-zero exit code causes worktree creation to fail                |
| `WorktreeRemove`       | Any non-zero exit fails removal if the directory still exists          |

**Cannot block:**

| Hook Event           | What Happens                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| `PermissionRequest`  | Exit 2 is not read as a decision; deny through the `decision` object (or `onFailure: "block"`)     |
| `PostToolUse`        | Shows stderr to Claude (tool already ran)                                                          |
| `PostToolUseFailure` | Shows stderr to Claude (tool already failed)                                                       |
| `PermissionDenied`   | Exit code and stderr ignored; use JSON `retry: true` (ignored for no-verdict denials)              |
| `StopFailure`        | Output and exit code ignored, except `terminalSequence`                                            |
| `Notification`       | Exit code and stderr ignored                                                                       |
| `Setup`              | Exit code and stderr ignored                                                                       |
| `InstructionsLoaded` | Exit code ignored                                                                                  |
| `SubagentStart`, `SessionStart`, `SessionEnd`, `CwdChanged`, `FileChanged`, `PostCompact`, `PostModelSwitch` | Shows stderr to user only (session/subagent proceeds; stderr appears under a `hook failed` notice) |
| `DirectoryAdded`     | Stderr goes to the debug log; the directory is already added                                       |
| `MessageDisplay`     | The original text is displayed                                                                     |

## JSON Output Patterns

### Decision Control by Event

| Events                                                                                                                                  | Decision Pattern               | Key Fields                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| UserPromptSubmit, UserPromptExpansion, PostToolUse, PostToolUseFailure, PostToolBatch, Stop, SubagentStop, ConfigChange, PreCompact | Top-level `decision`           | `decision: "block"`, `reason` (`decision` is the only value; omit to allow). Stop/SubagentStop also accept `hookSpecificOutput.additionalContext` for non-error feedback that continues the turn |
| TeammateIdle, TaskCompleted                                                                                                             | Exit code or top-level `decision` | Exit 2 or `decision: "block"` keeps teammate working / task open; `continue: false` makes the teammate go idle (ignored on a `TaskUpdate` call) |
| TaskCreated                                                                                                                             | Exit code or top-level `decision` | Exit 2 or `decision: "block"` cancels the task; `continue: false` is ignored                                 |
| PreModelSwitch                                                                                                                          | `hookSpecificOutput` or top-level `decision` | `permissionDecision` (allow/deny/ask), `permissionDecisionReason`; `decision: "block"` also cancels (no `defer`, `updatedInput`, `additionalContext`) |
| PreSkillShellCommand                                                                                                                    | `hookSpecificOutput` or top-level `decision` | PreToolUse format; can only block: exit 2, `deny`, `decision: "block"`; `ask`/`defer`/`updatedInput` are treated as deny |
| SessionStart, SubagentStart, PostModelSwitch                                                                                            | Context only                   | `hookSpecificOutput.additionalContext`; SessionStart also `initialUserMessage`, `watchPaths`, `sessionTitle`, `reloadSkills` |
| PreToolUse                                                                                                                              | `hookSpecificOutput`           | `permissionDecision` (allow/deny/ask/defer), `permissionDecisionReason`, `updatedInput`, `additionalContext` |
| PermissionRequest                                                                                                                       | `hookSpecificOutput`           | `decision.behavior` (allow/deny), `decision.updatedInput`, `decision.updatedPermissions` (allow only; permission update entries), `decision.message` / `decision.interrupt` (deny only) |
| PermissionDenied                                                                                                                        | `hookSpecificOutput`           | `retry: true` to tell model it may retry                                                                     |
| PostToolUse                                                                                                                             | `hookSpecificOutput`           | `updatedToolOutput` (modify result; `updatedMCPToolOutput` is MCP-only), `additionalContext`, `classifierContext` (v2.1.236+; note for the auto-mode classifier, 2,000-char cap per call) |
| MessageDisplay                                                                                                                          | `hookSpecificOutput`           | `displayContent` (replace displayed text, screen only)                                                       |
| Elicitation, ElicitationResult                                                                                                          | `hookSpecificOutput`           | `action` (accept/decline/cancel), `content`                                                                  |
| WorktreeCreate                                                                                                                          | path return                    | Command hook prints absolute path on stdout; HTTP hook returns `hookSpecificOutput.worktreePath`; failure or missing path fails creation |
| Setup, WorktreeRemove, Notification, SessionEnd, PostCompact, InstructionsLoaded, StopFailure, CwdChanged, DirectoryAdded, FileChanged   | None                           | No decision control (side effects only)                                                                      |

### PreToolUse Output

```json
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "allow|deny|ask|defer",
    "permissionDecisionReason": "reason text",
    "updatedInput": { "field": "new_value" },
    "additionalContext": "context for Claude"
  }
}
```

PreToolUse hooks can:

- **Allow** tool calls (bypass permission prompts)
- **Deny** tool calls (block execution). Precedence across hooks: `deny` > `defer` > `ask` > `allow`
- **Ask** (defer to normal permission flow)
- **Defer** (exit for calling process to handle; non-interactive mode only)
- **Modify input** (`updatedInput` replaces the whole input object; permission rules are evaluated against the returned input; with no `permissionDecision`, auto mode can deny the changed call)
- **Add context** (inject additional information for Claude)

### Stop/PostToolUse Output

```json
{
  "decision": "block",
  "reason": "explanation"
}
```

### Universal Fields

| Field               | Default | Description                                                                                  |
| ------------------- | ------- | -------------------------------------------------------------------------------------------- |
| `continue`          | `true`  | If `false`, Claude stops processing entirely after the hook runs. Does not block a `PreToolUse` call by itself (also return `permissionDecision: "deny"`) |
| `stopReason`        | none    | Message shown to user when `continue` is `false`; stays in the conversation                  |
| `suppressOutput`    | `false` | Has no effect                                                                                |
| `systemMessage`     | none    | Warning message shown to user (some events discard it); in Agent SDK / stream-json may arrive as an `SDKInformationalMessage` |
| `additionalContext` | none    | String added to Claude's context window as a system reminder (capped at 10,000 characters; returned inside `hookSpecificOutput`, which requires `hookEventName`) |
| `terminalSequence`  | none    | Terminal escape sequence (OSC 0/1/2/9/99/777, BEL only)                                      |

### Terminal Notifications

Return escape sequences through `terminalSequence` instead of writing to `/dev/tty` (unavailable to hooks):

```json
{
  "terminalSequence": "\033]777;notify;Title;Body\007"
}
```

Only works in interactive sessions (ignored with `-p` and in the Agent SDK) from non-async hooks; an HTTP `WorktreeCreate` hook may include it, a command one cannot. Inside tmux 3.3+ set `allow-passthrough on`. Allowed sequences: OSC 0, 1, 2 (window/icon titles); OSC 9 (iTerm2, ConEmu, Windows Terminal, WezTerm); OSC 99 (Kitty); OSC 777 (urxvt, Ghostty, Warp); bare BEL.

## Common Input Fields

All hook events receive these fields as JSON:

| Field             | Description                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| `session_id`      | Current session identifier                                                                        |
| `prompt_id`       | UUID of the user prompt being processed; matches the `prompt.id` OpenTelemetry attribute; absent until first user input |
| `transcript_path` | Path to conversation JSON (written asynchronously; may lag the current turn; use `last_assistant_message` on Stop/SubagentStop instead) |
| `cwd`             | Current working directory when hook is invoked                                                    |
| `permission_mode` | Current permission mode: `default` (the Manual mode arrives as `default`), `plan`, `acceptEdits`, `auto`, `dontAsk`, `bypassPermissions`. Not every event receives it |
| `effort`          | Object whose `level` is `low`, `medium`, `high`, `xhigh`, or `max` (present on tool-context events on models with effort; `$CLAUDE_EFFORT` holds the same) |
| `scratchpad_dir`  | Path to the session's scratchpad directory for temporary files (v2.1.257+)                        |
| `model`           | ID of the model in use (e.g. `"claude-opus-4-8"`, `"claude-opus-4-6[1m]"`); inside a subagent, the subagent's model. Present for events such as `PreToolUse`, `PostToolUse`, `PermissionRequest`, `Stop`, `SubagentStop` (v2.1.345+) |
| `context_window`  | Object whose `context_window_size` is the model's context window in tokens (e.g. `200000`, `1000000`); the auto-compact window can be smaller. Same events as `model` (v2.1.345+) |
| `hook_event_name` | Name of the event that fired                                                                      |

When running with `--agent` or inside a subagent, two additional fields:

| Field        | Description                                                             |
| ------------ | ----------------------------------------------------------------------- |
| `agent_id`   | Unique identifier for the subagent or in-process teammate the hook fires in |
| `agent_type` | Agent name (e.g., `"Explore"` or `"security-reviewer"`); present with `--agent` or inside a subagent (subagent type wins) |

`SessionStart` hooks can also receive a `model` field. `PreModelSwitch`/`PostModelSwitch` receive `from_model` and `to_model` (use `PostModelSwitch` to follow the model as it changes); there is no `$CLAUDE_MODEL` env var. Command hooks run in their own session without a controlling terminal (no `/dev/tty`); return `systemMessage` or `terminalSequence` instead. Hook processes inherit the parent environment except `OTEL_*` exporter variables (and variables stripped by `CLAUDE_CODE_SUBPROCESS_ENV_SCRUB=1`).

## Async Hooks

Set `"async": true` on command hooks for background execution:

- Claude continues while hook executes
- After the process exits, `additionalContext` and `systemMessage` from its JSON response are delivered on the next conversation turn (the user does not see them); multi-line JSON requires v2.1.295+; fields with a wrong type are dropped (see `--debug`)
- Timeout is not enforced on `async: true` command hooks
- Cannot block or control behavior; `terminalSequence` and `classifierContext` are ignored
- An async `SessionStart` hook's output is skipped when it matches what Claude last received from that hook (delivered again after compaction or `/clear`)

### AsyncRewake

Set `"asyncRewake": true` to run a background hook that wakes Claude on exit 2, showing the hook's stderr/stdout as a system reminder.

## Hook Concurrency

When an event fires, its matching hooks run in parallel. If more than **12** of them are prompt or agent hooks, 12 run at once and the rest start as running ones finish. Each waiting hook's `timeout` starts counting when that hook actually starts, not when the event fires.

## JSON Output Size Limits

Hook output strings are capped at 10,000 characters — `additionalContext`, `systemMessage`, `initialUserMessage`, and plain stdout are each measured separately. Over the limit (except `PreCompact` stdout, which is cut with a marker), Claude Code saves the text to a file in the session directory and shows the path plus a preview of the first 2,000 characters; Claude is not asked to read the file. The cap cannot be raised. A `<system-reminder>` tag inside `additionalContext` has its `<` escaped to `&lt;`.

## The `/hooks` Menu

Type `/hooks` in Claude Code to open a read-only browser for configured hooks (select `All events` at the end of the list to browse every event, including ones with no hooks). Each hook is labeled with where it comes from:

- `[User]`: from `~/.claude/settings.json`
- `[Project]`: from `.claude/settings.json`
- `[Local]`: from `.claude/settings.local.json`
- `[Plugin]`: from a plugin's `hooks/hooks.json`, read-only
- `[Session]`: from skill/agent frontmatter
- `[Built-in]`: from Claude Code itself

Select a hook to see the full text of what it runs and where it is defined. Edit settings JSON files to modify hooks.

## Disable or Remove Hooks

Set `"disableAllHooks": true` in your settings file to temporarily disable all hooks. The `disableAllHooks` setting respects the managed settings hierarchy -- if an administrator has configured hooks through managed policy settings, `disableAllHooks` in user/project/local settings cannot disable those managed hooks.

Direct edits to hooks in settings files are normally picked up automatically by the file watcher. `disableAllHooks` reads the value left after settings precedence (a project `false` overrides a user `true`); to turn hooks off for one run pass `--settings '{"disableAllHooks": true}'`. There is no way to disable an individual hook while keeping it in configuration.

## Environment Variables

| Variable                        | Description                                                                       |
| ------------------------------- | --------------------------------------------------------------------------------- |
| `$CLAUDE_PROJECT_DIR`           | Directory the session started in (the worktree with `--worktree`); stays put when Claude enters a worktree or `cd`s (read input `cwd` instead). Also set for stdio MCP servers and plugin LSP servers. v2.1.345+: after `/cd`, hooks defined only in the new directory's settings get that directory |
| `${CLAUDE_PLUGIN_ROOT}`         | Plugin root directory                                                             |
| `${CLAUDE_PLUGIN_DATA}`         | Plugin persistent data directory                                                  |
| `CLAUDE_ENV_FILE`               | File path for SessionStart/Setup/CwdChanged/FileChanged hooks to persist env vars |
| `$CLAUDE_CODE_REMOTE`           | Set to "true" in web environments                                                 |
| `CLAUDE_CODE_BRIDGE_SESSION_ID` | Remote Control session ID (v2.1.199+)                                             |
| `CLAUDE_EFFORT`                 | Effort level (for some events)                                                    |
| `CLAUDE_PLUGIN_OPTION_<KEY>`    | Plugin hooks: user-configured plugin option values                                |

## How Hooks Layer

Hooks merge across all sources: all registered hooks fire for their matching events regardless of source (user settings, project settings, plugins, managed settings). This differs from skills and MCP servers which override by name.

## Common Hook Patterns

### Desktop Notifications

```json
{
  "hooks": {
    "Notification": [
      {
        "matcher": "permission_prompt",
        "hooks": [
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Claude needs input\"'"
          }
        ]
      }
    ]
  }
}
```

### Auto-Format After Edits

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r '.tool_input.file_path' | xargs npx prettier --write"
          }
        ]
      }
    ]
  }
}
```

### Protected Files

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r '.tool_input.file_path' | grep -qE '\\.(env|lock)$' && exit 2 || exit 0"
          }
        ]
      }
    ]
  }
}
```

### Block Destructive Commands

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r '.tool_input.command' | grep -qE 'rm -rf' && exit 2 || exit 0"
          }
        ]
      }
    ]
  }
}
```

### Context Re-injection After Compaction

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "compact",
        "hooks": [
          { "type": "command", "command": "cat .claude/context-reminder.txt" }
        ]
      }
    ]
  }
}
```

### Quality Gates (Task Completion)

```json
{
  "hooks": {
    "TaskCompleted": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "agent",
            "prompt": "Verify all tests pass before marking complete",
            "timeout": 120
          }
        ]
      }
    ]
  }
}
```

### HTTP Hook with Auth

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "http",
            "url": "http://localhost:8080/hooks/pre-tool-use",
            "timeout": 30,
            "headers": { "Authorization": "Bearer $MY_TOKEN" },
            "allowedEnvVars": ["MY_TOKEN"]
          }
        ]
      }
    ]
  }
}
```

### MCP Tool Hook

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "mcp__memory__.*",
        "hooks": [
          {
            "type": "mcp_tool",
            "server": "logging",
            "tool": "log_event",
            "input": { "event": "mcp_operation", "tool": "${tool_name}" }
          }
        ]
      }
    ]
  }
}
```

### MCP Tool Validation

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "mcp__memory__.*",
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Memory operation initiated' >> ~/mcp-operations.log"
          }
        ]
      },
      {
        "matcher": "mcp__.*__write.*",
        "hooks": [
          {
            "type": "command",
            "command": "/home/user/scripts/validate-mcp-write.py"
          }
        ]
      }
    ]
  }
}
```

### Elicitation

Fires when an MCP server requests user input. Matches MCP server name. Supports two modes:

- **Form mode**: Server defines form fields via JSON schema
- **URL mode**: Server provides a URL for browser-based authentication

```json
{
  "hookSpecificOutput": {
    "hookEventName": "Elicitation",
    "action": "accept|decline|cancel",
    "content": { "field": "value" }
  }
}
```

Exit code 2 denies the elicitation. Use this hook to auto-respond to elicitation requests without showing a dialog.

### ElicitationResult

Fires after the user responds to an MCP elicitation. Matches MCP server name. Can override the user's response.

```json
{
  "hookSpecificOutput": {
    "hookEventName": "ElicitationResult",
    "action": "accept|decline|cancel",
    "content": { "field": "override" }
  }
}
```

Exit code 2 blocks the response (becomes a decline).

## SessionStart / Setup / SubagentStart Output

`SessionStart` and `SubagentStart` cannot block, but their `hookSpecificOutput` can inject context and (for `SessionStart`) steer the session:

```json
{
  "hookSpecificOutput": {
    "hookEventName": "SessionStart",
    "additionalContext": "string",
    "initialUserMessage": "string (SessionStart only; first user message in -p mode)",
    "watchPaths": ["absolute paths to watch for FileChanged (SessionStart only)"],
    "sessionTitle": "string (SessionStart only; startup/resume/fork)",
    "reloadSkills": true
  }
}
```

`SubagentStart` supports `additionalContext` only. `Setup` discards all JSON output fields on every exit code (it runs only for `--init-only`, or `--init`/`--maintenance` with `-p`; only `command` hooks run; `CLAUDE_ENV_FILE` is available). A hook that only adds `SessionStart` context can print plain text. `reloadSkills: true` re-scans skill directories after SessionStart hooks finish (for skills a hook installs). Plugin `initialUserMessage`/`sessionTitle` are ignored if the plugin finishes installing after SessionStart hooks have run.

`SessionStart` input: `source` (`startup`, `resume`, `clear`, `compact`, `fork`), optional `model`, `agent_type`, `session_title`; on `resume`/`fork` with at least one prior response (v2.1.251+) also `seconds_since_last_response`, `context_tokens`, `prompt_cache_likely_expired`, `estimated_cache_write_usd`. `CLAUDE_ENV_FILE` (SessionStart/Setup/CwdChanged/FileChanged, not PowerShell hooks) persists `export` lines for later Bash commands; PowerShell commands (v2.1.296+) receive them only if every line is a plain assignment.

## Additional Event Details

- **PreSkillShellCommand** (v2.1.332+): fires before a skill's injected shell command runs; `PreToolUse` does not fire for these. Matcher `Bash|PowerShell`. Input adds `tool_name`, `tool_input.command`, `tool_use_id`, `command_name`, `command_source`, `invoked_by` (`user`/`claude`/`other`). Can only block (exit 2, `permissionDecision: "deny"`, or `decision: "block"`; `ask`/`defer`/`updatedInput` also block; `continue: false` fails the skill invocation). Use a `command`/`http`/`mcp_tool` non-async hook (prompt/agent hooks cannot run here and block every matched command), define it in settings or a plugin (not skill frontmatter), and set `onFailure: "block"`. Runs after the permission check and in `bypassPermissions`.
- **PreModelSwitch / PostModelSwitch** (v2.1.251+): `PreModelSwitch` runs for `/model`, the model pickers, `/config` Model setting, fast mode changing the model, and SDK/Remote Control `set_model`; not for automatic fallback or resume restore (those reach `PostModelSwitch` only). Matcher is the canonical model name of `to_model` (aliases and Bedrock IDs resolve to it; if no canonical name is known every hook runs, so check `to_model`). Input: `from_model`, `to_model`, `requested_model`, `source` (`command`/`picker`/`sdk`; PostModelSwitch adds `auto`/`resume`), `context_tokens`, `prompt_cache_warm`, `cache_ttl` (`5m`/`1h`), `estimated_cache_write_usd`, `pricing` (`configured`/`catalog`/`default`). Decision: exit 2 / `decision: "block"` / `permissionDecision` `allow` (skips the warm-cache confirmation), `deny`, `ask` (only an interactive `/model` can show it; elsewhere it refuses); precedence deny > ask > allow; a timed-out hook blocks the switch. `PostModelSwitch` cannot block; plain stdout or `additionalContext` goes to Claude with the next request (output not finished within 5 s attaches to the following request).
- **UserPromptSubmit**: also fires on turns Claude Code starts itself (scheduled tasks and `/loop` iterations, background subagent reports, cross-session messages). `prompt` arrives with collapsed `[Pasted text #N]` content expanded in place; where Claude Code marks pasted text for Claude, it sits between `<pasted_content id="…">` and `</pasted_content id="…">` lines. Extra input `session_title` and (v2.1.348+) `attachments` (images/documents sent with the prompt: `type` `image`/`document`, optional `media_type`, saved image `file_path`; `@`-referenced files aren't listed); extra output `sessionTitle` and `suppressOriginalPrompt` (leave the prompt out of the block message). Pressing `Esc` while hooks check a prompt cancels it. Timeout canceled hooks discard their output (prompt still reaches Claude) unless `onFailure: "block"`.
- **PreToolUse**: matches tools other than `EndConversation` (built-ins include `Workflow` alongside `Bash`, `PowerShell`, `Edit`, `Write`, `Read`, `Glob`, `Grep`, `Agent`, `WebFetch`, `WebSearch`, `AskUserQuestion`, `ExitPlanMode`); `@`-referenced files are inserted without a tool call (no hook fires; `CLAUDE_CODE_DISABLE_FILE_MENTIONS=1`, v2.1.299+, disables that). MCP tool input includes `mcp_server` `{name, source}` (v2.1.274+); base trust on `source`. `tool_input.file_path` is always absolute (backslashes on Windows). `"allow"` doesn't skip deny/ask rules; `AskUserQuestion` and `ExitPlanMode` need `updatedInput` paired with `"allow"`. `"defer"` only works in `-p` mode (result has `stop_reason: "tool_deferred"` and `deferred_tool_use`; resume with `--resume`). If several calls in one response are deferred, at most one stays pending (the first); since v2.1.349 Claude Code refuses the other deferred calls and tells Claude to make them again (before, it didn't run them), and on a non-streaming retry it refuses every deferred call. In auto mode, `SubagentHandback` calls (a subagent delivering its report) never prompt and run even if the classifier objects; return `"deny"` to stop one (the subagent is told up to three times to call it again, then ends without delivering). The `ask` prompt is labeled `[settings]`, `[plugin:<name>]`, or `[skill]`. Top-level `decision`/`reason` are deprecated for this event (`approve`/`block` map to `allow`/`deny`).
- **PermissionRequest**: runs when a prompt would appear, or when a call that can't prompt would be auto-denied; input has `permission_suggestions`; `decision` object supports `behavior`, `updatedInput`, `updatedPermissions` (entry `type`: `addRules`, `replaceRules`, `removeRules`, `setMode`, `addDirectories`, `removeDirectories`; `destination`: `session`, `localSettings`, `projectSettings`, `userSettings`), `message`, `interrupt`. A hook cannot approve what a deny rule refuses.
- **PostToolUse**: managed-settings hooks also run after some failed calls. `updatedToolOutput` must match the tool's output shape (Bash: `stdout`, `stderr`, `interrupted`, `isImage`; MCP: string or content-block array) and changes only what Claude sees. After `Ctrl+Enter`, PostToolUse hooks have 10 s.
- **PostToolUseFailure**: fires when a tool that started executing fails (not for validation rejections, which return `tool_use_error`, or permission denials). Input adds `error`, optional `is_interrupt` (true when the failure reached Claude Code as an abort; cancelling a running tool doesn't fire the hook), optional `duration_ms`, and `mcp_server` for MCP tools. The `error` text is not a stable format: Bash/PowerShell start with `Exit code N` then interleaved output; long strings are middle-truncated (`... [N characters truncated] ...`). Key on `tool_name`, `is_interrupt`, and the `Exit code N` line.
- **PostToolBatch**: input `tool_calls` array with `tool_name`, `tool_input`, `tool_use_id`, `tool_response` (serialized string/content blocks as the model sees them); `decision: "block"` or `continue: false` stops the loop before the next model call.
- **PermissionDenied**: also fires for no-verdict denials; input adds `reason`; `retry: true` is ignored when the classifier gave no verdict.
- **Notification**: types `auth_storage_failure` (v2.1.288+) and `plugin_notification` (mod `$.ui.notify`) added; `quota_auto_resume_*` need v2.1.234+. `permission_prompt` fires after ~6 s of no typing (set `CLAUDE_CODE_DISABLE_PERMISSION_PROMPT_NOTIFY_HOOKS=1` to turn it off in Desktop/VS Code). Input: `message`, optional `title`, `notification_type`. `PermissionRequest` is the immediate signal.
- **SubagentHandback** (v2.1.271+): a subagent using this tool delivers its report through it, so `SubagentStop` `last_assistant_message` holds only the closing text and an Agent `completed` result's `content` holds a short note; read the report from `tool_input.message` in a `PreToolUse`/`PostToolUse` hook matched on `SubagentHandback`. For the built-in `web-fetch` subagent, only managed-settings `SubagentStop` hooks run (match `WebFetch` in `PostToolUse` otherwise).
- **Stop / SubagentStop**: input `stop_hook_active`, `last_assistant_message`, `background_tasks` (id, type, status, description, command, agent_type, server, tool, name) and `session_crons` (id, schedule, recurring, prompt). After 8 consecutive stop-hook continuations Claude Code overrides the next block (resets on a tool call; raise with `CLAUDE_CODE_STOP_HOOK_BLOCK_CAP`). `hookSpecificOutput.additionalContext` gives non-error feedback and continues the turn. `/goal` is a built-in session-scoped prompt Stop hook. When Claude returns structured output matching your JSON schema, the `Stop` hook runs but the turn can end even if it blocks or returns `additionalContext`.
- **Interrupt** (v2.1.335+): fires when an interrupt ends the main conversation's turn (log or clean up). Input: `source` (`user`: a person or an unattributed request such as SDK `interrupt()`; `session`: Claude in another session; `system`: a hook, plugin, permission check, or service, e.g. a `PermissionRequest` hook setting `interrupt: true`), `reason` (`stop`, `permission_denied`, `rewind`, `other`), optional `via` (`terminal`/`client`). Matcher filters `source`. Output and exit code ignored apart from `terminalSequence`; default timeout 30 s; you can send your next prompt while it runs. Doesn't run while Claude Code is exiting or when you interrupt by sending queued messages with `Ctrl+Enter`.
- **InstructionsLoaded**: v2.1.346+ also fires when Claude reads `AGENTS.md` directly.
- **Bash `bashEditDiff`** (v2.1.269+, public beta): `PostToolUse` `tool_response.bashEditDiff` lists files a Bash command changed in a Git repo (`changedFiles` up to 200, `files` diffs for up to 5, `moreFiles`, `unavailable`; `createdFiles`/`deletedFiles` v2.1.335+). Recorded in every mode when `bashEditDiffEnabled` is on, otherwise only in auto/`bypassPermissions` mode; best effort, not for policy enforcement.
- **StopFailure**: input `error` (`rate_limit`, `authentication_failed`, `oauth_org_not_allowed`, `account_on_hold`, `billing_error`, `invalid_request`, `model_not_found`, `server_error` (also HTTP 529), `max_output_tokens`, `cloud_credential_error` v2.1.267+, `unknown`), `error_details`, `last_assistant_message` (the error string). Output and exit code ignored.
- **ConfigChange**: sources `user_settings`, `project_settings`, `local_settings`, `policy_settings`, `skills`; does not run for server-managed settings; `policy_settings` can't be blocked; `reason` is never shown.
- **DirectoryAdded**: after `/add-dir` or SDK `register_repo_root` (not `--add-dir`); non-blocking, runs in background with the 600 s default; input `directory`, `source`.
- **FileChanged**: matcher is split on `|` into literal filenames to watch (no regex) and then filters by basename; fires for any writer.
- **WorktreeCreate**: fires for `claude --worktree`, the `EnterWorktree` tool, subagent `isolation: "worktree"`, a workflow agent in its own worktree, background sessions, and `claude remote-control` in `worktree` mode. Replaces default git behavior (so `.worktreeinclude` isn't processed); must return the worktree path (command: last non-empty stdout line, ANSI codes stripped; HTTP: `hookSpecificOutput.worktreePath`); `systemMessage`/`continue` are discarded. A relative path resolves against the hook's directory; an absolute path with `.`/`..` segments, or any path through a symlink below the repo root, is refused; a path that isn't an enterable directory exits the session with code 1. Not run for `git worktree add` via Bash; a plugin's hook doesn't run with `--worktree --tmux`.
- **WorktreeRemove**: fires when you choose removal on exiting a worktree session (or an unnamed session with no changes is removed without a prompt), when you delete a background session in that worktree, when Claude calls `ExitWorktree` (refuses a hook-created worktree unless `discard_changes: true`), and when a `claude remote-control` `worktree`-mode session ends cleanly or remote-control stops with no changed/untracked files or new commits (runs without a prompt). Not run when a subagent or workflow agent finishes (their worktrees are kept). Without a WorktreeRemove hook: exit/`ExitWorktree` removes the path as `git worktree remove --force` would (non-git worktrees stay); remote-control cleanup keeps it and prints `worktree removal failed, kept: <path>`. Hook exit 0 = no git fallback (remove the directory yourself); non-zero = removal fails if `worktree_path` still exists (a background session stays too, with the refusal shown in agent view). Claude Code never deletes the branch of a hook-created worktree; output fields are discarded. For background-session deletes the stored path is verified (no symlinks below the repo root) and a worktree with files needs confirmation in agent view (`claude rm` keeps it). Have the hook check for uncommitted work and mounted disks before `rm -rf`.
- **PreCompact**: also blocks via `"decision": "block"`; matcher `auto` includes idle compaction; exit-0 stdout becomes compaction-summary instructions. Blocking an error-recovery compaction surfaces the API error.
- **SessionEnd**: reasons `clear`, `resume`, `logout`, `prompt_input_exit`, `other` (`bypass_permissions_disabled` removed in v2.1.234). 1.5 s default budget; override with `CLAUDE_CODE_SESSIONEND_HOOKS_TIMEOUT_MS` (also sets the per-hook timeout for hooks without their own, v2.1.268+); plugin-hook timeouts don't raise the budget.
- **MessageDisplay**: display-only; input `turn_id`, `message_id`, `index`, `final`, `delta`; output `displayContent`; in `-p`/SDK runs it fires once per message with the whole text.
- **Workspace trust**: hooks from settings files are held back in interactive sessions until the trust dialog is accepted; `-p`/SDK sessions treat the folder as trusted, so review a repo's `.claude/` before `claude -p` (use `--bare` or `--settings '{"disableAllHooks": true}'`).

## Recent Additions & Version Notes

Hook behavior evolves frequently. Notable recent changes:

| Version   | Change                                                                                                                                                                                        |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| v2.1.349+ | Several deferred tool calls in one response: only the first stays pending; the others are refused and Claude is told to retry them. |
| v2.1.348+ | `attachments` array in `UserPromptSubmit` input. |
| v2.1.345+ | `model` and `context_window` input fields on tool-context events (`PreToolUse`, `PostToolUse`, `PermissionRequest`, `Stop`, `SubagentStop`). |
| v2.1.346+ | `InstructionsLoaded` also fires when Claude reads `AGENTS.md` directly. |
| v2.1.345+ | After `/cd`, command hooks defined only in the new directory's settings get that directory as `${CLAUDE_PROJECT_DIR}`. |
| v2.1.335+ | `Interrupt` event; `createdFiles`/`deletedFiles` in `bashEditDiff`. |
| v2.1.319+ | `PostToolUse` hooks run (10 s) after a `Ctrl+Enter` interrupt during a tool call; resuming with an unavailable deferred tool returns `tool_deferred_unavailable` (drop it with `CLAUDE_CODE_DROP_UNAVAILABLE_DEFERRED_TOOL=1`). |
| v2.1.332+ | `PreSkillShellCommand` event (blocks a skill's injected shell commands; earlier versions warn `Unknown hook event` if configured). |
| v2.1.328+ | `onFailure` on `mcp_tool` hooks; `UserPromptSubmit` no longer fires for Code Mode code output. |
| v2.1.314+ | `Bash`-matcher `PreToolUse`/`PermissionRequest` hooks also run on Monitor commands (`allow`/`updatedInput` have no effect there). |
| v2.1.309+ | Windows-without-Git-Bash failed-hook message reworded (`blocking because Git Bash wasn't found, so only exit code 0 or 2 counts as this hook's verdict`). |
| v2.1.300+ | A plugin's `WorktreeCreate` hook runs with `--worktree` alone (still not with `--worktree --tmux`). |
| v2.1.299+ | `CLAUDE_CODE_DISABLE_FILE_MENTIONS=1` (stops `@` file insertion so `Read` hooks fire). |
| v2.1.296+ | `CLAUDE_ENV_FILE` variables reach PowerShell commands (plain assignments only). |
| v2.1.295+ | `onFailure` (`continue`/`block`) on command and HTTP hooks; multi-line async JSON responses; async `SessionStart` output de-duplicated. |
| v2.1.288+ | `auth_storage_failure` notification type. |
| v2.1.274+ | `mcp_server` object (`name`, `source`) in tool-event input for MCP tools. |
| v2.1.268+ | `CLAUDE_CODE_SESSIONEND_HOOKS_TIMEOUT_MS` also sets the timeout of hooks without their own. |
| v2.1.251+ | `PreModelSwitch`/`PostModelSwitch` events; `seconds_since_last_response`, `context_tokens`, `prompt_cache_likely_expired`, `estimated_cache_write_usd` on resumed `SessionStart`. |
| v2.1.236+ | `classifierContext` on `PostToolUse`. |
| v2.1.234+ | `quota_auto_resume_*` notification types; `bypass_permissions_disabled` `SessionEnd` reason removed. |
| v2.1.229+ | Plugins with a `command` source are disabled under `allowManagedHooksOnly` unless `disableCommandPluginSources` is `false`. |
| v2.1.267+ | `cloud_credential_error` matcher added to `StopFailure` error types.                                                                                                                          |
| v2.1.257+ | `scratchpad_dir` common input field (path to the session's scratchpad directory for temporary files).                                                                                         |
| v2.1.218+ | Subagent frontmatter hooks blocked in untrusted (`-p`) folders until workspace trust is accepted.                                                                                             |
| v2.1.214+ | Single-segment glob matching in `if` rules: `Edit(src/**)` matches only `src/` in cwd, not at any depth. Exit 2 with invalid JSON now blocks the action (previously treated as non-blocking). |
| v2.1.207+ | Plugin option values removed from shell-form hooks; use `CLAUDE_PLUGIN_OPTION_<KEY>` env vars instead.                                                                                        |
| v2.1.199+ | `CLAUDE_CODE_BRIDGE_SESSION_ID` env var (Remote Control). `SessionStart`, `Setup`, `SubagentStart` exit-2 stderr now shown in transcript.                                                     |
| v2.1.196+ | `prompt_id` input field (UUID; absent until first user input; used for OpenTelemetry correlation).                                                                                            |
| v2.1.195+ | Hyphens allowed in exact-match matchers (`code-reviewer`, `mcp__brave-search__.*`).                                                                                                           |
| v2.1.191+ | Comma separator and whitespace tolerance in matchers (`Edit, Write` == `Edit\|Write`).                                                                                                        |
| v2.1.141+ | `terminalSequence` output field for OSC escape sequences (OSC 0/1/2/9/9;4/99/777, BEL).                                                                                                       |
| v2.1.139+ | Command hooks run in their own session without a controlling terminal.                                                                                                                        |

Per-event timeout defaults are also narrowed for some events: `UserPromptSubmit`, `Interrupt`, `PreModelSwitch`, and `PostModelSwitch` lower to 30s, `MessageDisplay` to 10s, and `SessionEnd` runs on a ~1.5s total budget (up to 60s if a per-hook `timeout` is set).

## Sources

- [Hooks Reference](https://code.claude.com/docs/en/hooks)
- [Hooks Guide](https://code.claude.com/docs/en/hooks-guide)
