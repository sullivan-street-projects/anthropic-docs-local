---
title: "Claude Code: Best Practices for Agentic Coding"
source_url: "https://code.claude.com/docs/en/best-practices"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "engineering"
---


# Claude Code: Best Practices for Agentic Coding

> Note: `anthropic.com/engineering/claude-code-best-practices` now redirects (308) to the maintained docs version at `code.claude.com/docs/en/best-practices` (live title: "Best practices for Claude Code"). This document is a condensation of that current content, which was rewritten around four ideas: tell Claude what it can't see, give it a check to run, enforce the rules that can't have exceptions, and change a default only when it costs too much.

Claude Code is built so that, in most cases, a first plain prompt in a fresh session already does the right thing:

- New terminal and VS Code sessions start in [auto mode](https://code.claude.com/docs/en/permission-modes.md#eliminate-prompts-with-auto-mode), so commands run without per-command approval.
- Claude can delegate independent work to [subagents](https://code.claude.com/docs/en/sub-agents.md), keeping the main conversation focused.
- The conversation is compacted automatically before the context window fills.

This guidance is for when the defaults aren't enough, usually because the project has knowledge, rules, or constraints Claude can't see from the code (a deploy process in someone's head, a file that must never be read, a check that must pass, a budget). When a session goes wrong, it's almost always one of:

| Symptom | Section |
|---------|---------|
| Claude built something different, or rediscovers the same fact every session | [Tell Claude what it can't see](#tell-claude-what-it-cant-see) |
| Claude said it was done and it wasn't | [Give Claude a check to run](#give-claude-a-check-to-run) |
| Claude did something that must never happen, or skipped a must-always step | [Enforce the rules that can't have exceptions](#enforce-the-rules-that-cant-have-exceptions) |
| Right result, but too much time, tokens, or permission prompts | [Change a default](#change-a-default) |

Org-wide setup lives on a separate page: [Set up Claude Code for your organization](https://code.claude.com/docs/en/admin-setup.md).

## Deterministic and Non-Deterministic Instructions

1. **Non-deterministic** — you write it, the model reads it and decides (prompt, `CLAUDE.md`, a skill). Usually followed, never guaranteed.
2. **Deterministic** — you configure it, the harness must execute it (a hook, a deny rule, a managed setting).

| | Non-deterministic (Claude decides) | Deterministic (you configure) |
|-|-|-|
| What to do | Prompt, `CLAUDE.md`, skills Claude picks up itself | Hooks, skills only you can start |
| What it can touch | Auto mode's classifier | Deny rules, the sandbox in strict mode, managed settings |
| When it's done | A request for evidence, `/goal`, `/code-review` | Tests, typecheck, a `Stop` hook, CI |
| How much it spends | Effort level, Claude's own pace | `--max-turns` / `--max-budget-usd` with `-p`, a spend limit |
| Who has the last word | Claude's summary | Branch protection, a person approving the merge |

Most of the time, let Claude decide: current models judge well whether a guideline fits the code in front of them. Use the deterministic kind for project-specific "always/never" rules (e.g. never edit `src/gen/`, always run the license-header script). Auto mode already blocks the dramatic things (production deploys, force pushes over others' work).

> Tip: if you keep adding emphasis to a `CLAUDE.md` line and Claude still misses it, the line belongs in a hook. Conversely, delete hooks that only encode preferences.

## Tell Claude What It Can't See

Only write down what Claude can't find by reading the repo, or would otherwise rediscover every session. Current models find file layout, conventions, and test frameworks quickly. What they can't find: meeting decisions, a deploy process in one person's head, the env var integration tests need. Test before writing anything down: (1) could it find this by reading the code? (2) would it actually go and look? If both yes, leave it out.

### Write a Specific Prompt

Name the file, describe the symptom, say what "fixed" looks like, and state any preference between reasonable approaches.

| Instead of | Try |
|---|---|
| "fix the login bug" | "users report login fails after the session times out. look at token refresh in src/auth/, write a failing test that reproduces it, then fix it" |
| "add a calendar widget" | "follow the pattern in HotDogWidget.php and build a calendar widget ... no new libraries" |

Hand over what you have: `@path` to include a file, paste a screenshot, or pipe output (`cat error.log | claude -p "what's going on here"`).

`think step by step` / `be thorough` are ordinary prompt text, not keywords; the main control for thinking is the [effort level](https://code.claude.com/docs/en/model-config.md#adjust-effort-level). Such wording can nudge Claude within its effort setting but won't lift it past it. One phrase that still helps is **`be ambitious`**: Claude reads requests conservatively, so say so when you want edge cases and natural follow-ons handled (that's scope, which only you know). Vague prompts are fine when exploring.

### Brainstorm with Claude First

When you don't know what you want yet, ask Claude to interview you: "Interview me until you could write the spec, then write it to SPEC.md." It asks multiple-choice questions until the answers add up to a spec. Then start a fresh session to build from `SPEC.md` — it doubles as the definition of done for review.

### Keep CLAUDE.md Short

[`CLAUDE.md`](https://code.claude.com/docs/en/memory) loads into every session, so every line costs attention on every task. Keep only:

- How to confirm work: exact test, typecheck, lint commands, and how to run one test file
- Places where the code is misleading (an old pattern not to copy, a directory that looks unused but isn't)
- Decisions not in the repo (error helper, deploy process, what needs migration review)
- Anything you've had to correct twice

```markdown
# Commands
- Install: pnpm install
- Run one test file: pnpm vitest run path/to/file.test.ts
- Typecheck: pnpm tsc --noEmit

# Conventions
- Use the error helpers in src/lib/errors.ts, never throw raw strings
- src/legacy/ is still live but don't copy its patterns into new code

# Gotchas
- Integration tests need DATABASE_URL set, see .env.example
```

- Run `/context all` in a new session with Remote Control off to confirm the file loaded (look for `CLAUDE.md` under **Memory files**).
- List the typecheck *command* so Claude can check its work; to *enforce* it, use a [`Stop` hook](#enforce-the-check-with-a-stop-hook).
- `/init` generates a starting version (then mostly remove lines; the memory guide recommends staying under 200). `/doctor` suggests cuts for things derivable from code; `/doctor prompt-audit` flags instructions written for older models, pointing at missing files, or contradicting each other.
- Personal preferences go in `CLAUDE.local.md` (add to `.gitignore`).
- If the repo already has an `AGENTS.md`, Claude [reads it](https://code.claude.com/docs/en/memory.md#agents-md) until you add a `CLAUDE.md` or `CLAUDE.local.md`; to have Claude read both, [import `AGENTS.md`](https://code.claude.com/docs/en/memory#share-one-file-with-other-coding-tools) into the file you add.
- If Claude ignores a line, adding IMPORTANT probably won't help: the file is too long or the rule belongs in a hook.

### Scope Rules to One Part of the Codebase

Put area-specific rules in [`.claude/rules/`](https://code.claude.com/docs/en/memory#path-specific-rules) with a `paths:` filter (e.g. `paths: ["src/api/**/*.ts"]`) so they load only when Claude works there.

### Put Team Procedures in Skills

Team-specific knowledge (release process, incident runbook, doc style) goes in a [skill](https://code.claude.com/docs/en/skills.md) at `.claude/skills/<name>/SKILL.md`. Skills are lighter than `CLAUDE.md`: Claude sees only name and description until the task calls for the full file. Same rule applies: only write what Claude can't find. For workflows with side effects (cutting a release), add `disable-model-invocation: true` so it runs only when you type `/release`.

### Connect the Tools Claude Needs

Prefer a CLI when the system has one (e.g. signed-in `gh`; point Claude at `--help` for unfamiliar CLIs). Otherwise use [MCP](https://code.claude.com/docs/en/mcp.md): `claude mcp add --transport http notion https://mcp.notion.com/mcp`. Connected servers add tool names/instructions to context even when unused, so turn off unneeded ones in `/mcp`. For typed languages, a [code intelligence plugin](https://code.claude.com/docs/en/plugins/code-intelligence.md) lets Claude jump to definitions.

## Give Claude a Check to Run

Claude stops when work *looks* done; without a pass/fail check, you become the test suite. With one, Claude makes the change, runs the check, reads failures, and fixes them on its own. A check can be a test file, a build exit code, a linter, a fixture-diff script, or a [browser screenshot](https://code.claude.com/docs/en/chrome.md) next to the mockup. The single most useful `CLAUDE.md` line is often the command that runs it.

Strictness options, from Claude-decides to harness-enforced:

- **In the prompt** — "run the auth tests after, and keep going until they pass." Works today, no setup.
- **As a goal** — [`/goal all tests in tests/auth pass and lint is clean`](https://code.claude.com/docs/en/goal): a separate model checks the condition after every turn and sends Claude back until met. Matters mostly for long background runs.
- **As a Stop hook** — runs your script when Claude tries to end its turn; exit code 2 sends it back. Enforced by the harness, with exceptions (the block limit, structured output matching your schema).
- **By someone who didn't write the code** — [`/code-review`](https://code.claude.com/docs/en/code-review-local) reviews the diff in a fresh subagent.

Always ask for *evidence* (the command and its output, or the screenshot), not "all tests pass." After Claude says it's done, [`/verify`](https://code.claude.com/docs/en/skills#run-and-verify-your-app) has Claude build and run the app and look at the result.

### Review Against Your Spec

"use a subagent to review the rate limiter diff against SPEC.md, check every requirement is implemented and the listed edge cases have tests, report gaps that affect correctness and skip style." Keep `skip style`: a reviewer asked to find problems always finds something, and fixing everything leads to extra abstraction and tests for impossible cases.

### Enforce the Check with a Stop Hook

```json
{
  "hooks": {
    "Stop": [
      { "hooks": [ { "type": "command", "command": "pnpm tsc --noEmit 1>&2 || exit 2" } ] }
    ]
  }
}
```

Exit code 2 blocks the stop; stderr goes back to Claude as the reason. After **eight blocked stops in a row** with no tool call between them, Claude Code overrides the next block and ends the turn; raise the cap with `CLAUDE_CODE_STOP_HOOK_BLOCK_CAP`.

## Enforce the Rules That Can't Have Exceptions

If something must happen every time, make it a hook, a deny rule, or a managed setting. `CLAUDE.md` is for guidelines Claude may decide don't apply. Rules like "Never read .env", "Always run the formatter after editing", "Don't touch migrations" are followed *almost* every time; move the ones where "almost" isn't enough into configuration.

### Enforce Steps with Hooks

[Hooks](https://code.claude.com/docs/en/hooks-guide.md) run at fixed points (before/after a tool call, on stop, at session start). Handler types: shell command (usual), HTTP POST, an MCP tool call, or a `prompt`/`agent` hook (which asks another model, so isn't deterministic). For real enforcement use `command`, `http`, or `mcp_tool`, and add `onFailure: "block"` if the action should be stopped when the hook crashes or times out (e.g. a secret scanner).

- Formatter rule: `PostToolUse` hook matching `Edit|Write` running `npx prettier --write --ignore-unknown "$f"` on `.tool_input.file_path`. To also catch `sed -i` edits, add a hook that scans the working tree.
- Migrations rule: a `PreToolUse` hook that exits 2 for paths under `migrations/` (ask Claude to write it, then check `/hooks`), plus an `Edit(./migrations/**)` deny rule to cover some shell commands.
- Don't overdo it: hooks are for zero-exception rules; "Prefer named exports" stays in `CLAUDE.md`.

### Limit Access with Permission Rules and the Sandbox

[Permission rules](https://code.claude.com/docs/en/permissions.md) control what Claude can run, read, and fetch. `deny` rules hold in every mode, including auto and `bypassPermissions`:

```json
{
  "permissions": {
    "allow": ["Bash(pnpm tsc --noEmit)"],
    "ask": ["Bash(git push *)"],
    "deny": ["Read(./.env)", "Read(./.env.local)", "Read(./secrets/**)"]
  }
}
```

Rules match tool calls, not intent: `Read` rules also apply to some Bash commands (`cat .env`) but not to a script that opens the file; a `WebFetch` domain deny doesn't stop `curl` unless the sandbox is on. For OS-level filesystem/network limits, enable the [sandbox](https://code.claude.com/docs/en/sandboxing.md) with `/sandbox` (macOS, Linux, WSL2); it picks up `Read` deny and `WebFetch(domain:...)` rules. By default Claude can ask to retry a blocked command outside the sandbox; **strict sandbox mode** (`/sandbox` > Overrides) turns that off.

> Warning: auto mode is a classifier that can be wrong, can be tuned, and can be disabled by your org, so "never" rules belong in deny rules or hooks.

### Choose Who a Rule Applies To

- `.claude/settings.local.json` and `~/.claude/settings.json` — yours alone ("Yes, and don't ask again" saves to the local file).
- `.claude/settings.json` — the repo's, once committed. Deny rules apply immediately; `allow` rules wait until each person accepts the folder trust dialog, and workspace trust also gates when its hooks run.
- [Managed settings](https://code.claude.com/docs/en/managed-settings.md) — the organization's (admin console, MDM, or `managed-settings.json`); nothing personal overrides them.

Keep the enforced set small; at forty hooks/deny rules, most are probably preferences.

## Change a Default

Leave defaults alone until a task costs too much time, tokens, or interruptions; then run `/usage` to see where it went. A new session by default: starts interactive terminal/VS Code sessions in auto mode; runs **[Claude Opus at medium effort](https://code.claude.com/docs/en/model-config.md#default-model-setting)** on most plans and providers; delegates to subagents when it sees a reason; compacts as the conversation grows.

### Change the Permission Mode

- **Manual mode** — approve every non-read-only edit and command. Safe, but leads to rubber-stamping and stalls when you're away.
- **`bypassPermissions`** — approves everything deny/ask rules don't cover; only for disposable containers.
- **[Auto mode](https://code.claude.com/docs/en/permission-modes.md#eliminate-prompts-with-auto-mode)** (default for interactive terminal and VS Code) — a classifier checks actions before they run, focusing on `curl | bash`, production deploys and migrations, force pushes over others' work, sensitive data sent externally, and actions that look driven by content Claude read.

Blocked actions appear under **Recently blocked** in `/permissions`, where you can approve a retry. After **3 blocks in a row (or 20 total)**, auto mode pauses and goes back to asking. The sandbox still confines the shell commands it wraps. Saying "don't push until I've reviewed" is treated as a block signal by the classifier, but can be lost on compaction — use a deny rule for anything that matters.

If the classifier keeps blocking routine actions, add entries to `autoMode.allow` or describe trusted infrastructure in `autoMode.environment` (plain English; `/auto-mode-setup` can draft `environment` entries). Keep `"$defaults"` in every list or you replace built-in rules (including `soft_deny` blocks on force pushes and prod deploys). `autoMode` must live in `~/.claude/settings.json`; the classifier ignores it in project settings.

`Shift+Tab` cycles permission modes (including Manual), or start with `claude --permission-mode manual`. If Manual asks too often, `/fewer-permission-prompts` scans recent transcripts and allowlists common read-only Bash and MCP calls in `.claude/settings.json`.

### Change the Model and Effort

[Effort](https://code.claude.com/docs/en/model-config.md#adjust-effort-level) is the main control for how long Claude thinks. On most plans and providers the default Opus runs at `medium`, plenty for everyday feature work with a clear scope. Change with `/effort`:

- `high` / `xhigh` — when correctness hinges on easily overlooked cases (unfamiliar code, flaky tests, schema changes with many readers).
- `low` — fast back-and-forth you review anyway (brainstorming, first sketch, small renames).
- `max` — hard unattended problems (e.g. security vulnerability hunting); tends to overthink ordinary tasks.
- `ultrathink` in a single prompt — deeper reasoning for one turn without changing the setting.

Model: the default Opus handles most coding; Sonnet costs less on routine work; `/model fable` for Claude Fable 5.2; Haiku suits simple subagent jobs.

### Know What Subagents Cost

Claude delegates on its own: broad searches go to the built-in Explore agent, side tasks get forked while fork mode is on (default), and subagents run in the background by default. They pay off for parallel independent work, keeping long output out of the main conversation, an independent reviewer, or a reduced toolset. Costs: tokens (same usage pool) and sometimes time (a fresh subagent must regather context). By default it's the same or a smaller model — parallelism or fresh eyes, not a smarter answer. If Claude does the work itself and you wanted a subagent, ask for one in your prompt.

To spend less: set `model: haiku` for simple subagents; ask for short summaries; check `/usage` per subagent type; give a custom reviewer in `.claude/agents/` only `tools: Read, Grep, Glob` (harness-enforced read-only).

### Keep Cost and Context Down

With a 1M-token window on most current models and auto-compaction, running out is rare, but every request resends the whole conversation (discounted while the cache is warm). [`/usage`](https://code.claude.com/docs/en/costs) on Pro, Max, Ultra, Team, and Enterprise breaks usage down by skill, subagent, plugin, and MCP server, and flags patterns (long context, frequent cache misses) once one passes 10% of usage. Fixes:

- `/clear` between unrelated tasks (`/clear oauth-migration` names the session you're leaving).
- `/compact` with a focus; note `/compact` is itself a big request, especially after cache expiry.
- Watch background work: `/loop`, a goal's per-turn check, and subagents keep sending requests.

The prompt cache lasts about **an hour on a subscription** and **five minutes** on an API key, cloud provider, or usage credits; subagents get five minutes unless changed. On the one-hour cache, Claude Code can [compact an idle session](https://code.claude.com/docs/en/settings-reference.md#idlecompaction) holding ~200K tokens or more, so you continue from a summary; if you don't need the history, a fresh session still costs less.

## Steer the Session

Watch the first minute, press `Esc` the moment Claude drifts, and after two failed corrections run `/clear` and write a better prompt.

- `Esc` — stop the current turn, keep work so far. Background subagents have their own [stop shortcut](https://code.claude.com/docs/en/interactive-mode.md#general-controls).
- `/rewind` (or `Esc` twice on an empty prompt), in a local terminal session — roll code, conversation, or both back to an earlier prompt; can also summarize stale parts.
- `/clear` — start over with one new prompt folding in what you learned.

Checkpoints cover files edited with Claude's own file tools in the main conversation; Bash-only changes aren't restored. Use alongside git. Also: `/btw` answers a side question without adding to history; `/rename oauth-migration` then `claude --resume oauth-migration` picks up multi-day work (checkpoints included); `claude --continue` resumes the most recent session.

## Let Claude Run Without You

Before a run goes unattended, check:

1. Does it know what done looks like? (goal condition, spec file, failing test)
2. Can it check its own work? (test suite, `Stop` hook, review step)
3. What may it touch? (permission rules, `dontAsk`, sandbox, worktree, the one branch it may push)
4. What stops it? (`--max-turns`, `--max-budget-usd`, a spend limit)
5. Where does the result go and who signs off? (PR/comment/summary, then a person approving merge/deploy)

### Run Claude from a Script

[`claude -p "prompt"`](https://code.claude.com/docs/en/headless) runs once and exits (CI, git hooks, shell loops). Useful flags:

- `--bare` — skips hooks, skills, MCP servers, and `CLAUDE.md` files; doesn't use your claude.ai login (use `ANTHROPIC_API_KEY`, an `apiKeyHelper` in `--settings`, or cloud provider credentials). Hooks passed with `--settings` don't run under `--bare`.
- `--append-system-prompt`, `--mcp-config`, `--settings` — pass in what the run needs.
- `--allowedTools` plus `--permission-mode dontAsk` — pre-approve tools and refuse most other prompting calls.
- `--output-format json` (single result) or `stream-json` with `--verbose`.

```bash
for file in $(cat files.txt); do
  claude --bare -p "Migrate $file to the new logger API and commit. Reply OK or FAIL." \
    --allowedTools "Read,Edit,Bash(git add *),Bash(git commit *)" \
    --permission-mode dontAsk \
    --max-turns 20
done
```

A run that hits the turn limit exits with an error instead of replying. Try on three files first. Auto mode works with `-p` via `--permission-mode auto`: a classifier block denies that one action and Claude carries on; repeated blocks don't pause a non-interactive run (see [repeated block thresholds](https://code.claude.com/docs/en/permission-modes.md#repeated-block-thresholds)).

### Start Runs on a Schedule or an Event

Inside a session, [`/loop`](https://code.claude.com/docs/en/scheduled-tasks#run-a-prompt-repeatedly-with-%2Floop) repeats a prompt on an interval (`/loop 15m check CI on this branch, and if it's red ... fix it and push`); each run is another turn in the same session, so don't leave one going in a long conversation. For work while your laptop is closed, [`/schedule`](https://code.claude.com/docs/en/routines#create-from-the-cli) creates a [cloud scheduled task](https://code.claude.com/docs/en/routines.md) (needs a claude.ai login, not an API key); add a GitHub-event trigger by asking Claude, or an API trigger at claude.ai/code/routines. Protect `main` with a branch rule the task can't bypass, and watch the first few runs.

### Run Sessions in Parallel

- [`claude -w feature-auth`](https://code.claude.com/docs/en/worktrees#start-claude-in-a-worktree) starts a session in a new worktree; the desktop app does the same with its **Worktree** option; each Anthropic-hosted cloud session gets its own checkout.
- Worktrees are fresh checkouts: list needed gitignored files (e.g. `.env`) in `.worktreeinclude` (gitignore syntax; copied, so keep it to small files, not `node_modules`). For dependencies, keep the install command in `CLAUDE.md`.
- Cleanup: on exiting an unnamed worktree session, Claude Code can remove a worktree it created if `git status` is clean with no new commits (otherwise, or if named with `-n`/`/rename`, it asks). Leftover subagent/background worktrees are auto-removed once older than `cleanupPeriodDays` and holding no work. `claude -p --worktree` runs must be cleaned up manually (`git worktree remove <path>`, `git worktree unlock <path>` if locked).
- `/batch <instruction>` splits a large mechanical change into 5 to 30 units, shows the plan, then gives each unit its own worktree, and each opens a PR or reports what happened. [`claude agents`](https://code.claude.com/docs/en/agent-view) (research preview) gives you one screen for your background sessions.
- A second session in the same checkout is an easy independent reviewer; paste its findings into the first session, or ask it to [send them](https://code.claude.com/docs/en/cross-session-messaging.md).

## What You Can Stop Doing

| Old advice | Why it's gone |
|---|---|
| Context window is your main constraint; manage it aggressively | 1M-token windows and automatic compaction make running out rare. `/clear` between tasks is still worth it for focus and cost. |
| Add IMPORTANT / ALL CAPS to instructions Claude misses | Current models follow plain lines; emphasis causes over-application. Unbendable rules → hook or deny rule; lost lines → shorter file. |
| Use subagents to protect your context window | Rarely the problem now. Subagents still help for parallelism, noisy output, and independent review, at extra token cost. |
| Delegate to a subagent for a better answer | Same task, same answer quality. A fresh reviewer helps, which is different. |
| `think hard` / `think harder` / `be thorough` | Effort is the control; those are ordinary text. `ultrathink` still works for one turn. |
| Tell Claude to keep going, loop until done, don't be lazy | Current models carry on through agreed tasks; such lines cause over-work. Give a check instead; say `continue` if it stops; use `/goal` or a `Stop` hook for unwatched runs. |
| Describe architecture and file layout in `CLAUDE.md` | Claude reads the repo itself. |

## Related Resources

- [How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works.md)
- [Explore the context window](https://code.claude.com/docs/en/context-window.md)
- [Extend Claude Code](https://code.claude.com/docs/en/features-overview.md)
- [Choose a permission mode](https://code.claude.com/docs/en/permission-modes.md) / [Configure permissions](https://code.claude.com/docs/en/permissions.md)
- [Manage costs effectively](https://code.claude.com/docs/en/costs.md)
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless.md) / [Cloud scheduled tasks](https://code.claude.com/docs/en/routines.md)
- [Set up Claude Code for your organization](https://code.claude.com/docs/en/admin-setup.md)
