---
title: "Update Failure Log"
created_at: "2026-03-15T00:00:00Z"
---

# Update Failure Log

Track source-specific failures with resolutions. Review at session start to avoid repeating mistakes.

## Format

```
### YYYY-MM-DD — source_id
- **Error**: What went wrong
- **Resolution**: What fixed it
- **Prevention**: Rule to add to lessons.md or validate.js if recurring
```

## Log

### 2026-12-15 - github-repos-index not refreshed (scoped session)

- **Error**: `api.github.com/orgs/anthropics/repos` returned 403 (cloud session scoped to this repository).
- **Resolution**: Index left at its 2026-12-07 contents and timestamp; not bumped. Third weekly run in a row.
- **Prevention**: Known limit. Refresh from a local or unscoped session (optimizations #25).

### 2026-12-15 - no other fetch failures

- **Note**: 8 github-raw (curl), 35 docs-site `.md` pages, the claude.com changelog RSS + 49 entry pages, 16 candidate anthropic.com posts (15 kept): all HTTP 200. 6 background agents, 0 stalls (agents read pre-downloaded pages from scratch). arXiv: no new Anthropic-authored papers.

### 2026-12-07 — agent-sdk-typescript-v2 (confirmed 404, ~15th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (curl re-verified; last_fetched 2026-04-05, 246 days stale). One Layer-4 staleness warning per cycle.
- **Resolution**: NOT re-fetched, NOT auto-deleted (Phase 4e; unattended run). Local file preserved.
- **Prevention**: Removal or repoint to code.claude.com/docs/en/agent-sdk/* is overdue; needs the owner's confirmation. Optimizations item #18.

### 2026-12-07 — release-notes-help-center (partial retrieval)

- **Error**: The Help Center release-notes page is now a JS-driven changelog; the first-page HTML lists only Nov 24 - Dec 4 entries and the RSS feed (claude.com/changelog/rss.xml) only reaches Nov 10, titles only. Entries between Oct 22 and Nov 9 could not be retrieved.
- **Resolution**: Added Nov 10 - Dec 4 entries (titles + summaries where the page had them) and an explicit gap note in the file. No guessed entries.
- **Prevention**: lessons.md entry; next run can retry the "View more" API if one is found.

### 2026-12-07 — resources.anthropic.com / www-cdn PDFs (not re-downloaded)

- **Error**: Both tracked PDFs (building-skills-guide, how-anthropic-teams-use) answered HTTP 200 again (they were 404 on 2026-04-05) but a follow-up hash download returned empty, so no content comparison was possible.
- **Resolution**: Local PDFs left untouched; timestamps not bumped.
- **Prevention**: Re-test with a longer timeout next run; if the bytes differ, re-download and re-hash.

### 2026-12-07 — no fetch failures (actively-fetched sources)

- **Note**: 8 github-raw (curl, all changed), 28 docs-site pages via raw `.md` endpoints (all HTTP 200), github-repos API (3 pages), help-center HTML + RSS, 3 discovery index pages, 4 new-source pages. Content refresh done by 7 content agents reading from disk: 0 stalls; 1 harness warning on hooks.md (agent re-read verified: frontmatter and structure intact). 205/205 hashes verified.
### 2026-12-06 — scheduler gap: 5 weekly runs stranded on unmerged branches (INFRASTRUCTURE, not a source)

- **Error**: No full update reached `master` between 2026-10-25 and 2026-12-06 (6 weeks). `git branch -r --no-merged master` showed the 11-08 (`busy-taussig-e45929`), 11-15 (`funny-swanson-de3200`), and 11-16 (`zealous-heisenberg-g5tvs2`) runs had each committed a full update to their own branch but the fast-forward-to-master step never landed; the 11-01, 11-22, and 11-29 runs appear not to have run at all. master sat at 2026-10-25 the whole time.
- **Resolution**: Reset this worktree branch to the newest stranded branch (g5tvs2, 11-16; master was still an ancestor, so ff-able), preserving all November work, then brought the volatile sources live to 2026-12-06 and reconciled the model lineup against the live pages (two lifecycle transitions had stacked up — Sonnet 4.5 retired, Opus 4.5 deprecated). Harvested 3 unique one-off posts from the 11-08 branch. One clean commit, ff-pushed to master.
- **Prevention**: Surface the scheduler failure to the user as the top action item — a 6-week silent gap is the real defect, bigger than any single doc change. The recovery pattern is recorded in lessons.md ("A skipped-scheduler GAP strands prior work…"). Also added a validate.js model-lifecycle retirement-date staleness check so a stale status (from dates passing during a gap) is flagged automatically next time.

### 2026-12-06 — agent-sdk-typescript-v2 (confirmed dead, ~15th cycle) + no actively-fetched failures

- **Note**: `https://github.com/anthropics/agent-sdk` remains dead (not re-fetched; known). All actively-fetched sources succeeded this run: 3 github-raw CHANGELOGs via curl (Python 2.17.0, TS 1.17.0, Claude Code 2.1.337; READMEs + skills/cookbooks unchanged); live model-deprecations/overview/api-overview and platform/api/help-center release-notes pages (via the built-in browser); org GitHub API pages 1–2 (**reachable this session**, 120 repos — contra the 11-16 scoped-403 note); 12 new-source fetches via 3 parallel **foreground** web-fetch agents (no background agents → zero 600s-watchdog stalls). 0 sha256 mismatches after single-writer reconcile; **228/228 hashes verified**. Only "failure" was the known-dead agent-sdk source, intentionally not fetched.
- **Prevention**: Remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, or repoint to code.claude.com/docs/en/agent-sdk/*. Still escalated to the user (Phase 4e; permanent deletion needs confirmation). Optimizations item #18.

### 2026-11-16 — github-repos-index (github-api) not refreshed

- **Error**: `https://api.github.com/orgs/anthropics/repos?per_page=100` returned HTTP 403 via curl and `gh`: "This GitHub API path is not available: sessions are bound to their configured repositories."
- **Resolution**: Skipped. `github-repos/index.md` left at its 2026-10-25 content and timestamp (not bumped). Did not route around the session scope.
- **Prevention**: Run the github-api refresh from a session with unscoped GitHub access, or find a non-API source. See meta-synthesis 2026-11-16 deferred item.

### 2026-11-16 — agent-sdk-typescript-v2 (unverifiable, ~15th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` now returns 403 from this session's proxy, not the earlier 404, so it could not be re-verified. Last confirmed 404 was 2026-10-25.
- **Resolution**: Not fetched, not deleted (needs user confirmation).
- **Prevention**: Remove the manifest entry and `agent-sdk/typescript-v2-preview.md`, or repoint them to code.claude.com/docs/en/agent-sdk/*. Still waiting on the user.

### 2026-11-16 — research-investigating-vault-particles (write blocked)

- **Error**: The discovery-added page `https://www.anthropic.com/research/investigating-vault-particles-with-claude` (Nov 4) fetched fine, but a safety check stopped the subagent's write of `research/investigating-vault-particles-with-claude.md`.
- **Resolution**: Not retried and not added to the manifest. Deferred in discovery-log for manual review.
- **Prevention**: None needed. A blocked write is a deliberate stop, not something to route around in unattended runs.

### 2026-11-16 — no other fetch failures

- **Note**: All 8 github-raw sources were fetched with curl. All 9 manual docs were checked against the live pages: 8 changed, agent-sdk/examples.md unchanged. 5 live model and release-note pages were fetched, 12 new sources added. 6 background agents ran in batches of 6 or fewer with no 600s-watchdog stalls. arXiv: no new Anthropic-authored papers (the arXiv API rate-limited the discovery agent; web search found nothing).


### 2026-10-25 — agent-sdk-typescript-v2 (confirmed 404, ~14th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (re-verified via the repos API scan; not fetched). last_fetched 2026-04-05 (203 days stale). Emits one Layer-4 staleness warning per cycle.
- **Resolution**: NOT re-fetched (known dead). NOT auto-deleted (Phase 4e: 404 → log + user-alert; permanent deletion needs user confirmation). Local file `agent-sdk/typescript-v2-preview.md` preserved.
- **Prevention**: Remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, OR repoint to current Agent SDK docs (code.claude.com/docs/en/agent-sdk/*, live and tracked via the manual agent-sdk-readme/quickstart sources). Concrete case for optimizations item #18 (lifecycle_status). Now 203 days / ~14 cycles — removal is well overdue.

### 2026-10-25 — no fetch failures (actively-fetched sources)

- **Note**: All actively-fetched sources succeeded. 8 github-raw via curl (5 changed: both SDK CHANGELOGs + READMEs, claude-code CHANGELOG; 3 unchanged: claude-code/skills READMEs, cookbooks index). hooks.md verified vs live and updated (hook concurrency cap + skill-hook per-source limits, both newly documented since 10-18). 6 live aggregation/model/release pages (release-notes api/platform/help-center updated; models/overview + api overview verified — lineup unchanged, new API version `2026-10-21` noted). github-repos API pages 1–2 (regenerated index, 116 repos). help-center page (Claude Duet). 6 new-source fetches (4 news + 2 research). 3 discovery index pages (news/research/engineering). No 404s on code.claude.com, platform.claude.com, support.claude.com, or www.anthropic.com. **Zero background agents** (all fetches inline by the orchestrator) → zero 600s-watchdog stalls. 0 sha256 mismatches after single-writer reconcile; **201/201 hashes verified**. **No model launch** (SDK CHANGELOGs add no new model ID, despite the SDK major-version bump to 2.0.0/1.0.0) → model-launch cascade did not fire; lineup-consistency check passed (15 active IDs). The only 404 was the known-dead agent-sdk source (above), intentionally not fetched.

### 2026-10-18 — manifest metadata timestamp drift (self-inflicted, caught + fixed same run)

- **Error**: The single-writer reconcile script set `metadata.last_full_update` to 2026-10-18 but left the TOP-LEVEL `last_full_update` at 2026-10-11. `validate.js` and the staleness math read the top-level field, so the mirror reported wrong "days behind" numbers while passing (dates silently disagreed). Root cause: `manifest.json` carries a `metadata` block that duplicates `last_full_update`/`last_discovery_run`, and the script assumed `metadata.X` was authoritative.
- **Resolution**: Set the top-level `last_full_update`/`last_discovery_run` to 2026-10-18 (re-validated: Layer 1 now reads 2026-10-18). Added a Layer-1 consistency check in `validate.js` that errors if the `metadata` copies disagree with the top-level fields.
- **Prevention**: lessons.md rule added — always write the top-level timestamp fields; the metadata copy is cosmetic. The new validation check backstops any future drift (verified it errors + exits 1 on injected drift).

### 2026-10-18 — agent-sdk-typescript-v2 (confirmed 404, ~13th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (re-verified via the repos API scan; not fetched). last_fetched 2026-04-05 (196 days stale). Emits one Layer-4 staleness warning per cycle.
- **Resolution**: NOT re-fetched (known dead). NOT auto-deleted (Phase 4e: 404 → log + user-alert; permanent deletion needs user confirmation). Local file `agent-sdk/typescript-v2-preview.md` preserved.
- **Prevention**: Remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, OR repoint to current Agent SDK docs (code.claude.com/docs/en/agent-sdk/*, live and tracked via the manual agent-sdk-readme/quickstart sources). Concrete case for optimizations item #18 (lifecycle_status).

### 2026-10-18 — no fetch failures (actively-fetched sources)

- **Note**: All actively-fetched sources succeeded (8 github-raw via curl; 5 changed [claude-code CHANGELOG, both SDK CHANGELOGs + READMEs], 3 verified-unchanged [claude-code/skills READMEs, cookbooks index]; claude-code/hooks.md verified current vs live [onFailure + 33 events present; the new 12-per-event hook concurrency cap is NOT yet in the live docs page, so NOT invented locally]; 6 live aggregation/model/release pages; github-repos API; help-center release notes; 11 new-source fetches; 3 discovery index pages). No 404s on code.claude.com, platform.claude.com, support.claude.com, or www.anthropic.com. Zero background agents (all fetches inline by the orchestrator) → zero 600s-watchdog stalls. 0 sha256 mismatches after single-writer reconcile; 195/195 hashes verified. **No model launch** (SDK CHANGELOGs add no new model ID), so the model-launch cascade did not fire; live lineup matched local, lineup-consistency check passed. The only 404 was the known-dead agent-sdk source (above), intentionally not fetched.

### 2026-10-11 — agent-sdk-typescript-v2 (confirmed 404, ~12th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (re-verified via curl). last_fetched 2026-04-05 (~189 days stale). Emits one Layer-4 staleness warning per cycle.
- **Resolution**: NOT re-fetched (known dead). NOT auto-deleted (Phase 4e: 404 → log + user-alert; permanent deletion needs user confirmation). Local file `agent-sdk/typescript-v2-preview.md` preserved.
- **Prevention**: Remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, OR repoint to current Agent SDK docs (code.claude.com/docs/en/agent-sdk/*, live and tracked via the manual agent-sdk-readme/quickstart sources). Concrete case for optimizations item #18 (lifecycle_status).

### 2026-10-11 — no fetch failures (actively-fetched sources)

- **Note**: All actively-fetched sources succeeded (8 github-raw via curl; claude-code/hooks.md + plugins verified against live [hooks taxonomy already complete — the CHANGELOG's hook items were bug-fixes, not new events; added the one genuinely-new documented field, `onFailure`]; 6 live aggregation/release pages; github-repos API pages 1-2; 15 new-source fetches; 3 discovery index pages). No 404s on code.claude.com, platform.claude.com, support.claude.com, or www.anthropic.com (the dateless model slugs `/claude-haiku-5-5` and `/claude-sonnet-5-5` with NO `/news/` prefix resolved 200). Zero background agents used (all fetches inline by the orchestrator) → zero 600s-watchdog stalls. 0 sha256 mismatches after single-writer reconcile; 184/184 hashes verified. The only 404 was the known-dead agent-sdk source (above), intentionally not fetched. **Two model launches (Sonnet 5.5, Haiku 5.5) had stacked up because the 2026-10-04 run was skipped** — reconciled the full cascade against the live lineup and added a lineup-consistency check to validate.js (see lessons.md / meta-synthesis-log.md).

### 2026-03-22 — agent-sdk-typescript-v2-preview

- **Error**: WebFetch of `https://github.com/anthropics/agent-sdk` returned 404. The repository may have been renamed, made private, or reorganized.
- **Resolution**: Skipped update for this source. Existing local content preserved unchanged; only `fetched_at` timestamp updated.
- **Prevention**: Check repository status before future update runs. If 404 persists across multiple cycles, consider removing from manifest or updating the source_url.

### 2026-04-05 — agent-sdk-typescript-v2-preview

- **Error**: WebFetch of `https://github.com/anthropics/agent-sdk` returned 404 again (second consecutive cycle).
- **Resolution**: Skipped update. Existing local content preserved; only `fetched_at` timestamp updated.
- **Prevention**: Repository has been 404 for 2 consecutive cycles. Consider removing from manifest or marking as archived. May have been consolidated into the main anthropic-sdk repos.

### 2026-04-05 — skills-building-skills-guide (PDF)

- **Error**: `curl -sL` of `https://resources.anthropic.com/hubfs/Building-effective-agents-using-skills-for-Claude.pdf` returned 404 HTML page (102 bytes). PDF no longer hosted at this URL.
- **Resolution**: Skipped update. Existing local content preserved; only `fetched_at` timestamp updated.
- **Prevention**: Check if PDF moved to a new URL on resources.anthropic.com. The HubSpot CDN may have reorganized.

### 2026-04-05 — how-anthropic-teams-use-claude-code (PDF)

- **Error**: `curl -sL` of `https://resources.anthropic.com/hubfs/anthropic-how-teams-use-claude-code.pdf` returned 404 HTML page (102 bytes). PDF no longer hosted at this URL.
- **Resolution**: Skipped update. Existing local content preserved; only `fetched_at` timestamp updated.
- **Prevention**: Check if PDF moved to a new URL on resources.anthropic.com. The HubSpot CDN may have reorganized.

### 2026-04-05 — skills-catalog (GitHub)

- **Error**: WebFetch of `https://github.com/anthropics/anthropic-cookbook/tree/main/misc/prompt_caching/skills` returned 404. Path may have been removed or reorganized.
- **Resolution**: Updated skills/catalog.md from `https://github.com/anthropics/skills` instead (the correct current source). Star count updated from 70.5k to 111k.
- **Prevention**: The source_url in manifest may be stale — the skills repo moved to `github.com/anthropics/skills`. Update manifest source_url if recurring.

### 2026-04-05 — research index pages (interpretability, alignment, societal-impacts, policy)

- **Error**: Multiple research URLs returned 404 without `www.` prefix. E.g., `anthropic.com/research/mapping-the-mind-of-a-large-language-model` 404'd but `www.anthropic.com/research/team/interpretability` worked.
- **Resolution**: Fetched team-level pages successfully. Existing research category files already have richer content than the team overview pages, so no content updates needed.
- **Prevention**: Always use `www.anthropic.com` prefix for Anthropic website URLs. Some paths require it.

### 2026-04-05 — where-stand-department-war

- **Error**: URL without `www.` prefix returned 404. `www.anthropic.com/news/where-stand-department-war` succeeded.
- **Resolution**: Fetched successfully with `www.` prefix. Existing content matches fetched content; no update needed.
- **Prevention**: Ensure all `anthropic.com` URLs use `www.` prefix.

### 2026-08-02 — agent-sdk-typescript-v2-preview (6th consecutive)

- **Error**: `github.com/anthropics/agent-sdk` remains 404 — now 6 consecutive full-update cycles (03-22, 04-05, 07-12, 08-02 confirmed; flagged every cycle). Also produces a recurring Layer-3 validation warning (frontmatter=2026-04-05 vs manifest last_fetched=2026-07-12).
- **Resolution**: Existing local content preserved; timestamps left untouched (source not re-fetchable). NOT deleted during this unattended run.
- **Prevention**: Removal is overdue — flagged as a background task chip for the user to remove the manifest entry (`agent-sdk-typescript-v2-preview`) AND the local file `agent-sdk/typescript-v2-preview.md` in one action. Once removed, the recurring warning disappears. Do not keep re-flagging beyond this — escalate to removal.

### 2026-08-16 — agent-sdk-typescript-v2 (confirmed 404, removal escalated)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (re-verified this cycle via curl). Source now 133 days stale. Manifest id is `agent-sdk-typescript-v2` (the earlier failures log referenced it as `...-v2-preview`; a separate `-preview` id was already removed). Local file `agent-sdk/typescript-v2-preview.md` is still validly tracked by the `agent-sdk-typescript-v2` entry (not an orphan).
- **Resolution**: NOT re-fetched (known dead, correctly excluded from fetch agents). NOT auto-deleted in this unattended run — the update skill's Phase 4e protocol says a 404 gets logged + user-alerted, not auto-removed, and permanent deletion needs user confirmation. Re-surfaced as a one-click removal task chip for the user.
- **Prevention**: This is the concrete case motivating optimizations plan item #18 (`lifecycle_status`). Until #18 lands, a confirmed-404 source will keep emitting one staleness warning per cycle. User action: remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, OR repoint to the current Agent SDK docs (code.claude.com/docs/en/agent-sdk/*).

### 2026-08-16 — no fetch failures (actively-fetched sources)

- **Note**: All actively-fetched sources succeeded (8 github-raw, 9 manual, 14 volatile web-extracted, github-repos API, arXiv search, 7 new-source fetches). No 404s on code.claude.com, platform.claude.com, or the 7 new anthropic.com posts. The only 404 was the already-known dead `agent-sdk-typescript-v2` (above), which is intentionally not fetched. 0 sha256 mismatches after single-writer reconcile.

### 2026-08-02 — no fetch failures

- **Note**: All actively-fetched sources (github-raw, github-api, manual, arxiv, volatile web-extracted) succeeded this cycle. No 404s on code.claude.com or platform.claude.com. Dual model launch (Opus 5 / Sonnet 5) made this an unusually high-signal week (26 content-changed files, 0 timestamp-only).

### 2026-09-06 — three background agents stalled (600s watchdog)

- **Error**: 3 of 6 background `general-purpose` fetch agents failed with "Agent stalled: no progress for 600s (stream watchdog did not recover)": (1) volatile web-extracted+arxiv (1st attempt), (2) manual docs, (3) volatile web-extracted (replacement). Each stalled on the final/near-final source of its serial batch; the report was lost but written files persisted.
- **Resolution**: Recovered by `git status` on each agent's target paths, verifying what landed, then finishing the remainder inline via the orchestrator's own WebFetch (not subject to the background watchdog): confirmed `api/models-overview.md` body was complete and bumped its stale `fetched_at`; confirmed `api/migration-guide.md` already carried Opus 5 content (no change needed); added the 6 genuinely-new post rows to `research/index.md`. `claude-code/hooks.md` (the one manual change) landed fine. Net: no content lost.
- **Prevention**: See new lessons.md entries — cap background-agent batch sizes and/or fetch volatile sets inline. (Observed 2026-09-06.)

### 2026-09-06 — agent-sdk-typescript-v2 (confirmed 404, ~8th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (re-verified this cycle via curl). Source last_fetched 2026-04-05 (~154 days stale). Emits one Layer-4 staleness warning per cycle.
- **Resolution**: NOT re-fetched (known dead, excluded from fetch agents). NOT auto-deleted (Phase 4e: 404 → log + user-alert; permanent deletion needs user confirmation). Re-surfaced as a one-click removal task chip.
- **Prevention**: Overdue for removal — remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, OR repoint to current Agent SDK docs (code.claude.com/docs/en/agent-sdk/*). This is the concrete case for optimizations item #18 (lifecycle_status).

### 2026-09-13 — one background agent stalled (600s watchdog), recovered from disk

- **Error**: Agent A ("Fetch volatile aggregation pages", 6-source batch) failed with "Agent stalled: no progress for 600s (stream watchdog did not recover)". Its final message was a truncated fragment ("Now the authentication headers table and the surrounding text:"). The other two agents (manual docs; discovery) completed normally.
- **Resolution**: Did NOT resume. `git status` on the agent's 6 target paths showed 4 files written with bumped `fetched_at` (release-notes/{platform,api,help-center}.md, api/overview.md) — verified intact (frontmatter closes at line 7, last lines complete, sensible diffs). The 2 un-written files (models/overview.md, api/models-overview.md) were independently re-fetched inline by the orchestrator and confirmed materially unchanged (current lineup already present), so correctly left untouched. No content lost.
- **Prevention**: Existing mitigation held — batches were capped at ≤6 slow fetches, and orchestrator inline WebFetch (not subject to the background watchdog) finished the remainder. Reinforces the lessons.md rule: verify a stalled agent from disk, never from its last message.

### 2026-09-13 — WebFetch truncated the September threat-intelligence report

- **Error**: WebFetch of `https://www.anthropic.com/threat-intelligence-report-september-2026` returned a partial extraction — Surveillance Operations and later harm-category sections were cut off ("[Content continues but was truncated in source material]"). The report is very long (7 harm categories).
- **Resolution**: Stored the substantial extracted content (full cyber + influence operations sections) with an explicit truncation note in the body. Added a validate.js Layer-4 check that flags web-extracted files containing truncation markers, so this file is now tracked for re-fetch.
- **Prevention**: For known-long reports, prefer targeted multi-fetch of individual sections over a single WebFetch. The new truncation-marker validation will surface any future partial extraction.

### 2026-09-13 — agent-sdk-typescript-v2 (confirmed 404, ~9th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (re-verified via curl). last_fetched 2026-04-05 (161 days stale). Emits one Layer-4 staleness warning per cycle.
- **Resolution**: NOT re-fetched (known dead). NOT auto-deleted (Phase 4e: 404 → log + user-alert; permanent deletion needs user confirmation). Re-surfaced as a one-click removal task chip.
- **Prevention**: Remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, OR repoint to current Agent SDK docs (code.claude.com/docs/en/agent-sdk/*). Concrete case for optimizations item #18 (lifecycle_status).

### 2026-09-20 — agent-sdk-typescript-v2 (confirmed 404, ~10th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (re-verified via curl). last_fetched 2026-04-05 (168 days stale). Emits one Layer-4 staleness warning per cycle.
- **Resolution**: NOT re-fetched (known dead). NOT auto-deleted (Phase 4e: 404 → log + user-alert; permanent deletion needs user confirmation). Local file `agent-sdk/typescript-v2-preview.md` preserved.
- **Prevention**: Remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, OR repoint to current Agent SDK docs (code.claude.com/docs/en/agent-sdk/*, which are live and tracked via the manual agent-sdk-readme/quickstart sources). Concrete case for optimizations item #18 (lifecycle_status).

### 2026-09-27 — agent-sdk-typescript-v2 (confirmed 404, ~11th cycle)

- **Error**: `https://github.com/anthropics/agent-sdk` returns HTTP 404 (re-verified via curl). last_fetched 2026-04-05 (175 days stale). Emits one Layer-4 staleness warning per cycle.
- **Resolution**: NOT re-fetched (known dead). NOT auto-deleted (Phase 4e: 404 → log + user-alert; permanent deletion needs user confirmation). Local file `agent-sdk/typescript-v2-preview.md` preserved.
- **Prevention**: Remove the `agent-sdk-typescript-v2` manifest entry + `agent-sdk/typescript-v2-preview.md`, OR repoint to current Agent SDK docs (code.claude.com/docs/en/agent-sdk/*, live and tracked via the manual agent-sdk-readme/quickstart sources). Concrete case for optimizations item #18 (lifecycle_status).

### 2026-09-27 — no fetch failures (actively-fetched sources)

- **Note**: All actively-fetched sources succeeded (8 github-raw via curl, 2 claude-code manual docs verified against live [hooks changed, features unchanged], 6 live aggregation/model/release pages, github-repos API, arXiv search, 4 new-source fetches, 2 discovery index pages). No 404s on code.claude.com, platform.claude.com, or www.anthropic.com (the Opus 5.5 slug `/claude-opus-5-5` with NO `/news/` prefix resolved 200). Zero background agents used (all fetches inline by the orchestrator) → zero 600s-watchdog stalls. 0 sha256 mismatches after single-writer reconcile; 169/169 hashes verified. Only 404 was the known-dead agent-sdk source (above), intentionally not fetched.

### 2026-09-20 — no fetch failures (actively-fetched sources)

- **Note**: All actively-fetched sources succeeded (8 github-raw via curl, 9 manual docs verified against live, github-repos API pages 1-2, 6 volatile aggregation/release-notes pages, 4 new-source fetches, 3 discovery index pages). No 404s on code.claude.com, platform.claude.com, support.claude.com, or www.anthropic.com. Zero background agents used (all fetches inline by the orchestrator), so zero 600s-watchdog stalls. 0 sha256 mismatches after single-writer reconcile; 165/165 hashes verified.

### 2026-12-08 — agent-sdk-typescript-v2 removed (owner-confirmed)

- **Error**: `https://github.com/anthropics/agent-sdk` returned HTTP 404 again (re-verified via curl, 2026-12-08); dead since 2026-03-22.
- **Resolution**: Owner confirmed removal. Deleted the manifest entry and `agent-sdk/typescript-v2-preview.md`. Current Agent SDK docs remain tracked via the manual `agent-sdk` sources.
- **Prevention**: Closed. A confirmed-404 source should be put to the owner as one yes/no question, not re-logged each cycle.

### 2026-12-08 — threat-intelligence-report-september-2026 truncation resolved

- **Error**: Partial WebFetch extraction from 2026-09-13 (Surveillance Operations onward missing); flagged by the validator every cycle since.
- **Resolution**: `curl -sL` the page HTML (1.3 MB, all seven harm areas are in the static HTML behind tabs), converted with `pandoc -f html -t gfm-raw_html --wrap=none`, stripped decorative data-URI icons and nav links. File went from 204 to 3,094 lines; sha256 recomputed from disk.
- **Prevention**: For a long anthropic.com report, curl + pandoc gives the full text; WebFetch summarises and cuts off. See lessons.md.

### 2026-12-08 - github-repos-index not refreshed (scoped session)

- **Error**: `api.github.com/orgs/anthropics/repos` returned 403 (cloud session scoped to this repository).
- **Resolution**: Index left at its 2026-12-07 contents and timestamp; not bumped.
- **Prevention**: Known limit (see lessons.md, 2026-11-16). Refresh the index from a local or unscoped session.

### 2026-12-22 - github-repos-index not refreshed (scoped session)

- **source_id**: github-repos-index
- **error**: `api.github.com/orgs/anthropics/repos` returns 403 (session scoped to this repository)
- **resolution**: skipped honestly; `fetched_at` left at 2026-12-07. Same as previous runs.

### 2026-12-22 - arXiv API rate-limited

- **source_id**: research-papers-index
- **error**: export.arxiv.org API returned 429
- **resolution**: used the arxiv.org HTML search listing instead; no Anthropic-authored papers found, index left at its real date.

### 2026-12-29 - github-repos-index not refreshed (scoped session)

- **source_id**: github-repos-index
- **error**: `api.github.com/orgs/anthropics/repos` returns 403 (session scoped to this repository)
- **resolution**: skipped; `fetched_at` left at 2026-12-07.

### 2026-12-29 - arXiv API rate-limited

- **source_id**: research-papers-index
- **error**: export.arxiv.org API returned 429
- **resolution**: used the arxiv.org HTML search listing (50 newest); no Anthropic-authored papers, index left at its real date.

### 2026-12-29 - Release notes: whole-page replace would have rewritten condensed history

- **source_id**: release-notes-platform, release-notes-api
- **error**: converting the full live page produced a ~700-line diff, because entries before November 20, 2026 are condensed locally.
- **resolution**: reverted; spliced only the live section from the newest date down to November 20, 2026 (bullets `*` -> `-`), which gave a 27-line diff.
