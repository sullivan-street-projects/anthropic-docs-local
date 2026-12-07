# Weekly Update Summary - 2026-12-07

First refresh in 43 days (last run 2026-10-25).

## What Changed

**Model launch cascade (Fable 5.2 / Mythos 5.2, Nov 9)**
- `models/overview.md`, `api/models-overview.md`, `models/deprecations.md` - Fable 5.2 ($8/$40) is the top current model; Fable 5.1 moved to legacy; Sonnet 4.5 retired (Nov 30); Opus 4.5 deprecated (retires Jan 22, 2027); `temperature`/`top_p`/`top_k` removed in API version 2026-10-21.

**SDKs (github-raw)** - Python 2.4.0 to 2.18.0, TypeScript 1.4.0 to 1.18.0 (CHANGELOG + README); `claude-code/CHANGELOG.md` to v2.1.337; cookbooks, skills and claude-code READMEs.

**Release notes** - platform + api: Oct 23 to Dec 4 entries (Terraform provider, Managed Agents on Bedrock, file checks for inference hooks, fast mode removed for Opus 4.8). Help Center is now a JS changelog: Nov 10 to Dec 4 entries added; Oct 22 to Nov 9 not retrievable.

**Claude Code docs** - hooks (34 events, PreSkillShellCommand, onFailure, exit-code matrix), MCP (+ credentials best practice), features, plugins (live page split), scheduled tasks (30-day expiry), Agent SDK README/quickstart, CLI flags in the loop-scheduling doc.

**API docs** - messages, overview, errors, streaming, tool-use, vision, memory-tool, web-search-tool, adaptive/extended thinking, effort, compaction, context-windows, migration guide (now an index), other SDKs (Terraform provider, latest versions).

**GitHub index** - 116 to 120 repos.

**New tracked sources (4)** - `claude-code/plugin-evals.md`, `skills/claude-code-skills.md`, `claude-code/whats-new.md`, `api/prompt-engineering-overview.md`.

**Not changed** - ~150 web-extracted news/research/engineering snapshots, model announcement pages, x.com threads, both PDFs, both arXiv entries; `agent-sdk/typescript-v2-preview.md` (source 404 since March; removal awaits owner confirmation).

## Open Items

- Untracked new first-party posts (list in `tasks/discovery-log.md`), incl. the Fable 5.2 launch page.
- Per-model docs pages (`/docs/en/models/<model>/...`) and the split thinking/compaction/plugins pages are not mirrored; affected local files say so.
- `validate.js`: 0 errors, 205/205 hashes verified.
