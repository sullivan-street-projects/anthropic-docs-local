# Weekly Update Summary - 2026-12-22

**Claude Opus 5.6 and Claude Sonnet 5.6 launched on Dec 21.** Claude Code went from 2.1.347 to 2.1.355, the Python SDK to 2.24.0 and the TypeScript SDK to 1.24.0. 13 sources were added: the launch page, 9 posts from Dec 15-21 and 3 older posts that earlier scans missed. 29 of the 35 docs-site pages had changed upstream.

## What Changed

**models**
- `claude-opus-5-6-sonnet-5-6.md`: **new**, the launch post (benchmarks, tester reports, safeguards, availability)
- `overview.md`: Opus 5.6 is now the "start with" model. The current lineup is Fable 5.2 / Opus 5.6 / Sonnet 5.6 / Haiku 5.5. Opus 5.5 and Sonnet 5.5 moved to legacy. New migration section.
- `deprecations.md`: Active rows for `claude-opus-5-6` and `claude-sonnet-5-6` (retire not sooner than Dec 21, 2027). Opus 4.5 replacement is now Opus 5.6, or Opus 5.5 if you can't meet the data-retention requirement.

**api**
- `models-overview.md`: the same model changes, in this file's format
- `errors.md`: new validation errors ("thinking cannot be disabled", `between_tools` not supported, data retention required), `schema_compilation_rate_limit_exceeded` (429), `schema_enforcement_failed` behaviour, TLS P-384 / future TLS 1.3 requirement
- `messages-api.md`: 5.6 model IDs, `schema_enforcement_failed` stop reason, new `wait_20261101` server tool with `tool_result.status`, new error codes
- `effort-parameter.md`, `adaptive-thinking.md` (rewritten into a short guide), `extended-thinking.md` (now a short legacy page): 5.6 defaults and constraints
- `streaming.md`: thinking `display: "titles"` (beta). On models after 5.5, partial structured or strict-tool output must be discarded and the request resent.
- `vision.md`: admins can turn off images and PDFs sent by URL (`organization_media_urls_disabled`)
- `context-windows.md`, `tool-use.md`, `memory-tool.md`, `web-search-tool.md`, `overview.md`, `migration-guide.md` (now links the 5.6 guides): content refresh

**sdks**
- `python/CHANGELOG.md` (2.21.0 → 2.24.0), `typescript/CHANGELOG.md` (→ 1.24.0): content refresh
- `python/README.md`, `typescript/README.md`: example model is now `claude-opus-5-6`
- `other/overview.md`: new **Rust SDK (beta)**, latest versions updated

**claude-code**
- `CHANGELOG.md`: 2.1.348 → **2.1.355** (8 releases, ~630 lines)
- `hooks.md`: `model` / `context_window` input fields, `UserPromptSubmit` attachments, rules for deferring several tool calls, `SubagentHandback` notes
- `mcp-servers.md`: MCP events (public beta); MCP skills on cloud sessions; MCP skills **on by default for Team/Enterprise from Jan 21, 2027**; scanned-skill limit raised to 16 MiB / 512 files
- `scheduled-tasks.md`: tasks run in the host's time zone; expiry wording
- `plugin-evals.md`, `features.md`, `plugins.md` (verified, no change), `whats-new.md` (unchanged)

**docs / skills / engineering**
- `best-practices-loop-scheduling.md`: `--advisor` deprecated (off in January 2027); `--max-budget-usd` resume note
- `best-practices-mcp-credentials.md`: corrected. In `-p` and SDK runs, a stdio server that exits mid-session is restarted on the next tool call.
- `skills/claude-code-skills.md`: synced-skill naming simplified; connector skills need v2.1.347+
- `engineering/claude-code-best-practices.md`: default model is now "Claude Opus" with no version number; AGENTS.md note; worktree changes

**release-notes**
- `platform.md`, `api.md`: Dec 15-21 entries
- `help-center.md`: 57 entries from Dec 14-21

**news / research (new)**
- news: piloting-a-speed-limit, updating-claudes-constitution, expanding-safeguards-ai-research, model-hardware-standard-arm, disrupting-deceptive-recruitment-russia, policy-principles-embedded-evaluators
- research: ai-changing-ai-research, aligning-claude, progress-on-flashprove, plus backlog finding-logic-bugs, discovering-vulnerabilities-with-claude, attack-surface-reduction

**Not refreshed:** `github-repos/index.md` (the org API returns 403 in this scoped session). No new Anthropic-authored arXiv papers.

## So What - Why It Matters

- **New default models.** Opus 5.6 ($4/$20 per Mtok) and Sonnet 5.6 ($2/$10) both have 1M context and 128K max output, with an Oct 2026 knowledge cutoff. Claude Code now uses them by default on most plans and providers. On Enterprise plans an admin must turn them on first.
- **Thinking can't be turned off on the 5.6 models.** Adaptive thinking is always on: `thinking: {"type": "disabled"}` returns a 400, and on Sonnet 5.6 so does `between_tools`. Default effort is `medium`, and an effort level saved for 5.5 does not carry over.
- **Structured outputs no longer guarantee a match.** On models after 5.5, output that never matches your schema usually comes back as a 200 with `stop_reason: "schema_enforcement_failed"`. Code that assumed a guaranteed match needs to handle this.
- **Data retention.** Opus 5.6 requires 30-day data retention unless your organization qualifies under Legacy ZDR. Opus 5.5 is the fallback for zero-data-retention workspaces.
- **SDK breaking changes.**
  - Many deprecated beta header values were deleted. Pass `files-api-2025-04-14` and `skills-2025-10-02` as plain strings until you migrate.
  - `mcp_tool_result` content can now include images (`mcp-client-2026-11-21`), so code that assumes text must check each item's type.
  - The Python agent toolset now refuses absolute symlinks, and `BashSession()` should be replaced with `BashSession.start()`.
- **Claude Code breaking or behaviour changes:**
  - `sonnet` and `opusplan` now point to Sonnet 5.6 on Bedrock, which turns the to-do list off.
  - Microsoft Foundry now defaults to Sonnet 5.6.
  - The self-hosted runner has several breaking changes (log text, `EnterWorktree`, split index).
  - Cloud sessions can no longer reach DSA-only SSH servers on or after Jan 4, 2027.
- **Policy and research.** The new posts cover a pilot "speed limit" on AI self-improvement, an updated constitution, new limits on AI-research help (`frontier_llm` refusals now include adjacent research), and alignment training and evaluation reports.

## Action Items

- **Anything that sets `thinking: disabled` or `between_tools`** (including `CLAUDE_CODE_EXTRA_BODY`) will fail on the 5.6 models. Remove the setting, or pin the 5.5 models.
- **Anything that relies on strict structured outputs**: handle `schema_enforcement_failed`, and discard and resend structured or strict-tool streams that are interrupted.
- **ZDR workspaces**: Opus 5.6 is refused without 30-day retention. Stay on Opus 5.5 or check Legacy ZDR eligibility.
- **Old beta headers in our code**: search for `prompt-caching-2024-07-31`, `token-efficient-tools-2025-02-19`, `extended-cache-ttl-2025-04-11` and the others in the list, and remove them.
- **Team/Enterprise**: MCP skills turn on by default on **Jan 21, 2027**. Opt out before then if needed. `--advisor` stops working in January 2027.
- **Open owner decisions** (unchanged): two same-post duplicate pairs flagged by the validator (effective-context-engineering, claude-opus-4-8). The Opus 5.6 / Sonnet 5.6 system card PDF (23.6 MB) has not been ingested yet.
- **Docs disagree with each other**: the deprecations page still lists Opus 5.5 and Sonnet 5.5 as Active while both overviews call them legacy. The Messages API enum still points Opus 4.5 users to Opus 5.5. Both are mirrored as published.
