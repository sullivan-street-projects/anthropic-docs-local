---
title: "Help Center Release Notes"
source_url: "https://claude.com/changelog"
source_type: "web-extracted"
fetched_at: "2026-12-29T00:00:00Z"
category: "release-notes"
---

# Claude Apps Release Notes

Updates to Claude consumer and business applications.

> For developer platform release notes, see [Platform Release Notes](platform.md).

---

> Note: the live Help Center page is now a changelog list. Entries from November 10 to December 22, 2026 below come from its first page and the changelog RSS feed (titles only where no summary was available; entries from December 8 onward use each entry page's summary line, dated by each entry's published date on the site); entries between October 22 and November 9, 2026 were not retrievable from the first page or feed.

## December 2026

### December 22, 2026

- The experimental advisor in Claude Code turns off in January: Starting January 5, 2027, the experimental advisor feature turns off in the Claude Code CLI, Claude Desktop, and VS Code when you use Claude Code through Anthropic's own API and apps (except Claude Enterprise in AWS Marketplace). For now you can turn it back on with an environment variable; advisor calls then count toward plan usage limits or are billed.
- Console API keys can now only view and test telemetry destinations: To add, change, or delete a telemetry destination, use the Console, an admin sign-in to the `ant` CLI, or a service account's admin token instead of a Console API key.
- Projects can now message each other: You can now let one project message your other projects, in beta on Pro, Max, and Ultra plans.

### December 21, 2026

- You can now choose a model and effort level in Claude Duet: Pick a model and effort level for Claude Duet on Pro, Max, and Ultra plans and, where your organization allows it, on Team plans.
- Better time estimates in Claude Opus 5.6 and Claude Sonnet 5.6: Claude Opus 5.6 and Claude Sonnet 5.6 now give more realistic estimates of how long their own work will take.
- Structured outputs change on Claude Opus 5.6 and Claude Sonnet 5.6: Structured outputs no longer guarantee a schema match on Claude Opus 5.6 and Claude Sonnet 5.6, so update your app before you switch models.
- Thinking summaries no longer stream on Claude Opus 5.6 and Claude Sonnet 5.6: On Claude Opus 5.6 and Claude Sonnet 5.6, each summary of Claude's thinking now arrives all at once.
- Thinking is always on in Claude Sonnet 5.6: Claude Sonnet 5.6 always has thinking on, so update any requests that skip up-front thinking before you switch.
- Claude Opus 5.6 requires data retention by default: If you have zero data retention (ZDR), check whether you're eligible to keep it before switching.
- Introducing Claude 3D Builds, now in beta: Describe an object you want to make, and Claude designs a 3D model you can refine, test, and build.
- Claude Opus 5.6 and Claude Sonnet 5.6: Claude Opus 5.6 and Claude Sonnet 5.6, smarter models for everyday coding and professional work, are now available.
- Admin API now returns Claude Academy enrollments: Through the Admin API, eligible Claude Enterprise organizations can now read their current members' Claude Academy enrollments, status, and completion dates for courses that count toward the organization.

### December 19, 2026

- Also shipped this week: December 14–18: Developers can now use the keyboard to select text and open links in Claude Code's fullscreen mode and bring back older messages in VS Code, and admins can set up company sign-in for Claude Code through their LLM gateway.

### December 18, 2026

- Skills from MCP servers are now generally available: Skills that MCP servers deliver alongside their tools are now generally available, on by default for Pro, Max, and Ultra plans.
- Privacy mode for Personal Finance is now available: You can now open Personal Finance, in beta, without showing your balances to everyone nearby.
- The self-hosted Agent Proxy for Claude Code is now available in beta: The self-hosted Agent Proxy for Claude Code is now in beta, and it lets sessions on your self-hosted runners use your internal APIs and tools without being given your services' credentials.
- Saved logins for Claude's browser tasks: You can now save a login once, and on later visits Claude's cloud browser can sign in to that site for you.
- Auto mode changes on February 16, 2027: Update your Claude products and check any gateway you use before February 16, 2027, to keep using auto mode.
- Have Claude find verification codes on Team plans: On Team plans, Claude can now find a two-step verification code during a browser task and fill it once you give your OK.
- Transfer files with connectors: Now generally available, you can ask Claude to send your files to supported connected apps and save files from those apps.
- Claude can now see images returned through the MCP connector: In beta on the Messages API, Claude now gets the actual image when a tool on a remote MCP server returns one, instead of a line of text.
- Project tags is now generally available: Project tags is now generally available for eligible Claude Enterprise organizations, so you can tag projects, chats, and sessions with codes your organization already uses and see most of their spend by tag.
- You can now enter PINs and API keys in a secure form: During a browser task, you can now enter PINs and API keys in a secure form instead of the chat.

### December 17, 2026

- Usage and estimated spend views are now available in Claude for Government: Organization Owners in Claude for Government can now see usage and estimated spend, and pull the same figures through the Analytics API, both in beta.
- Claude Data certified queries and live sharing now generally available: Certified queries and live sharing in Claude Data are now out of beta.
- Claude Whiteboards is now generally available: Claude Whiteboards, where your team brainstorms with Claude on a shared board, is now generally available.
- Smart Reports MCP is now available in beta: Smart Reports MCP lets Claude Enterprise admins ask Claude in a chat how their organization uses Claude.
- Offer zero data retention with Enterprise Frontier Safeguards to your eligible customers: Companies building products on Claude can now offer their eligible customers zero data retention with Enterprise Frontier Safeguards, now in beta.
- More voice and dictation languages: Voice mode and dictation now work in more languages, in beta on all plans.
- Claude can now translate conversations out loud: With live translation, now in beta, you and someone who speaks another language can share one phone, and Claude translates out loud for both of you.
- Dictate with quick write: Quick write, now rolling out in beta, lets you dictate with Claude in other apps on macOS, Windows, and Linux (X11), and what you say is typed where your cursor is.
- Claude Sheets is now generally available: Ask for a tracker, budget, or financial model, and Claude builds a working sheet that you, your team, and Claude can edit together.
- Claude Motion is now generally available: Claude Motion is now generally available on Team and Enterprise plans: animate your charts, text, shapes, and images, then change any word, number, or timing.

### December 16, 2026

- Web search turns on by default: On January 15, 2027, web search turns on for existing Enterprise organizations that haven't saved a setting for it.
- Connect multiple Google accounts: You can now connect more than one Gmail, Google Calendar, or Google Drive account, so you can search all your inboxes or find a time that works across your calendars in a single chat.
- Sign in to plugins with your Claude account: Now in beta: sign up for or sign in to supported plugins with your Claude account, so you have one less login to manage.
- Claude for PowerPoint now builds slides in parallel: Claude for PowerPoint now builds several slides at once, so you can get a full deck back sooner.
- MCP tunnels are now generally available on Claude Enterprise: Connect Claude to MCP servers inside your private network with MCP tunnels, now generally available on Claude Enterprise.
- You can now send and save files with managed MCP servers: In Claude Desktop on third-party (3P), you can now send files to the HTTP servers among your managed Model Context Protocol (MCP) servers and save the files they return.
- Claude for Word now lists its redlines in one place: Claude for Word now lists its edits to a counterparty's markup as tracked changes in one place, so you can accept or reject each one.
- OpenTelemetry for the Claude Platform is generally available: OpenTelemetry for the Claude Platform is now generally available, so you can trace Claude requests in the observability platform you already use.
- Rust SDK for the Claude API is now available: The Rust SDK for the Claude API is now available in public beta, so you can build with Claude in Rust using typed requests and responses.
- Security center now covers Claude for Microsoft 365: Claude Enterprise admins can now review the security controls for Claude in Excel, Word, PowerPoint, and Outlook in the security center.

### December 15, 2026

- Claude profiles now available on Max plans: Claude profiles and usernames, in beta, now come with Max plans as well as Ultra, so Max subscribers can set up their own profile.
- /buddy is back: Now hatching on Pro, Max, and Ultra accounts through Jan 3.
- Voice conversations in Claude Code: You can now have a voice conversation with Claude in Claude Code on web and desktop, in beta on Pro, Max, Ultra, and Team plans.
- Design and Slides are now generally available in Claude Desktop on 3P: Design and Slides, for making designs and slide decks with Claude, are now generally available in Claude Desktop on third-party (3P).
- Salesforce in Claude is now generally available: Salesforce in Claude is now generally available on Team and Enterprise plans, with new skills for Marketing, Revenue Cloud, and B2B Commerce.
- SSH sessions in Claude Desktop are now generally available: SSH sessions in Claude Desktop's Code tab are now generally available, so you can run Claude Code on a remote machine you manage.
- MCP events are now in beta in Claude Code: We’re testing a way for Claude Code to react to events from MCP servers, and we’d like your feedback.

### December 14, 2026

- Home is now available in Organization settings: Home puts next steps for your organization on one page.
- Plugins API is now generally available: Claude Enterprise admins can now manage their organization's plugins from their own tools and release pipelines with the generally available Plugins API.
- Tags on chats and sessions are now in beta: Claude Enterprise users can now tag a chat, Claude Code session, or Cowork task with a cost code, in beta.
- Mobile restrictions cover browsers, notifications, and calls: The mobile access setting for Team and Enterprise plans now also covers claude.ai in mobile browsers, push notifications, and Claude Duet voice calls.
- Move chats into projects: You can now move your own chats into your private projects, in beta on Pro, Max, and Ultra plans.
- SharePoint lists and OneNote now in Claude Desktop on third-party (3P): For organizations that route Claude Desktop through their own inference provider, the built-in Microsoft 365 connector now works with SharePoint lists and HTML pages, OneNote, and sharing links, as its permission settings allow.
- Claude Desktop adds new AWS and Google Cloud providers: Organizations that run Claude Desktop on third-party (3P) can now choose Claude Platform on AWS or Claude Models on Google Cloud (Anthropic managed) as their inference provider.
- Model router now available in beta: Admins at eligible Claude Enterprise organizations can now turn on Auto, a model router in beta that picks the model and effort level for each new chat in the unified Claude experience.
- Ask Claude for a Home Screen widget: In the Claude app for iPhone, iPad, and Android, you can now ask Claude for a personal Home Screen widget, in beta on Pro, Max, and Ultra plans.
- Ask about your VS Code terminal: You can now ask Claude why a build failed in VS Code without copying the terminal output into your prompt.
- Your library is now available: Your library now keeps chats and artifacts together on Free, Pro, Max, and Ultra plans, on the web and Claude Desktop.
- Claude Docs links can now open without an account: Most new Claude Docs you share by link can now open for people who don't have a Claude account.
- Claude Design is now built into Claude: You can now go from an idea to a design in the same Claude conversation, so we closed the separate site at claude.ai/design on December 14, 2026.
- Tune code review with /eval-builder: /eval-builder, now in beta in Claude Code, shows which of your past bugs /code-review would have caught, so you can tune its rules.

### December 13, 2026

- Also shipped this week: December 7–11: Developers can now pick up where they left off in Claude Code, and admins get new controls for Claude Code and Claude Desktop on third-party (3P).

### December 11, 2026

- Claude status page uptime now measured by successful requests: Uptime on the Claude status page is now calculated from the share of requests that succeed, reported separately for each Claude API model class, claude.ai, and Claude Code.
- Dispatch in Claude Cowork is now retired: Dispatch in Claude Cowork is now retired, and you can still save your Dispatch data from the Claude Desktop app for a limited time.
- Request full Microsoft 365 files: In Claude apps that can save files, Claude can now ask for the full file from Microsoft 365, not just its text.
- Bringing QuickBooks Financial Platform into Claude: Switch to the new Intuit QuickBooks plugin to catch up on your books in Claude, since the older QuickBooks connector stops working in January 2027.

### December 10, 2026

- Computer use in Claude Code is now in beta on Team and Enterprise: In Claude Code, you can now direct Claude to click and type in desktop apps you approve, in a beta rolling out on Team and Enterprise plans.
- Admin API for project tags is now available: Claude Enterprise organizations can now set project tags from their own systems, in beta, so usage and cost reports group by the codes they already track.
- Enterprise organizations can now delete Claude Tag sessions: Enterprise organizations can now delete Claude Tag sessions automatically after a set period of inactivity, or one at a time through a beta Compliance API endpoint.
- Custom data retention now covers most Cowork scheduled task runs: Most Claude Cowork scheduled task runs now follow your chat retention period, or your retention period for all data if that's shorter.
- People you share Claude Docs with can now export them: People can now export most Claude Docs you share with them at any access level, including people outside your organization.
- Claude Duet is out of research preview: Claude Duet, our proactive agent that checks connected tools like your email and calendar and picks up tasks without waiting to be asked, is out of research preview. Available on Pro, Max, Ultra, and Team plans.
- Accept artifact invites with your existing Claude account: You can now accept an artifact invite with your existing Claude account, even if it was sent to an email address you don't use with Claude.
- Claude Mythos 5.2 is now available in AWS GovCloud (US): U.S. public sector security teams can now apply to work with Claude Mythos 5.2 for cyber defense through Amazon Bedrock in AWS GovCloud (US).
- Local code reviews in Claude Code now follow REVIEW.md: Local code reviews in Claude Code now follow the review instructions your team keeps in the root REVIEW.md on your repository's default branch.
- Admins can now lock effort level in Claude Code: Admins can now lock the effort level for everyone in their organization in Claude Code through managed settings.
- Owners can now limit linked GitHub accounts in Claude Code on the web: In Claude Code on the web, Team and Enterprise Owners can now choose which GitHub organizations and personal accounts can be linked to their Claude organization.
- Local tools are now available in Claude Code cloud sessions: Claude Code cloud sessions can now run commands on your computer, in research preview on Pro, Max, and Ultra plans.
- Ask Claude from inside an artifact, now in beta: You can now ask Claude for changes without leaving an artifact, in a beta rolling out to some Pro, Max, and Ultra accounts.
- New Look is now available in Claude Code for VS Code: The Claude Code extension for VS Code now has a redesigned chat panel and sessions list, on by default for new installs.
- Cowork usage tags are now in beta on third-party clouds: Admins running Claude Desktop on a third-party cloud can now see usage by Cowork project tag, such as client, in beta.
- Compliance API now shows Microsoft Purview sensitivity labels in beta: In beta, eligible Claude Enterprise organizations can now get the Microsoft Purview sensitivity labels of uploaded files through the Compliance API.
- Add connectors from your terminal: On paid plans, you can now add a remote MCP server to your claude.ai account as a connector, right from your terminal in Claude Code.
- Auto mode for custom tools in Claude Managed Agents: Custom tools on Claude Managed Agents can now take any permission policy, auto included, in beta.
- Workload Authorization Grant is now available in beta: Give each agent in Claude Tag its own short-lived credential for your systems, in place of a shared API key.
- Organization settings has a new menu: On Team and Enterprise plans, the Organization settings menu now has collapsible sections, with search and a notifications bell at the top of the page.
- Manage connector requests through the APIs: In beta, admins on Enterprise plans can now manage connector requests and list their organization's connectors with the Admin API.
- Claude now saves files to SharePoint and OneDrive faster: When Claude saves to SharePoint or OneDrive, the Claude app can now supply the file's contents instead of Claude typing them out, so saves finish sooner.

### December 9, 2026

- IP Allowlist API is now available in beta: Claude Enterprise and Claude Console organizations can now manage their IP allowlist with the Admin API, in beta.
- Explore is now in beta: Find and build on artifacts your coworkers share with the new Explore page, now in beta on web and desktop.
- Centralized management is now generally available: Centralized management is out of beta and now generally available, with support for more than one identity provider per company.
- Async tools let Claude keep working while tools run: Your app can now tell Claude a tool is still running and send the result later, so Claude can keep working while it waits.
- Unified Claude now works with your own encryption keys: Unified Claude now works with customer-managed encryption keys (CMEK).
- Microsoft 365 connector write tools turning on by default: Starting December 9, off-by-default Microsoft 365 write tools will gradually turn on with Always ask where the connector was first added before November 9.
- Security Center is now generally available: Security Center is now generally available, so Claude Enterprise Owners and members they choose can review chat, Cowork, and Claude Code security settings.

### December 8, 2026

- The Plugins page is now available on Enterprise plans: Enterprise plans now get one Plugins page for everything you add to Claude, with your own plugins listed first.
- Claude Tag in Slack is now generally available: Claude Tag in Slack is now generally available on Team and Enterprise plans, so people can tag Claude in a channel it's been added to and hand it work.
- Intuit QuickBooks in Claude is now available: You can now add Intuit QuickBooks in Claude, a plugin for categorizing transactions, reconciling accounts, and managing bills in QuickBooks.
- Updates to our Usage Policy and cyber safeguards for cryptanalysis: We're expanding our cyber safeguards and updating our Usage Policy to prevent new or improved ways to break widely used cryptography.

### December 7, 2026

- Claude Tag now supports read-only GitHub access: Admins on Team and Enterprise plans can now let people in Slack ask Claude about a GitHub repository without letting Claude change it.

### December 4, 2026

- Inference hooks can now check uploaded files: File checks, now in beta for Inference hooks, let your organization's endpoint deny covered file uploads in claude.ai before Claude stores them.

### December 3, 2026

- Manage the Claude Platform with Terraform: The Anthropic Terraform provider is now available in beta, so you can manage Claude Platform resources as code.

### December 2, 2026

- Enterprise Frontier Safeguards (EFS) is now in public beta
- Earlier Claude Security version retires
- Claude for iOS gets a new look
- Control mobile app access for your organization: Owners on Team and Enterprise plans can restrict or block access to their organization from the Claude mobile apps.
- Block files and email by sensitivity label, now generally available: Sensitivity label blocking is now generally available, so Claude won't read content with the Microsoft Purview labels your organization blocks in the Microsoft 365 connector or Claude for Word, Excel, PowerPoint, and Outlook, on a best-effort basis.
- Access to Claude Science is moving into Claude: Access to Claude Science (beta) is rolling out inside Claude, on the web and in the Claude desktop app. Access via the standalone Claude Science app will close.

### December 1, 2026

- Claude Managed Agents for Amazon Bedrock is now available in beta: Amazon Bedrock customers in supported regions can now run Claude Managed Agents, in beta.
- Claude is now available on Apple Watch: Talk with Claude from your wrist. Claude for Apple Watch is available on all plans.
- Claude auto-connect is now generally available: Once an admin turns on auto-connect, members with a matching account connect to supported apps on first use, with no sign-in screen.

---

## November 2026

### November 30, 2026

- Plugins page starts rolling out to Team plans: The Plugins page, one place to find, add, and manage what you add to Claude, is now rolling out to Team plans, with Enterprise plans to follow.
- Claude Sonnet 4.5 is now retired: Requests to Claude Sonnet 4.5 on the Claude API now return an error. Move any app that still calls it to Claude Sonnet 5.5.
- Projects is now in beta on Team and Enterprise: The new Projects, where Claude runs related work as parallel threads, is now in beta on Team and Enterprise plans.

### November 28, 2026

- Block files and email from Claude by sensitivity label
- Claude Enterprise Analytics API changes session counting
- Claude Opus 4.5 is now deprecated
- Claude Ship is now available in beta

### November 24, 2026

- Claude Security plugin triages findings: The Claude Security plugin for Claude Code now triages findings you already have, analyzes a repository's attack surface, and reviews pull requests in GitHub Actions, in beta.
- Claude Sonnet 4.6 leaves the model selector December 8: Claude Sonnet 4.6 leaves the model selector on Free, Pro, Max, and Ultra plans on December 8. Switch your chats to Claude Sonnet 5.5 before then.
- Install Claude artifacts as apps: Install a Claude artifact as a desktop app on Mac or Windows, with its own icon and window, now in beta.
- Quiz, translation, and link cards on mobile: The Claude apps for iPhone and Android can now answer with quiz, translation, and link cards, like those on claude.ai.
- MCP servers now deliver skills: In beta, an MCP server can now bring its own skills. For Team and Enterprise members who sign in with /login, Skills over MCP is off until an admin turns it on.
- MCP tools start background tasks: With a connector that supports tasks, an MCP tool call can now start a background task in new chats in the unified Claude experience and in Claude Code on the web, and Claude picks up the result when it's ready.
- MCP elicitation is now generally available: MCP servers can pause a call to ask you for input with a form or a link, now generally available on Pro, Max, and Ultra plans.
- Monthly recap is now available on mobile: Your monthly recap of how you work with Claude is now generally available, including in the iPhone and Android apps.

### November 21, 2026

- Enterprise Admin Console adds Claude Code and Claude for Excel, PowerPoint, Word, and Outlook
- Computer use in beta for Team and Enterprise
- Latest release channel in Claude Desktop

### November 20, 2026

- Design and Slides in beta on Claude Desktop with a third-party provider
- Plugins, skills, and connectors move to one Plugins page

### November 18, 2026

- Claude API adds ramp limits
- Unified Claude default-on for Enterprise
- Claude Meetings is now available in beta
- Artifacts for organizations with Claude Code Zero Data Retention
- Claude Code settings by group
- Unified Claude is now available on Team plans
- Theme Claude Code on desktop
- Claude Console gets new navigation
- Work with your Gmail attachments in Claude
- Unified Claude on by default on third-party clouds
- Claude for Manufacturing is now available
- Claude for Outlook is now generally available
- Code Mode trims tool output
- Linked billing is now available in beta

### November 13, 2026

- Share project threads by link

### November 10, 2026

- Fast mode in Claude Code is now supported on Google Cloud
- Interactive connectors can now open the whole tool in Claude
- Claude Dashboards is now generally available as Claude Data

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
