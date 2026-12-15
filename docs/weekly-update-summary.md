# Weekly Update Summary - 2026-12-15

A full week since 2026-12-08. There are no new models. Claude Code went from 2.1.339 to 2.1.347, the Python SDK to 2.21.0, the TypeScript SDK to 1.21.0, and 15 anthropic.com posts were added (7 of them backlog).

## What Changed

**claude-code**
- `CHANGELOG.md`: content refresh, 2.1.340 → **2.1.347** (5 releases, ~480 lines)
- `hooks.md`: new `Interrupt` event (35 events now); `overloaded` dropped from `StopFailure` matchers; `InstructionsLoaded` fires for `AGENTS.md`; `bashEditDiff` fields
- `mcp-servers.md`, `features.md`, `plugins.md`, `plugin-evals.md`: content refresh (MCP skills on clouds, MCP task requirements, mock-server changes in plugin evals)
- `whats-new.md`, `scheduled-tasks.md`: verified, no change

**sdks**
- `python/CHANGELOG.md` (2.18.0 → 2.21.0), `typescript/CHANGELOG.md` (→ 1.21.0), `other/overview.md` (latest versions of all 8 SDKs and the CLI): content refresh

**api / models**
- `messages-api.md`: new `cryptanalysis` refusal category, new error codes, `claude-mythos-preview` removed from the model enum
- `errors.md`, `vision.md`, `tool-use.md`, `web-search-tool.md`: content refresh
- `models/overview.md`, `api/models-overview.md`: new Models API capability fields (`server_tools`, `async_tools`, `code_execution`, `line`)
- `models/deprecations.md`: Sonnet 3.x replacements now point to `claude-sonnet-5-5`; retired models return 404 `not_found_error`
- 9 other API pages: verified, no change in substance

**release-notes**
- `platform.md`, `api.md`: Dec 9–14 entries
- `help-center.md`: 48 entries from Dec 8–14

**skills / agent-sdk / engineering / docs**
- `skills/claude-code-skills.md`: skill-sync and `disallowed-tools` changes
- `agent-sdk/README.md`, `examples.md`: settings now load from `.claude/` by default
- `engineering/claude-code-best-practices.md`: the live page was fully rewritten, so the local copy was rewritten to match
- `docs/best-practices-*.md`: MCP logout/revoke details and loop/CLI flags

**New sources (15)**
- research: Economic Index "Undercurrents" report + December data release, Evidence from scaling agents, Understanding the acceleration in AI capabilities, The political economy of multi-agent governance, 18-year-old server firmware vulnerability, plus backlog: zero-days, formal-verification, When AI builds itself
- news: Risk Report update (alignment and AI R&D risk), plus backlog: Project Deal, Anthropic × NEC, Fable 5 cyber safeguards, rare-disease grants
- engineering: Containing AI agents with honeytokens

**Not refreshed**: `github-repos/index.md`, because this scoped session gets a 403 from the org API. No new Anthropic arXiv papers.

## So What - Why It Matters

- **Claude Code 2.1.347 has four breaking changes:**
  - **`CLAUDE_CONFIG_DIR`:** when it is set, `~/.claude` instructions stop loading.
  - **TLS:** certificates that aren't marked as a CA are now refused.
  - **`xargs`:** commands run through it are no longer covered by allow rules like `Bash(rm *)`.
  - **Read-only Bash in Agent SDK apps and GitHub Actions:** commands that use shell syntax (`$`, brackets) now need a permission or an allow rule.
- **Other Claude Code changes worth knowing:**
  - A built-in guard refuses to `rm` your home folder or a top-level system folder.
  - Linux sandbox: the system's `bwrap`/`socat` binaries are now preferred (2.1.346, breaking).
  - Invalid managed `sandbox` values now restrict commands or stop startup (2.1.345, breaking).
  - The self-hosted runner has several more breaking changes in 2.1.340 and 2.1.345.
- **Plugins API is GA:** the `ce-plugins-2026-09-01` header is no longer needed. In the SDKs, beta plugin error types were renamed, `set` became `update`, and `content_scan.reason` values changed from kebab-case to snake_case. Code that compares the old strings stops matching **without raising an error**.
- **Async tools** on the Messages API and Managed Agents: Claude keeps working while a slow tool runs, and the result is sent later.
- **New API errors and refusal category:** `inference_geo_required`, `linked_billing_required`, `media_download_failed`/`media_processing_failed` and `request_json_values_limit_exceeded`, plus a new `cryptanalysis` refusal category. The Usage Policy was also updated on Dec 8 for cryptanalysis.
- **Telemetry destinations:** Console API keys (Admin keys included) can now only view and test them. Use the Console or the `ant` CLI to change them.
- **Mythos Preview:** the SDKs and the Messages API enum have dropped `claude-mythos-preview`, but the deprecations page still says "Deprecated, retirement TBA". The local files mirror each page as it currently stands.
- **Apps (Dec 8–14):**
  - Model router "Auto" is in beta for Enterprise.
  - Claude Tag in Slack is GA.
  - Computer use in Claude Code is in beta on Team and Enterprise.
  - Local code reviews follow `REVIEW.md`.
  - Admins can lock effort level.
  - Dispatch in Cowork is retired.
  - The old QuickBooks connector stops working in January 2027.
- **Research:**
  - Anthropic raised its misalignment risk estimate (still "low") and moved automated AI R&D risk to "uncertain".
  - The Economic Index finds no unemployment or pay effect from AI yet, and estimates +0.3–1 pp/yr US productivity growth.

## Action Items

- **If you set `CLAUDE_CONFIG_DIR`**, add `@~/.claude/CLAUDE.md` to that directory's `CLAUDE.md`, or your global instructions stop loading in 2.1.347.
- **Check allow rules for `xargs` pipelines and Agent SDK / GitHub Actions workflows** that rely on read-only Bash with `$` or brackets. Those commands now prompt, or fail in `claude -p`.
- **Plugins API callers:** remove the beta header, rename `set` → `update`, and update any comparisons on `content_scan.reason` (kebab-case → snake_case).
- **Automation that edits telemetry destinations with a Console API key** will now fail. Move it to the Console or the `ant` CLI.
- **The validator now flags two duplicate posts** for the owner to decide on: `engineering-effective-context-engineering` / `claude-code-context-engineering`, and `model-opus-4-8` / `news-claude-opus-4-8`.
- Repo process: all 35 docs-site sources now have upstream baselines, so next week `node scripts/upstream-check.js` lists only the pages that really changed.
