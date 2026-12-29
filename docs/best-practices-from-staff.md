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
| Ask for a proposal or outline first, then decide what to keep | [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices) suggests having Claude interview you and write a spec before building |
| Form your own view before asking Claude, then have it push back | [Dianne Penn, Jul 2026](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md) | Not in docs | |
| Write a failing test first, then the fix | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices) uses this as its example of a specific prompt |
| Start most tasks in plan mode | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Outdated | [Plan mode](https://code.claude.com/docs/en/permission-modes) still exists, but his December thread doesn't mention it and says he uses auto mode for everything |

## Models and effort

| Practice | Who | Status | Docs |
|---|---|---|---|
| Use the most capable model, because it can cost less overall | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Docs differ, partly | [Costs](https://code.claude.com/docs/en/costs) says to start with Opus for most coding, and switch to Sonnet for lighter, well-scoped work |
| Keep maximum effort on all the time | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Docs differ | [Best practices](https://code.claude.com/docs/en/best-practices) says `medium` is plenty for everyday work, and `max` tends to overthink ordinary tasks |

## Checking the work

| Practice | Who | Status | Docs |
|---|---|---|---|
| Give Claude a way to test its work end to end | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md); [Katelyn Lesse, Nov 2026](../claude-code/staff/katelyn-lesse-pragmatic-engineer-2026-11.md) (comparing a rewrite against the old service on live traffic) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices): give it a check that passes or fails |
| Keep specs and "what good looks like" in the repo, and review against them | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices) ("Review against your spec"). [Code Review](https://code.claude.com/docs/en/code-review) follows `REVIEW.md` and `CLAUDE.md` in the repo |
| Create a skill named `verify` | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Docs differ, partly | `/verify` is now built in. [Skills](https://code.claude.com/docs/en/skills) recommends `/run-skill-generator` to teach it your project |
| Automate code review | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Code Review](https://code.claude.com/docs/en/code-review) for pull requests (Team and Enterprise), or [`/code-review`](https://code.claude.com/docs/en/code-review-local) in a session |
| Let Claude decide which pull requests need a human, and how many | [Katelyn Lesse, Nov 2026](../claude-code/staff/katelyn-lesse-pragmatic-engineer-2026-11.md) | Not in docs | [Code Review](https://code.claude.com/docs/en/code-review) ranks findings by severity; it doesn't approve or route pull requests |

## Running more work at once

| Practice | Who | Status | Docs |
|---|---|---|---|
| Use Projects instead of many terminal tabs | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Projects](https://code.claude.com/docs/en/claude-projects) is in public beta, and uses your plan faster than a single session |
| Run sessions in the cloud | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web) keep running after you close your laptop |
| Use auto mode | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed | [Permission modes](https://code.claude.com/docs/en/permission-modes): the built-in default for interactive terminal and VS Code sessions since v2.1.283 |
| Schedule recurring maintenance | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md); [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md) (a nightly pass over feedback channels that opens fix PRs) | Confirmed | [Scheduled tasks](https://code.claude.com/docs/en/routines) (formerly routines) lists backlog maintenance and docs drift as examples, and a task that reads a Slack channel |
| Have an agent triage alerts before a person | [Katelyn Lesse, Nov 2026](../claude-code/staff/katelyn-lesse-pragmatic-engineer-2026-11.md) | Confirmed | [Scheduled tasks](https://code.claude.com/docs/en/routines) gives alert triage from a monitoring webhook as an example |
| Pick the surface for the task: terminal, desktop, web or mobile | [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) | Confirmed | [Desktop](https://code.claude.com/docs/en/desktop) previews your running app; [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web) run from a browser or phone |
| Block time to review what background agents produced | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md) | Not in docs | She says the context switching isn't solved |

## Context

| Practice | Who | Status | Docs |
|---|---|---|---|
| Connect the tools your team works in | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md); [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md); [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) (in Cowork) | Docs differ, partly | [Best practices](https://code.claude.com/docs/en/best-practices) suggests a CLI first where one exists, and turning off MCP servers you don't need, since each adds to the context |
| Ask Claude to explain the codebase when you're new | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md); [Katelyn Lesse, Nov 2026](../claude-code/staff/katelyn-lesse-pragmatic-engineer-2026-11.md) | Confirmed | [Common workflows](https://code.claude.com/docs/en/common-workflows) starts with understanding a new codebase |
| Turn repeated work into a skill and refine it until it's reliable | [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md); [Dianne Penn, Jul 2026](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices) ("Put team procedures in skills"). [Skills](https://code.claude.com/docs/en/skills) describes evaluating and iterating on a skill |
| Keep your setup simple | [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices): keep `CLAUDE.md` short, write down only what Claude can't find, and turn off MCP servers you don't need |
| Ask Claude why it did something unexpected | [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) | Not in docs | |
| Keep product, design and security principles in the repo | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Not in docs | He calls it an experiment |
| Ask for videos and artifacts that explain code | Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Confirmed for artifacts | [Artifacts](https://code.claude.com/docs/en/artifacts) suggests them for walking a reviewer through a pull request. Video isn't in the pages checked |

## Keeping up with new models

| Practice | Who | Status | Docs |
|---|---|---|---|
| Drop workarounds once the model no longer needs them | [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) | Confirmed | [Best practices](https://code.claude.com/docs/en/best-practices) ("What you can stop doing") lists old advice the models have outgrown |
| Retry what didn't work with the next model | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md); Boris Cherny, [Dec 2026](../claude-code/staff/boris-cherny-how-i-use-claude-code-2026-12.md) | Not in docs | |

## Building products on Claude

| Practice | Who | Status | Docs |
|---|---|---|---|
| Give the model tools and a goal, not a fixed workflow | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Not checked | Covered by the API and engineering posts, not yet compared |
| Build for the model six months out | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md); [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md); [Dianne Penn, Jul 2026](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md) | Not in docs | Product strategy, not usage guidance |
| Be generous with tokens until an idea works | Boris Cherny, [Feb 2026](../claude-code/staff/boris-cherny-lennys-podcast-2026-02.md) | Not in docs | Team policy, not usage guidance |
| Write a small eval from real failures | [Dianne Penn, Jul 2026](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md); [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) | Confirmed | [Demystifying evals](../engineering/demystifying-evals-for-ai-agents.md) says 20 to 50 tasks drawn from real failures is a good start. She started with 30 to 40; he suggests 10 |
| Read the transcripts of failed runs | [Dianne Penn, Jul 2026](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md) | Confirmed | [Demystifying evals](../engineering/demystifying-evals-for-ai-agents.md): read transcripts before trusting scores |

## Running a team

| Practice | Who | Status | Docs |
|---|---|---|---|
| Measure outcomes, not lines of code or tokens | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md); [Dianne Penn, Jul 2026](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md); [Katelyn Lesse, Nov 2026](../claude-code/staff/katelyn-lesse-pragmatic-engineer-2026-11.md) | Not in docs | Team policy, not usage guidance |
| Pair with colleagues to learn each other's workflows | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md); [Dianne Penn, Jul 2026](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md) | Not in docs | |
| Managers keep shipping with Claude | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md); [Dianne Penn, Jul 2026](../claude-code/staff/dianne-penn-lennys-podcast-2026-07.md) | Not in docs | |
| Plan a month at a time | [Fiona Fung, Jun 2026](../claude-code/staff/fiona-fung-lennys-podcast-2026-06.md) | Not in docs | |
| Ship early features as a research preview | [Cat Wu, Apr 2026](../claude-code/staff/cat-wu-lennys-podcast-2026-04.md) | Not in docs | Product process |
