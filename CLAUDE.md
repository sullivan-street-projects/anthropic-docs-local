# Anthropic Docs Local

A comprehensive local repository of Anthropic documentation, research, and resources.

## Purpose

This repository aggregates scattered Anthropic documentation into a single source of truth for:
- Informing AI agent development with current best practices
- Providing offline access to critical documentation
- Maintaining version-controlled history of documentation changes
- Enabling consistent reference across projects

## Architecture

```
anthropic-docs-local/
├── manifest.json          # Central registry of all sources (the "constitution")
├── CLAUDE.md              # This file - project guidelines
├── schemas/               # JSON schemas for validation
├── scripts/               # Automation scripts
├── docs/                  # Generated documentation
└── [category]/            # Content organized by category
    └── *.md               # Markdown files with YAML frontmatter
```

## Categories

| Category | Description | Source Types |
|----------|-------------|--------------|
| api | API documentation | web-extracted |
| models | Model specifications | web-extracted |
| sdks | Python/TypeScript SDK docs | github-raw |
| claude-code | Claude Code documentation | github-raw, manual |
| agent-sdk | Agent SDK documentation | manual |
| skills | Agent Skills | github-raw |
| cookbooks | Tutorials and examples | github-raw |
| release-notes | Release notes | web-extracted |
| github-repos | Repository index | github-api |
| research | Research papers and summaries | web-extracted, arxiv-pdfs |
| news | Anthropic news and announcements | web-extracted |
| engineering | Engineering blog posts | web-extracted |

## Update Procedures

### Running Updates

```bash
# Update all sources
/update-anthropic-docs

# Update specific category
/update-anthropic-docs claude-code

# Check for changes without updating
/update-anthropic-docs --check

# Discover new sources
/update-anthropic-docs --discover
```

### Unattended Weekly Refresh

The refresh runs without the owner. Do not push to `master` (the git guard refuses it) and do not wait for a merge.

1. A cloud scheduled task, `anthropic-docs-weekly-update`, runs Tuesdays 9:00 AM America/New_York, the morning after the weekly usage limit resets (Mondays 22:00 UTC).
2. It starts from the latest `origin/master`, commits with the exact subject `Update: all - Weekly refresh (YYYY-MM-DD)`, and pushes to its own `claude/*` branch.
3. `.github/workflows/weekly-refresh.yml` sees that subject on a `claude/**` branch, merges the branch with `master`, runs `node scripts/validate.js` on the result, and pushes the merge to `master`. It then deletes older `claude/*` branches that are fully merged.
4. If the merge conflicts or the validator errors, `master` is untouched and an issue labelled `weekly-refresh-failed` is filed.
5. A second cloud task, `anthropic-docs-weekly-review`, runs Wednesdays 9:00 AM America/New_York. It is read-only: it checks that the refresh landed, spot-checks changed files against their live sources, and files an issue labelled `weekly-review` only when it finds a problem.

Only a `claude/**` branch that itself carries a commit with that exact subject from the last 3 days is merged automatically; later pushes to the same branch (meta-synthesis, summary) merge the same way. The merged result must pass both its own validator and master's copy. Any other change still goes through a pull request that the owner merges.

### Staff Interviews and Threads

The weekly refresh also looks for practices shared by Anthropic staff in podcasts, newsletters, videos and X threads (Phase 2.6 of `/update-anthropic-docs`).

- `staff-watchlist.json`: the people and feeds to check, and the spending cap. Only the owner changes it.
- `scripts/staff-check.js`: finds new items and fetches their text into `.staff-cache/` (never committed). It contacts the feeds in the watchlist, `api.fxtwitter.com`, and `api.apify.com` for YouTube captions (paid, uses `APIFY_TOKEN`).
- `tasks/staff-queue.json`: items waiting for a note, and items dismissed.
- `claude-code/staff/`: one summary per interview or thread. Never full transcripts.
- `docs/best-practices-from-staff.md`: the practices by topic, each checked against the official docs.

### Source Types

| Type | Method | Confidence |
|------|--------|------------|
| `github-raw` | Direct fetch from GitHub raw URLs | High |
| `github-api` | GitHub API endpoint parsing | High |
| `web-extracted` | WebFetch with content extraction | Medium |
| `manual` | Agent-synthesized from internal docs | Medium |
| `arxiv-pdfs` | Downloaded PDF papers | High |

### Adding New Sources

1. Add entry to `manifest.json` with required fields:
   - `id`: Unique identifier
   - `name`: Human-readable name
   - `category`: One of the valid categories
   - `local_path`: Relative path from repo root
   - `source_url`: Original source URL
   - `source_type`: One of the valid types
   - `last_fetched`: ISO 8601 timestamp

2. Create the local file with YAML frontmatter:
   ```yaml
   ---
   title: "Document Title"
   source_url: "https://..."
   source_type: "github-raw"
   fetched_at: "2026-01-10T00:00:00Z"
   category: "category-name"
   ---
   ```

3. Run validation: `node scripts/validate.js`
4. Commit with descriptive message

## Quality Criteria

### Required for All Sources
- Valid YAML frontmatter with required fields
- Matching entry in manifest.json
- Consistent timestamps (fetched_at matches last_fetched)

### Content Standards
- Preserve original content structure where possible
- Add navigation aids (tables, lists) for long documents
- Include source attribution in frontmatter
- No manual edits to auto-fetched content (will be overwritten)

### Validation Rules
- All manifest entries must have corresponding files
- All files with frontmatter must have manifest entries
- JSON schemas must validate
- Internal links must resolve

## Commit Conventions

```
<type>: <category or "all"> - <description>

Types:
- Update: Content refresh from sources
- Add: New sources or categories
- Fix: Corrections or repairs
- Refactor: Structure changes without content changes
```

## Session Startup

At the start of every session working on this repo, read:
1. `tasks/lessons.md` — accumulated patterns and corrections
2. `tasks/update-failures.md` — source-specific failure history
3. `tasks/discovery-log.md` — what's been found and added/deferred
4. `tasks/meta-synthesis-log.md` — self-improvement history and pending items from Phase 4

## Self-Correction Protocol

After any correction from the user or any update failure:
1. Log the failure in `tasks/update-failures.md` with: source_id, error, resolution
2. If it reveals a pattern, add a rule to `tasks/lessons.md`
3. If it's a recurring issue, add a check to `scripts/validate.js`

This ensures mistakes are logged once, fixed permanently, and never repeated.

## Known Limitations

1. **Web-extracted sources** may drift from originals if page structure changes
2. **Manual sources** require agent re-synthesis to update
3. **PDF papers** are snapshots; check arXiv for updates
4. **Rate limits** may affect bulk updates; use `--check` first

## Verification

Before committing changes:
1. Run `node scripts/validate.js` — all checks must pass (4-layer validation)
2. Run `node scripts/generate-architecture.js` — keep architecture doc current
3. Spot-check changed files for obvious issues
4. Verify manifest.json is valid JSON
5. Check that frontmatter timestamps are current

## Related Files

- [manifest.json](manifest.json) - Source registry
- [tasks/lessons.md](tasks/lessons.md) - Accumulated project lessons
- [tasks/update-failures.md](tasks/update-failures.md) - Failure history with resolutions
- [tasks/discovery-log.md](tasks/discovery-log.md) - Discovery run history
- [tasks/meta-synthesis-log.md](tasks/meta-synthesis-log.md) - Self-improvement history from Phase 4
- [docs/architecture.md](docs/architecture.md) - Generated architecture overview (auto-regenerated)
- [docs/plans/meta-analysis-optimizations.md](docs/plans/meta-analysis-optimizations.md) - Optimization plan
- [RALPH-PROMPT.md](RALPH-PROMPT.md) - Iterative improvement prompt
