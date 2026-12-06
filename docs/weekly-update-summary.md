# Weekly Update Summary — 2026-12-06

> **Catch-up run after a 6-week scheduler gap.** The last full update reached `master` on 2026-10-25; the 11-01 through 11-29 runs did not. Five weekly runs' work was stranded on unmerged `claude/*` branches. This run adopted the newest stranded branch (2026-11-16) as its base to preserve that work, then brought every volatile source live to today and reconciled the model lineup against the live pages.

## What Changed

### Models (`models/`, `api/`)
- **Lifecycle transitions reconciled against live** (these happened *during* the gap and no new-model edit would have surfaced them):
  - `claude-sonnet-4-5-20250929`: **Deprecated → Retired** (Nov 30, 2026).
  - `claude-opus-4-5-20251101`: **Active → Deprecated** (announced Nov 23, 2026; retires Jan 22, 2027) — new deprecation-history section added.
  - Updated the legacy-section prose in `models/overview.md` and `api/models-overview.md` accordingly.
- **Claude Fable 5.2 / Mythos 5.2** (`claude-fable-5-2`, `claude-mythos-5-2`, launched Nov 9) were already captured in the 11-16 base; verified against the live lineup.

### Release notes (`release-notes/platform.md`, `api.md`, `help-center.md`)
- Added every entry from **Nov 13 → Dec 4**: IPO priced/closed, Anthropic Terraform provider (beta), Claude Managed Agents on Amazon Bedrock (beta), Enterprise Frontier Safeguards (ZDR) beta, linked billing (beta), text-watermark expansion, **Sonnet 4.5 retirement**, **Opus 4.8 fast-mode removal**, new Projects beta, Claude on Apple Watch, auto-connect GA, MCP skills/background-tasks/elicitation, and more.

### SDKs & Claude Code (`sdks/`, `claude-code/CHANGELOG.md`)
- Refreshed verbatim: Python SDK **2.17.0**, TypeScript SDK **1.17.0** (both 2026-12-03), Claude Code **2.1.337**. READMEs unchanged.

### GitHub repos (`github-repos/index.md`)
- Regenerated: **116 → 120 repos**, fresh star counts (skills now 204,989). New: `terraform-provider-anthropic`, `FlashProve`, `art-paper-data`.

### New sources (15 added)
- **12 discovered** (first-party, auto-added): IPO priced / IPO close / GSA partnership / 2 cryptography joint statements (news); black-hole physics / capability pacing / CVD timelines / wellbeing / working-with-AI / 2026 midterms (research); Messages-API-to-Rust (engineering).
- **3 harvested** from the stranded Nov branches: confidential-inference-trusted-VMs, vault particles, Project EVE.

### Manual sources (`claude-code/`)
- Verified the 4 Claude Code manual docs (`hooks.md`, `features.md`, `mcp-servers.md`, `plugins.md`) against the live `.md` doc endpoints. Hook-event taxonomy is identical (15 events); the newest CHANGELOG items (`built_in` on MCP hook input, Enterprise Admin Console managed hooks, skill `background` frontmatter) are **not yet in the live docs**, so correctly not added locally. Timestamps bumped to reflect verification. The `agent-sdk/*` and `docs/best-practices-*` manual docs were not re-verified this run.

### Infrastructure (`scripts/validate.js`)
- New **model-lifecycle retirement-date staleness check**: warns when a deprecations row's concrete retirement date has passed but its state is not Retired. Closes the gap that let the two transitions above slip past the existing lineup check.
- Harvested a **`local_path` path-containment guard** (errors when a manifest `local_path` is absolute or escapes the repo root) from the stranded 11-08 branch — a security check g5tvs2's lineage never had.
- Also adopted the `.md`-endpoint doc-fetch technique (append `.md` to any `code.claude.com`/`platform.claude.com` docs URL for verbatim, untruncated Markdown) into `lessons.md`.

## So What — Why It Matters

- **Anthropic went public.** IPO priced Nov 18 at **$83/share** (Nasdaq: **ANT**), closed Nov 20 — ~$93.5B IPO plus a ~$26.0B Class N private placement to seven chip/cloud partners (~$119.5B total). Material context for anyone tracking Anthropic's standing.
- **Two models changed status.** Apps still calling **Claude Sonnet 4.5** on the Claude API now get errors (retired Nov 30) — migrate to Sonnet 5.5. **Opus 4.5** is deprecated (retires Jan 22, 2027). **Claude Sonnet 4.6** leaves the consumer model selector **Dec 8**.
- **Opus 4.8 fast mode is gone.** `claude-opus-4-8` with `speed: "fast"` now errors; the model itself stays. Keep fast mode by moving to Opus 5.5.
- **Cryptography disclosure (Dec 5).** Anthropic and OpenAI say they separately found weaknesses in some internet cryptography while testing unreleased models; NIST PQC standards are unaffected; both are accelerating their own migration to H1 2027.
- **SDKs:** Python 2.17.0 / TS 1.17.0 add error-code exception classes, message threads, and Managed Agents on Bedrock, among others. No new model ID beyond Fable/Mythos 5.2.

## Action Items

1. **The scheduler is the real problem — and there appear to be TWO scheduled tasks.** No run updated `master` between 2026-10-25 and today (a 6-week silent gap), yet runs kept firing. The unmerged branches split by timezone: `zealous-heisenberg-*` commit at UTC (`+0000`) and go back to **July** without ever merging (a **cloud routine**), while `funny-swanson`/`busy-taussig` commit at `-0500` (a **local run**) and merged fine through 10-25, then stopped in November. **Please check for two overlapping scheduled tasks** — likely one cloud routine whose fast-forward-to-master step has silently failed for months, and the local one that stopped merging in November. This is the top item; without a fix it recurs.
2. **This run could NOT merge to `master`.** A `git-guard` hook refuses direct pushes to `master`, so this run opened **PR #8** instead of fast-forwarding. **PR #8 needs merging by a human (or auto-merge).** This is the same wall the November runs hit: PRs **#6** (11-08) and **#7** (11-15) are still open and unmerged. PR #8 supersedes both (it incorporates their unique work), so **#6 and #7 can be closed as superseded** once #8 merges. The branch `claude/sharp-austin-243006` is kept (it is the PR source) — not deleted.
3. **Stranded branches to review (not blanket-delete).** This run harvested the unique work worth keeping — `busy-taussig` (11-08)'s `local_path` containment check and `funny-swanson` (11-15)'s `.md`-endpoint lesson. The older `zealous-heisenberg-*` cloud branches (UTC, unmerged since July) may still carry distinct meta-synthesis commits **not** reviewed line-by-line; review before deleting.
4. **If any of your apps call Claude Sonnet 4.5 on the API**, they are now erroring — migrate to Sonnet 5.5.
5. **`agent-sdk-typescript-v2`** has been a dead source for ~15 cycles. Recommend removing the manifest entry + `agent-sdk/typescript-v2-preview.md`, or repointing to code.claude.com/docs/en/agent-sdk/*.
