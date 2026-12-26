---
title: "Boris Cherny on Lenny's Podcast: What happens after coding is solved (Feb 19, 2026)"
source_url: "https://www.lennysnewsletter.com/p/head-of-claude-code-what-happens"
source_type: "web-extracted"
fetched_at: "2026-12-26T00:00:00Z"
category: "claude-code"
---

# Boris Cherny on Lenny's Podcast

**Who:** Boris Cherny, creator and head of Claude Code, interviewed by Lenny Rachitsky
**When and where:** February 19, 2026, [Lenny's Podcast](https://www.lennysnewsletter.com/p/head-of-claude-code-what-happens)
**What this is:** a summary of the practices in the interview, not official documentation and not a transcript. Timestamps come from the podcast's automatic transcript. The advice dates from Opus 4.6, and some has since changed: see [his December 2026 thread](boris-cherny-how-i-use-claude-code-2026-12.md) and [Best practices from Anthropic staff](../../docs/best-practices-from-staff.md).

## Using Claude Code

- **Use the most capable model** (1:09:18). At the time that was Opus 4.6, with maximum effort always on. His reasoning is that a cheaper model often needs more tokens and correction for the same task, so it may not cost less.
- **Start in plan mode** (1:09:51). He started about 80% of tasks there, then auto-accepted edits once the plan looked good (1:10:32).
- **Try different interfaces** (from 1:10:32). The same agent runs in the terminal, desktop app, web, mobile and Slack. His own code was split roughly in thirds between terminal, desktop and iOS.
- **Run several sessions at once** (47:00), which the team calls "multi-Clauding".
- **Hand over the whole problem** (22:57). While he debugged a memory leak by hand, a newer teammate asked Claude to find it, and Claude opened a fix first. His lesson is to keep updating your idea of what the model can do.
- **Keep a human checkpoint** (17:02). Claude wrote all his code and reviewed every pull request at Anthropic, but people still reviewed after it, except for pure prototypes.

## Building on the model

- **Don't box the model in** (1:03:44). Give it tools and a goal rather than a strict step-by-step workflow, and let it fetch context instead of loading it up front (1:04:29).
- **Bet on the more general model** (1:05:11). Scaffolding might add 10-20%, but the next model often wipes that out (1:05:37).
- **Build for the model six months out** (from 1:05:50), and accept a weaker product fit until it arrives.
- **Look for latent demand** (50:58). Notice what users, and now the model itself, are already trying to do, and make that easier.

## Running a team

- **Underfund projects slightly** (24:25), so people automate with Claude.
- **Be generous with tokens early** (26:11). Optimize cost only once an idea works and scales (27:33).

## Getting started with Cowork

- Start by having it use a tool, such as tidying your desktop or summarizing email (1:22:17). Then connect more tools (1:22:29), and run several tasks in parallel (1:22:56).
