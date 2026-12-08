# Weekly Update Summary - 2026-12-08

One day after the 2026-12-07 catch-up, so this is a small delta. No new models, and no SDK changes.

## What Changed

**claude-code**
- `claude-code/CHANGELOG.md`: content refresh, v2.1.337 → **v2.1.339** (one new release, ~125 lines)
- `claude-code/scheduled-tasks.md`: content refresh. It is now mirrored verbatim from the page's `.md` endpoint (links restored). The wording changed, but the limits are the same.

**release-notes**
- `release-notes/platform.md`, `release-notes/api.md`: new Dec 8 entry
- `release-notes/help-center.md`: new Dec 7 entry

**research** (new content)
- `research/social-science-rct.md`: "Can coding agents accelerate social science?" (Dec 7, Anthropic Institute working paper)
- `research/new-dwarf-planet-hidden-in-public-data.md`: Claude found a dwarf planet candidate in public telescope archives (Dec 8)

**Checked, no change**: SDK CHANGELOGs and READMEs (Python, TypeScript), skills, cookbooks, the Claude Code README, the model lineup and deprecation tables (16 active IDs, same as the live pages), and the hook event list. The pages for plugin-evals, skills, what's-new and the prompt-engineering overview were also unchanged.

**Not refreshed**: `github-repos/index.md`, because this cloud session can't reach the GitHub org API (403). The arXiv index is unchanged because no new paper by Anthropic authors could be verified.

## So What - Why It Matters

- **Auto mode's built-in safety check is ending** (Claude Code 2.1.339). Sessions that connect to Anthropic directly or through a gateway now get a warning. They won't get the server-side check that replaces it. Hooks that **edit tool input** will behave differently after the switch.
- **Breaking changes for the self-hosted runner** (2.1.339):
  - `--trust-workspace false` now needs allow rules, folders, sandbox hosts and the model in the host's `settings.json` before you update.
  - Config mounted read-only from a Kubernetes ConfigMap or Secret is now read differently.
  - Wrapper scripts must pass `SESSION_INGRESS_URL`, `CLAUDE_RUNNER_API_BASE_URL` and `CLAUDE_CODE_RUNNER_FORWARDER_ORIGIN`.
- **Remote Control** now asks in the terminal before it turns on by default. `disableRemoteControl` is also read differently: to get Remote Control back where it is now off, remove `disableRemoteControl: true` from your settings.
- **Linux/macOS binaries are compiled ahead of time.** They ignore `BUN_OPTIONS` and need a stack limit of at least 540 KB. On Linux they may fail to start with `vm.overcommit_memory=2` or a low `ulimit -d`.
- **HTTP hooks behind a proxy with the Bash sandbox** now need each hook's host listed in `sandbox.network.allowedDomains`.
- **Recurring scheduled tasks** no longer skip a run after a resume or restart. This fix matters for unattended loops.
- **Platform, Dec 8**:
  - Centralized Management is out of beta. Admin API keys created at admin.claude.com work across all organizations under the parent.
  - Compliance API keys scoped to one organization can read more of the Activity Feed. Keep paging until `has_more` is false, because a page can hold fewer than `limit` items.
  - Workload authorization grants are in beta for Managed Agents. An agent can call an OAuth-protected MCP server as itself.
- **Claude Tag** (Dec 7): Team and Enterprise admins can now give it read-only GitHub access.

## Action Items

- If you run Claude Code through a **gateway or a direct API connection with auto mode**, check any hooks that rewrite tool input before the safety-check change lands.
- If you use the **self-hosted runner**, apply the three breaking config changes above *before* updating to 2.1.339.
- If any settings file has `disableRemoteControl: true`, review it, because that setting is now read differently.
- Repo process: before re-checking curated docs-site files, run the new `node scripts/upstream-check.js`. It lists only the pages that changed upstream since they were last verified. Baselines exist for 9 sources so far.
