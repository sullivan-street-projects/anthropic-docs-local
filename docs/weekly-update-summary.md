# Weekly Update Summary - 2026-12-29

A quiet holiday week: no new model, no deprecations, no pricing changes. The main news is the **Resumable Messages beta** (SDKs, API docs and release notes all changed for it) and a **Claude Code deprecation date**: the experimental advisor turns off on January 5, 2027.

## What Changed

**SDKs** (content refresh)
- `sdks/python/CHANGELOG.md`: 2.24.0 → 2.25.0
- `sdks/typescript/CHANGELOG.md`: 1.24.0 → 1.25.0
- `sdks/other/overview.md`: every SDK and the `ant` CLI up one minor version (CLI 2.24.0, Go 2.27.0, Java 3.27.0, C# 13.25.0, PHP 1.25.0, Ruby 2.25.0)

**API** (content refresh)
- `api/streaming.md`, `api/errors.md`: Resumable Messages; new `server_timeout` stop reason; "models later than Claude 5.5" caveats removed from the structured-output notes
- `api/messages-api.md`: new error codes (400: `access_transparency_not_approved`, `human_review_exemption_not_approved`, `storage_not_approved`; 503: `authorization_check_inconclusive`, `authorization_check_unavailable`)
- `api/web-search-tool.md`: `max_uses` and `pause_turn` behaviour with resumption

**Release notes** (content refresh)
- `release-notes/platform.md`, `release-notes/api.md`: Dec 22 entries, plus Nov 24 and Dec 3 entries that weren't mirrored before
- `release-notes/help-center.md`: Dec 22 (advisor turning off, telemetry destinations, projects messaging each other)

**Claude Code** (content refresh)
- `claude-code/CHANGELOG.md`: 2.1.355 → 2.1.358 (one Windows auto-mode fix; the rest are bug fixes)
- `claude-code/hooks.md`: WorktreeCreate triggers and path rules, new WorktreeRemove section, `is_interrupt` in PostToolUseFailure
- `claude-code/mcp-servers.md`, `docs/best-practices-mcp-credentials.md`: only the v2 client runtime since 2.1.323 (stricter OAuth issuer/token-endpoint checks), per-server `discoveryCache: false`, MCP skills out of beta, sign-out/revocation steps
- `docs/best-practices-loop-scheduling.md`: new `--allow-account-switch` flag; `--max-turns`, `--tools` and `--restricted` details
- `claude-code/features.md`, `plugins.md`, `scheduled-tasks.md`, `plugin-evals.md`, `engineering/claude-code-best-practices.md`, `agent-sdk/README.md`: small wording and link updates

**Research** (new content)
- `research/oss-scanner-dec-2026.md`: "OSS Scanner: Early results and updates" (Dec 22)
- `research/will-claude-discover-dark-matter.md` (Dec 22, guest post)
- `research/tools-for-a-golden-library.md` (Dec 23, guest post on formalising mathematics in Lean)

**Staff practices** (new content)
- 4 notes in `claude-code/staff/`: Katelyn Lesse (Pragmatic Engineer; written from the host's takeaways because the full transcript wasn't read), Dianne Penn, Fiona Fung and Cat Wu (Lenny's Podcast)
- `docs/best-practices-from-staff.md`: about 24 new practices and two new sections ("Keeping up with new models", "Running a team")
- 12 queue items dismissed (a news roundup and 11 YouTube launch/brand clips). Still queued: Emmanuel Ameisen, Amol Avasare, Jenny Wen

**Repo tooling**
- New `scripts/discover-posts.js`: finds untracked anthropic.com posts from the sitemap

## So What - Why It Matters

- **Resumable Messages (beta, `resumption-2026-10-08`)**: a response that stops at `max_tokens`, at the server timeout or with `pause_turn` can return a resumption token, and Claude continues from where it stopped. With the beta on, a server time-limit `timeout_error` becomes a 200 with `stop_reason: "server_timeout"`. SDKs 2.25.0 / 1.25.0 add `server_timeout_minutes` and auto-resume middleware.
- **Beta type change**: in the beta types, `stop_details` is now a union, so check its type before you read a refusal's fields. Beta `content_block_stop` can carry an incomplete block.
- **Claude Code advisor turns off on Jan 5, 2027** in the CLI, Desktop and VS Code on Anthropic's own API and apps. An environment variable turns it back on for now; the suggested replacement is a subagent that uses a stronger model.
- **MCP OAuth is stricter**: since 2.1.323 only the v2 client runtime is used, and it checks OAuth issuers and token endpoints. `MCP_SDK_GENERATION=v1` now means a compatibility mode that weakens those checks.
- **Enterprise analytics**: cost and usage reports can now contain `null` in `model`, `product` and `context_window` (data from Nov 1). They also show some costs during the month, so November and December totals can be higher than in rows you saved earlier.
- **Discovery gap closed**: the OSS Scanner post was missing from the /research index page and was found only through the sitemap. The sitemap also lists 322 older untracked posts.

## Action Items

- **Code on the beta Messages types**: update any code that reads `stop_details` as a refusal object directly. It's a union in Python SDK 2.25.0 and TypeScript SDK 1.25.0.
- **Claude Code advisor users**: plan for January 5, 2027. Switch to a subagent that uses a stronger model, or set the environment variable to keep the advisor for now (it then counts toward usage limits or is billed).
- **Custom MCP servers with OAuth**: check that the issuer and token endpoint match the server. Don't rely on `MCP_SDK_GENERATION=v1` as a workaround, because it weakens security.
- **Saved Enterprise usage/cost reports**: request November and December 2026 again, and accept `null` values.
- **Not refreshed this run**: `github-repos/index.md` (GitHub org API refused in this scoped session, as in earlier runs). X accounts @bcherny and @_catwu were NOT CHECKED by the staff script. No new Anthropic-authored arXiv papers.
- **Owner decision (optional)**: optimization #30, triage of the 322-post sitemap backlog.
