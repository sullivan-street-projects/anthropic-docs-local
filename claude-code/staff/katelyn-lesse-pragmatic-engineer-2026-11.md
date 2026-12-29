---
title: "Katelyn Lesse on The Pragmatic Engineer: How Anthropic builds software in 2026 (Nov 25, 2026)"
source_url: "https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "claude-code"
---

# Katelyn Lesse on The Pragmatic Engineer

**Who:** Katelyn Lesse, head of platform engineering at Anthropic (her team owns the Claude API and the infrastructure behind Claude Code and Claude Desktop), interviewed by Gergely Orosz
**When and where:** November 25, 2026, [The Pragmatic Engineer podcast](https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in)
**What this is:** a summary of the free episode page, not documentation and not a transcript. The full transcript wasn't read. The practices below come from the host's 12 written takeaways, so they are his summary of what she said, and the timestamps are the episode's chapter markers, not exact moments. For how they compare with the docs, see [Best practices from Anthropic staff](../../docs/best-practices-from-staff.md). The Rust migration itself is covered in [Migrating the Claude API to Rust](../../engineering/migrating-api-to-rust.md).

## Building and verifying

- **Make the work checkable, then read less of it** (chapter at 23:40). The team rewrote the Messages API from Python to Rust in about five months without Rust experts. The new service ran alongside the old one on production traffic until the responses matched, and engineers looked closely at only about 20% of the generated code. Her point is that once something can be verified, you don't need to read every line.
- **Let Claude decide which pull requests need people** (chapters at 58:43 and 1:04:47). A Claude classifier runs on every pull request. Low-risk, mechanical changes such as an SDK version bump or a flaky-test fix can go through with another Claude as the reviewer. For the rest, it scores the risk, decides how many human reviewers are needed and routes the PR to the right team.
- **Have an agent triage pages before a human** (chapter at 1:06:41). A Claude agent shadowed the API on-call rotation for months. Once the team trusted it to tell real alerts from noise, it started sorting incoming alerts first. It doesn't handle incidents on its own yet.

## Working as a team

- **Onboard by asking Claude** (chapter at 31:11). New engineers ask Claude, which is connected to the codebase and internal systems, how things work, instead of relying on an onboarding buddy. It can also produce interactive tutorials and diagrams.
- **Build your own tools** (chapter at 1:16:25). Engineers, even on product teams, spend more time than before on tooling that speeds up their own work. One set up a Slack channel that runs a team of agents toward a single goal.
- **Planning and team size haven't changed.** Getting partner teams aligned takes about as long as before AI, and engineers spend more time coordinating than implementing. Teams stay at 5 to 8 people, which is enough to understand a system and staff on-call.

## Hiring and growth

- **Interview with agents, not by hand** (chapter at 1:24:13). Her team dropped the hand-coding interview after strong candidates kept failing it, and is trying interviews done with coding agents. Design and project deep-dive interviews stay.
- **Judge impact, not time taken** (chapter at 1:28:24). Promotions look at results such as CPU saved, latency reduced or incidents avoided, because how long a project took no longer means much.
