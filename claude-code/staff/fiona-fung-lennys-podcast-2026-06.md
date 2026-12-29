---
title: "Fiona Fung on Lenny's Podcast: What happens after coding is solved? (Jun 21, 2026)"
source_url: "https://www.lennysnewsletter.com/p/building-the-most-ai-pilled-engineering"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "claude-code"
---

# Fiona Fung on Lenny's Podcast

**Who:** Fiona Fung, manager of the Claude Code and Cowork teams, interviewed by Lenny Rachitsky
**When and where:** June 21, 2026, [Lenny's Podcast](https://www.lennysnewsletter.com/p/building-the-most-ai-pilled-engineering)
**What this is:** a summary of the practices in the interview, not documentation and not a transcript. Timestamps come from the podcast's automatic transcript. For how each practice compares with the docs, see [Best practices from Anthropic staff](../../docs/best-practices-from-staff.md).

## Using Claude Code

- **One cloud session that sees everything** (10:14). She keeps a remote Claude Code session with all the team's repos, its Slack channels and its metrics. Each month she shares her screen with each report and they ask it what shipped, how it did and what broke (10:30). She also asks it to find themes across incidents to decide where to invest in quality (11:52).
- **A morning routine instead of a morning ritual** (13:06). She used to read the feedback channels with her coffee. Now a routine reads them overnight, summarizes the themes and starts agents on small polish fixes, so she wakes up to pull requests to review (36:54).
- **Put "what good looks like" in the repo** (15:20). Claude reviews well against a written framework, so check specs into the repo and keep them current with the code. Her team added a content design skill so code review checks copy against it (15:25).
- **Test first, now that it's cheap** (16:24). Her first Claude Code fix used test-driven development: she asked Claude to write a test, confirm it fails, then fix the code.
- **Claude as onboarding buddy** (54:29). She learned the codebase by asking Claude, and asked it for a manual test plan before shipping (54:42).
- **Retry what failed on an older model** (1:17:44). Something Claude couldn't automate before may work with the next model.
- **Book time to catch up on agent work** (1:12:12). More background agents mean more context switching, so she now blocks focus time to review what she kicked off. She says this isn't solved.

## Quality and measurement

- **Measure outcomes, not activity** (41:29). Lines of code and token counts measure motion, not progress. She suggests a listening tour of senior engineers alongside the dashboards (42:04).
- **Sort problems into "bad" and "sad"** (45:30). Bad is an unrecoverable error, such as a CLI crash that loses work. Sad is a recoverable pain point, such as flicker. Each team defines both for its own area and tracks them.

## Running the team

- **Pair up so the work isn't lonely** (0:41 and 56:44). Working mostly with agents got lonely, so the team started pair-programming lunches. Everyone uses Claude Code differently, and watching each other is how they learn.
- **New managers start as engineers** (49:48). Managers join as individual contributors first to learn the code and product, and keep shipping part time.
- **Still understand the layer below you** (56:15). Even if Claude writes the code, engineers should take time to understand the architecture and their dependencies.
- **High agency, high accountability** (39:03).
- **Plan just in time** (1:24:37). A six-month roadmap went stale within three months, so the team now plans a month at a time in a short spreadsheet and checks it weekly. They also give explicit permission to kill processes that no longer serve them (1:23:15).
