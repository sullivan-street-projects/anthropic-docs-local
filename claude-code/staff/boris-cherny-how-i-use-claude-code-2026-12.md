---
title: "Boris Cherny: How I use Claude Code today (Dec 23, 2026)"
source_url: "https://x.com/bcherny/status/2135821781680509089"
source_type: "web-extracted"
fetched_at: "2026-12-26T00:00:00Z"
category: "claude-code"
---

# Boris Cherny: How I use Claude Code today

**Who:** Boris Cherny (@bcherny), creator of Claude Code
**When and where:** December 23, 2026, [thread on X](https://x.com/bcherny/status/2135821781680509089) (12 numbered tips)
**What this is:** a summary of one person's habits, not official documentation. He says there is "no one size fits all approach". For how each tip compares with the docs, see [Best practices from Anthropic staff](../../docs/best-practices-from-staff.md).

He opens by saying he works differently now than he did a year ago, so where this conflicts with his [January 2026 thread](../boris-thread-jan31.md) or [February 2026 interview](boris-cherny-lennys-podcast-2026-02.md), this is the current version.

## Practices

1. **Projects for most work.** About 95% of his work is in Projects and 5% in Claude Tag in Slack. He gives a few Projects big tasks, and Claude runs subagents and comes back when it needs help. This replaced cycling through terminal tabs and checkouts. He rarely uses the CLI now, though many colleagues still prefer it.
2. **Run in the cloud.** He moved about six months earlier. It removed the need to keep a laptop open, maintain several checkouts and clean up worktrees. He keeps local sessions for local-only jobs, such as debugging wifi.
3. **Auto mode for everything.** A second Claude decides whether each tool call is allowed. When it blocks something it shouldn't, he uses `/permissions` to allow it once or always.
4. **Give Claude a way to check its work.** He calls this perhaps the one tip as relevant as a year ago. Examples are the iOS simulator in the desktop app, the Chrome extension, or a Docker container running the service. He recommends a skill named `verify` in the relevant `.claude/skills/` folder; a codebase can have several, including nested ones.
5. **Routines for maintenance.** Weekly jobs include deleting dead code, fuzzing for crashes, inlining shipped experiments, fixing flaky tests, speeding up CI, reducing bundle size and updating docs. He starts one by asking Claude or Tag.
6. **Say what you want, not how.** Prompt as you would a coworker. His good example: "fix the root causes for all our flakies. use the data from ci to find flakes. be exhaustive. do it weekly." His bad example scripts each step.
7. **Give Claude your tools.** When Claude gets something wrong, he asks what context it was missing. Every session has the MCP servers his team works with, including GitHub, Datadog, Slack, BigQuery and Google Docs.
8. **Write principles into the repo.** He is experimenting with `docs/PRODUCT.md`, `docs/DESIGN.md` and `docs/SECURITY.md`. Threat models help most, because without one Claude can be overly conservative.
9. **Automate review, stewarding and approvals.** He says Claude does most of these at Anthropic, and that quality improved. He runs reviews in CI; `/code-review medium` does it in a session. More: [Solving code review at Anthropic](https://claude.dev/blog/solving-code-review-at-anthropic/).
10. **Ask for optimization with a target.** For example, 90th percentile CI time under 5 minutes, tuned weekly. Combine it with tip 4 so Claude can measure its own work.
11. **Ask for explanatory videos and artifacts.** He uses them to understand unfamiliar code, and shares them in code reviews and design discussions.
12. **Ask for more than you think it can do.** Instead of fixing one test, have it fix all of them and keep them fixed. If it fails, try again in a month or two. He thinks this is what people get wrong most.
