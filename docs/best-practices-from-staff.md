# Best Practices from Anthropic Staff

What Anthropic staff say publicly about working with Claude, checked against the official docs. It is built from the notes in `claude-code/staff/`, and the weekly refresh updates it when a note is added.

**These are personal habits, not official guidance.** When a row says the docs differ, follow the docs unless you have a reason not to.

| Status | Meaning |
|---|---|
| Confirmed | The official docs recommend or describe the same thing |
| Not in docs | No matching guidance in the docs pages checked |
| Docs differ | The docs advise something else |
| Outdated | The same person, or the product, has since moved on |
| Not checked | Not yet compared with the docs |

Last checked against the docs: 2026-12-26.

## Planning and prompting

| Practice | Who | Status | Docs |
|---|---|---|---|
| Describe the outcome, not each step | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) and [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Docs differ, partly | [Best practices](https://code.claude.com/docs/en/best-practices) asks for specifics Claude can't know: the file, the symptom and what "fixed" looks like. Both are against scripting how Claude thinks |
| Ask for a bigger version of the task | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices) says adding "be ambitious" still helps, because Claude tends to read requests conservatively |
| Start most tasks in plan mode | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Outdated | [Plan mode](https://code.claude.com/docs/en/permission-modes) still exists, but his December thread doesn't mention it and says he uses auto mode for everything |

## Models and effort

| Practice | Who | Status | Docs |
|---|---|---|---|
| Use the most capable model, because it can cost less overall | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Docs differ, partly | [Costs](https://code.claude.com/docs/en/costs) says to start with Opus for most coding, and switch to Sonnet for lighter, well-scoped work |
| Keep maximum effort on all the time | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Docs differ | [Best practices](https://code.claude.com/docs/en/best-practices) says `medium` is plenty for everyday work, and `max` tends to overthink ordinary tasks |

## Checking the work

| Practice | Who | Status | Docs |
|---|---|---|---|
| Give Claude a way to test its work end to end | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices): give it a check that passes or fails |
| Create a skill named `verify` | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Docs differ, partly | `/verify` is now built in. [Skills](https://code.claude.com/docs/en/skills) recommends `/run-skill-generator` to teach it your project |
| Automate code review | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Code Review](https://code.claude.com/docs/en/code-review) for pull requests (Team and Enterprise), or [`/code-review`](https://code.claude.com/docs/en/code-review-local) in a session |

## Running more work at once

| Practice | Who | Status | Docs |
|---|---|---|---|
| Use Projects instead of many terminal tabs | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Projects](https://code.claude.com/docs/en/claude-projects) is in public beta, and uses your plan faster than a single session |
| Run sessions in the cloud | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web) keep running after you close your laptop |
| Use auto mode | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Permission modes](https://code.claude.com/docs/en/permission-modes): the built-in default for interactive terminal and VS Code sessions since v2.1.283 |
| Schedule recurring maintenance | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Scheduled tasks](https://code.claude.com/docs/en/routines) (formerly routines) lists backlog maintenance and docs drift as examples |

## Context

| Practice | Who | Status | Docs |
|---|---|---|---|
| Connect the tools your team works in | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Docs differ, partly | [Best practices](https://code.claude.com/docs/en/best-practices) suggests a CLI first where one exists, and turning off MCP servers you don't need, since each adds to the context |
| Keep product, design and security principles in the repo | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Not in docs | He calls it an experiment |
| Ask for videos and artifacts that explain code | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed for artifacts | [Artifacts](https://code.claude.com/docs/en/artifacts) suggests them for walking a reviewer through a pull request. Video isn't in the pages checked |

## Building products on Claude

| Practice | Who | Status | Docs |
|---|---|---|---|
| Give the model tools and a goal, not a fixed workflow | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Not checked | Covered by the API and engineering posts, not yet compared |
| Build for the model six months out | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Not in docs | Product strategy, not usage guidance |
| Be generous with tokens until an idea works | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Not in docs | Team policy, not usage guidance |
