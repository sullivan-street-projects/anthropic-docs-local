---
title: "Help Center Release Notes"
source_url: "https://support.claude.com/en/articles/12138966-release-notes"
source_type: "web-extracted"
fetched_at: "2026-12-06T00:00:00Z"
category: "release-notes"
---

# Claude Apps Release Notes

Updates to Claude consumer and business applications.

> For developer platform release notes, see [Platform Release Notes](platform.md).

---

## December 2026

### December 4, 2026

- Inference hooks can now check uploaded files (beta): your organization's endpoint can deny covered file uploads in claude.ai before Claude stores them.

### December 3, 2026

- Anthropic Terraform provider (beta): manage Claude Platform resources as code (source address `anthropics/anthropic`).

### December 2, 2026

- Mobile app access controls: Owners on Team and Enterprise plans can restrict or block access to their organization from the Claude mobile apps.
- Sensitivity-label blocking generally available: Claude won't read content with the Microsoft Purview labels your organization blocks, in the Microsoft 365 connector or Claude for Word, Excel, PowerPoint, and Outlook (best-effort).
- Claude Science (beta) access moving into Claude on the web and desktop app; the standalone Claude Science app will close.

### December 1, 2026

- Claude Design has moved into Claude; the standalone site at claude.ai/design closes December 14 (move or download projects first).
- Claude Managed Agents for Amazon Bedrock available in beta (supported regions).
- Claude for Apple Watch available on all plans.
- Claude auto-connect generally available: once an admin enables it, members with a matching account connect to supported apps on first use with no sign-in screen.

---

## November 2026

### November 30, 2026

- The Plugins page (one place to find, add, and manage what you add to Claude) starts rolling out to Team plans, Enterprise to follow.
- Claude Sonnet 4.5 is now retired: requests to it on the Claude API return an error — move apps to Claude Sonnet 5.5.
- New Projects (Claude runs related work as parallel threads) now in beta on Team and Enterprise plans.

### November 24, 2026

- Claude Security plugin for Claude Code (beta) triages existing findings, analyzes a repository's attack surface, and reviews pull requests in GitHub Actions.
- Claude Sonnet 4.6 leaves the model selector December 8 on Free, Pro, Max, and Ultra — switch chats to Claude Sonnet 5.5 before then.
- Install a Claude artifact as a desktop app on Mac or Windows, with its own icon and window (beta).
- Quiz, translation, and link cards now answer on the iPhone and Android apps.
- MCP servers can now deliver skills (beta); for Team/Enterprise `/login` members, Skills over MCP stays off until an admin enables it.
- MCP tool calls can start a background task (GA) in new chats in unified Claude and in Claude Code on the web.
- MCP elicitation generally available (Pro, Max, Ultra): servers can pause a call to ask for input via form or link.
- Monthly recap now generally available on mobile.

### November 23, 2026

- Enterprise Frontier Safeguards (EFS) in public beta: misuse detection compatible with zero data retention.
- The earlier version of Claude Security is retired; most Enterprise projects moved automatically to the latest version.
- Claude Opus 4.5 is now deprecated: retires January 22, 2027 on the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Microsoft Foundry (AWS lists May 23, 2027 for Amazon Bedrock).
- Claude Ship available in beta for GitHub repositories on Team and Enterprise: Code Review (GA) plus PR Steward and Claude Approvals (public beta).

### November 20, 2026

- A refreshed look is rolling out to Claude for iOS (iOS 26 or later).
- Enterprise Admin Console can now manage Claude Code and Claude for Excel, PowerPoint, Word, and Outlook (beta).
- Computer use rolling out in beta to Team and Enterprise, off until an Owner turns it on.
- Plugins, skills, and connectors move to one Plugins page on Free, Pro, Max, and Ultra plans.

### November 19, 2026

- Design and Slides in beta on Claude Desktop (version 4.16336.0 or later) through a third-party provider.

### November 18, 2026

- Block files and email by Microsoft Purview sensitivity label (Enterprise public beta; best-effort).
- Claude Console gets new navigation: sidebar sections, with search, docs, and credit balance in a new top bar.

### November 17, 2026

- Latest release channel in Claude Desktop: opt in for more frequent builds.
- Claude for Outlook generally available on all paid plans.
- Linked billing in beta: products built on the Claude API can bill a customer's usage to that customer's Claude Platform organization (both pay Anthropic directly; customer admin approves).

### November 16, 2026

- Unified Claude (chat + Claude Cowork together) is now on by default for eligible existing Claude Enterprise organizations.

### November 13, 2026

- Share a thread from a personal project by link (beta); signed-in viewers can read it.
- Theme Claude Code in the Claude desktop app with mods (set the Code tab's colors and a backdrop).

### November 12, 2026

- Claude Meetings (beta) rolling out to Team and Enterprise plans in Claude and Claude Desktop: Claude can join a Google Meet call as a visible participant to take notes, answer questions, and create documents, whiteboards, and slides.

### November 9, 2026

- Claude Fable 5.2 launched (see the platform release notes and `models/claude-fable-5-2-mythos-5-2.md`); eligible paid plans get extra Fable usage (up to 50% of weekly limits for Pro and standard Team seats).

### November 6, 2026

- Spend tracking by cost code (beta): eligible Enterprise organizations can tag projects with existing codes (charge codes, client-matter numbers) and view spend by tag.

### November 5, 2026

- Enterprise security and admin controls: Claude Enterprise adds a security center, inference hooks, centralized management, and additional access controls (several in beta).
- Personal Finance in Claude (beta): link bank, credit card, loan, and investment accounts to view balances and spending and ask Claude about your finances. Pro, Max, and Ultra plans, US only.

---

## October 2026

### October 21, 2026

- Claude Duet research preview: a new app in which Claude acts as a proactive agent, opened to Pro and Max plans (see the "Introducing Claude Duet" blog post).

### October 7, 2026

- Claude Haiku 5.5 launched: Anthropic's newest small model for high-volume, cost-sensitive tasks, described as "the cheapest, fastest, and most capable small model we've released"
- Monthly API credits for Max and Team plans: subscribers get monthly credits to run their own apps and agents on the Claude Platform, claimed by linking a Claude Console organization in billing settings

---

## September 2026

### September 28, 2026

- Claude Sonnet 5.5 launched: a faster, lower-cost companion to Opus 5.5 and the second model in the 5.5 family

### September 25, 2026

- Build plugins for Claude: a new developer portal lets you submit plugins to the Claude directory, track them through review, and view usage analytics once they're live

### September 22, 2026

- Claude Opus 5.5 launched: the first model in the 5.5 family — it matches Fable 5.1 on most work and costs 40% less to run than Opus 5

### September 16, 2026

- Cowork in every conversation: Cowork's capabilities are available from any chat without choosing a mode first, rolling out gradually to Pro and Max on web, desktop, and mobile
- Designs, decks, and docs in any conversation: Claude Design, Claude Slides, and Claude Docs are available within conversations and in the Artifacts tab; Artifacts are on every plan including Free (Design, Slides, and Docs are in beta on Enterprise, off by default until an owner enables them)

### September 15, 2026

- Salesforce in Claude (beta): a Salesforce plugin with 37 pre-built sales skills is now available on paid plans, letting sales teams work with Salesforce records directly inside Claude

### September 10, 2026

- Smart reports (beta): Enterprise plans can examine team Claude usage patterns, cost analysis, workflow friction points, and opportunities to package repeated processes as shared skills

### September 1, 2026

- Claude Fable 5.1 and Claude Mythos 5.1 launched, the latest advanced models for coding and knowledge work tasks

---

## August 2026

### August 25, 2026

- Memory now operates consistently between chat and Cowork in the cloud. Users can view, edit, and remove memory items in Settings, with a new option to exclude sensitive topics unless explicitly enabled. Memory defaults to "on" for Free/Pro/Max plans and "off" for Team/Enterprise organizations

### August 6, 2026

- Skill and plugin security scanning (beta): Enterprise plans can enable automated checks for malicious content in third-party skills and plugins during upload or editing

---

## July 2026

### July 24, 2026

- Claude Opus 5 launched, described as a thoughtful and proactive model that comes close to the frontier intelligence of Claude Fable 5 at half the price

### July 14, 2026

- HIPAA self-serve configuration: organizations can independently manage HIPAA readiness for Claude Enterprise and API products through a streamlined administrative flow

### July 10, 2026

- Updated memory system: memory shifted from daily summaries to a set of individual, categorized entries that Claude reads and updates during conversations

### July 9, 2026

- New monthly recap feature at Settings > Reflect showing topics, activity patterns, and work observations (beta on Free, Pro, Max)
- Settings > Time and focus allows optional break reminders and quiet hours

### July 7, 2026

- Claude Cowork now available on web and mobile alongside desktop
- Cowork runs sessions remotely (in beta), so sessions and files are saved to accounts across devices
- Microsoft 365 connector gains write tools for email, calendar, and file management
- Teams connector remains read-only

### July 1, 2026

- Access restored to Claude Fable 5 and Claude Mythos 5
- Enterprise plans can now control model access and effort level settings via admin controls

---

## June 2026

### June 30, 2026

- Claude Sonnet 5 launched with improvements in reasoning, tool use, coding, and knowledge work

### June 25, 2026

- Trusted Devices feature for Remote Control verification on Team and Enterprise plans

### June 23, 2026

- Claude Tag enables tagging Claude in Slack conversations for Team and Enterprise plans

### June 12, 2026

- Access suspended to Claude Fable 5 and Claude Mythos 5 (temporarily)
- Draft editing in place feature allows highlighting and editing within artifacts

### June 9, 2026

- Claude Fable 5 launched as Mythos-class model for general use

### June 2, 2026

- Enterprise plans can manage admin permissions with custom roles framework

---

## May 2026

### May 28, 2026

- Claude Opus 4.8 launched with improvements in coding, agentic skills, and reasoning
- Connector permissions added to custom roles framework for Enterprise

### May 21, 2026

- Claude Compliance API integrations introduced for security and compliance tools

---

## April 2026

### April 17, 2026

- Claude Design launched through Anthropic Labs for visual collaboration

### April 16, 2026

- Claude Opus 4.7 generally available with improvements in software engineering and vision

### April 9, 2026

- Claude Cowork generally available on macOS and Windows
- Analytics API and OpenTelemetry support added
- Role-based access controls for Enterprise plans enabling group management

---

## March 2026

### March 25, 2026

- Interactive apps in Claude for iOS and Android: pull up live charts, sketch diagrams, and build shareable assets directly within conversations.

### March 23, 2026

- Computer use research preview in Cowork and Claude Code + Dispatch improvements. Pro and Max users can grant Claude access to computer functions; Claude can open files, run dev tools, point, click, and navigate.

### March 17, 2026

- Control Cowork from your phone with a persistent thread (research preview for Pro/Max). Users access persistent agent threads via Claude Desktop or mobile apps to manage Cowork tasks.

### March 12, 2026

- Claude now creates custom charts, diagrams and other visualizations in-line in its responses.

### March 11, 2026

- Excel and PowerPoint add-ins improved to share full conversation context. Skills support and LLM gateway connectivity added for Bedrock, Vertex AI, and Microsoft Foundry users.

### March 2, 2026

- Memory capabilities now available to all Claude users, including free plans. Users can build on previous context through chat history, with chat search functionality and the ability to import/export memory data.

---

## February 2026

### February 25, 2026

- Scheduled tasks now available in Cowork for automating recurring workflows
- New Customize section in Claude Desktop for personalized settings and preferences

### February 24, 2026

- Plugin marketplace launched for Team and Enterprise plans with curated integrations
- Admin controls for Cowork plugins: manage allowed plugins and permissions at the organization level

### February 17, 2026

- Claude Sonnet 4.6 released with improved speed-intelligence balance
- 1M token context window now available in beta for supported models

### February 13, 2026

- Analytics API for Enterprise plans: programmatic access to usage and engagement data for Claude and Claude Code Remote usage

### February 12, 2026

- Self-serve Enterprise plans now available for direct purchase without sales team involvement
- Single seat type includes Claude, Claude Code, and Cowork access

### February 5, 2026

- Claude Opus 4.6 launched with enhanced capabilities and improved coding skills
- Claude now available as PowerPoint add-in
- Claude in Excel updated to use Opus 4.6, supporting pivot table editing and conditional formatting

## January 2026

### January 16, 2026

- Cowork research preview expanded to Pro plan users (macOS only)
- Claude Code access added to all Team plan Standard seats
- Claude Opus 4 and 4.1 deprecated from Claude and Claude Code

### January 12, 2026

- Cowork preview launched for Max plans on Claude Desktop (macOS only) -- runs locally in an isolated VM with direct access to local files and MCP integrations
- Health and fitness data analysis on iOS and Android (Pro/Max plans, US users)
- HIPAA-ready Enterprise plans introduced for protected health information processing

## December 2025

### December 18, 2025

- Skills now support organization-wide management for Team and Enterprise plans
- Partner-built skills directory launched
- Agent Skills open standard enables cross-platform compatibility
- Claude in Chrome beta expanded to all paid plan subscribers with Code integration, workflow recording, console logs, admin controls

## November 2025

### November 24, 2025

- Claude Opus 4.5 launched as frontier model
- Claude in Excel beta released for Max, Team, and Enterprise users with pivot tables, charts, file uploads
- Context window compaction enables infinite-length conversations by summarizing earlier messages
- Claude in Chrome updated with scheduled tasks and model selection

## October 2025

### October 23, 2025

- Claude's memory feature available on Max plans with gradual Pro rollout

### October 15, 2025

- Claude Haiku 4.5 launched, matching Sonnet 4 performance on coding and agent tasks
- Claude in Chrome powered by Haiku 4.5 with image upload capability

## September 2025

### September 29, 2025

- Claude Sonnet 4.5 launched for agents, coding, and computer use
- File creation/editing now available to Pro plan users and all paid mobile plans

### September 18, 2025

- Memory feature enabled for Enterprise plans with incognito chat option

### September 16, 2025

- Claude in Chrome expanded to 10,000 Max users with long-running workflows
- Slash commands and contextual prompt suggestions added

### September 11, 2025

- Memory feature rolled out to Team plans
- Incognito chats available across free, Pro, Max, and Team plans

### September 9, 2025

- File creation and editing for Excel, PowerPoint, documents, and PDFs in Claude app

### September 3, 2025

- Location, maps, and calendar access on iOS and Android apps

## August 2025

### August 27, 2025

- Code Execution Tool for secure Python code execution in sandboxed environment

### August 26, 2025

- Claude in Chrome experimental browser extension launched

### August 21, 2025

- Admin controls for desktop extensions (Team/Enterprise)
- Shared artifacts now embeddable (free, Pro, Max plans)

### August 20, 2025

- Premium seat tier introduced for Team and Enterprise with Claude Code access
- Extra usage purchasing option added

### August 15, 2025

- Monthly-to-annual billing conversion enabled for Team plans

### August 12, 2025

- 1M token context window in beta for high-tier API organizations

### August 11, 2025

- Past conversation search capability for Max, Team, Enterprise users

### August 6, 2025

- Claude Code Security Reviews: /security-review command and GitHub Actions

### August 5, 2025

- Claude Opus 4.1 launched with enhanced performance

### August 1, 2025

- Project sharing and permissions enabled for Team and Enterprise plans
