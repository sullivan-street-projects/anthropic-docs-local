---
title: "Cat Wu on Lenny's Podcast: How Anthropic's product team moves faster than anyone else (Apr 23, 2026)"
source_url: "https://www.lennysnewsletter.com/p/how-anthropics-product-team-moves"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "claude-code"
---

# Cat Wu on Lenny's Podcast

**Who:** Cat Wu, head of product for Claude Code and Cowork, interviewed by Lenny Rachitsky
**When and where:** April 23, 2026, [Lenny's Podcast](https://www.lennysnewsletter.com/p/how-anthropics-product-team-moves)
**What this is:** a summary of the practices in the interview, not documentation and not a transcript. Timestamps come from the podcast's automatic transcript. Product details date from April 2026. For how each practice compares with the docs, see [Best practices from Anthropic staff](../../docs/best-practices-from-staff.md).

## Choosing a surface

- **Terminal for one-off tasks and the newest features** (32:50). New features often land in the CLI first, so she uses it when kicking off one or a handful of tasks.
- **Desktop for front-end work** (33:17). She keeps the preview pane open to watch the web app change as she works. Desktop also shows sessions from the terminal, web and mobile in one place, "a one-stop control plane" (34:11).
- **Web and mobile on the go** (34:29), so you don't have to keep a laptop open while away.
- **Cowork when the output isn't code** (35:38), such as decks, docs and inbox triage.

## Using Claude well

- **Connect your sources first** (36:12). In Cowork, connect calendar, Slack, email and drive before asking for anything, because results depend on the context it can reach.
- **Ask for an outline, then decide** (39:38). For a conference deck she gave Cowork the brief and drafts, asked for a proposed outline first, chose what to keep, then let it build the deck. She sees making that choice as the part that stays with the PM.
- **Ask Claude why it did something** (53:40). When it does something unexpected, such as changing front-end code without checking the UI, ask it to reflect on why (53:56). The answer often points to a confusing instruction or a subagent whose work wasn't checked.
- **Get automations to 100%** (from 1:07:54). Hand Claude the repetitive parts of your job, then keep giving feedback to the skill until it works every time (1:09:53). A 95% automation still needs checking, so it isn't really one.
- **Keep your setup simple** (1:12:58). She warns against piling on skills, MCP servers and tweaks at the expense of the actual work: "the simple setups actually work better" (1:13:52).
- **Build tools you use every day** (1:12:21) rather than one-off prototypes.
- **Use `/powerup` to learn the features** (27:50). It was added because users wanted to know which of the many features matter most.

## Building on the model

- **Remove crutches when the model improves** (1:01:11). The to-do list was added because early models stopped partway through big refactors. Later models used it without reminders. At each launch the team rereads the system prompt and drops reminders the model no longer needs (1:03:12).
- **Build what doesn't work yet** (1:04:54), so you can swap in the next model and see if it closes the gap (1:05:06). Code review only became reliable enough with Opus 4.5, Opus 4.6 and Sonnet 4.6.
- **A few good evals and a few trusted testers** (54:57 and 55:16). Ten good evals are enough to measure progress. A handful of people who describe model behavior well give faster feedback than everyone.

## Running the team

- **Ship in research preview** (7:55), labelled as early and possibly temporary, to cut the cost of shipping.
- **Share goals so people can decide alone** (9:14). Weekly metrics readouts and a written list of team principles, including who the key users are (9:29), let engineers make product calls without waiting for a PM.
