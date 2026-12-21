# R-AI Company

**One founder. Eight AI employees.** An AI company that runs inside [Claude Code](https://claude.com/claude-code).

```
                         ┌──────────────┐
                         │   FOUNDER    │  ← you approve everything that goes out
                         └──────┬───────┘
                         ┌──────┴───────┐
                         │ CLAUDE CODE  │  ← front desk: routes work, assembles results
                         └──────┬───────┘
   ┌────────┬────────┬───────┬──┴─────┬────────┬────────┬────────┐
 ATLAS   SCOUT   HUNTER   NOVA    FORGE    PIXEL   LEDGER    ECHO
 Ops     Research Sales   Marketing Dev    Design  Finance   Support
```

| Agent | Department | Does |
|---|---|---|
| **Atlas** | Operations | Breaks down projects, assigns work, tracks progress |
| **Scout** | Research | Finds businesses, researches needs, summarizes opportunities |
| **Hunter** | Sales | Qualifies prospects, drafts outreach, prepares follow-ups |
| **Nova** | Marketing | Plans campaigns, writes content, builds content calendars |
| **Forge** | Development | Writes and edits code, tests features, fixes bugs |
| **Pixel** | Design | Designs visual assets, creates post layouts, keeps branding consistent |
| **Ledger** | Finance | Categorizes expenses, summarizes revenue, flags unusual records |
| **Echo** | Support | Organizes tickets, drafts replies, escalates complex issues |

## Setup (5 minutes)

1. Open this folder in Claude Code (`claude` in the terminal, or the desktop/web app).
2. Fill in **`company/profile.md`**: what you sell, who you sell to, your goals. This is the most important step.
3. Fill in **`company/brand.md`**: voice, colors, fonts. Or leave it and run `/build-brand` so Pixel proposes a moodboard.
4. Type `/agents` in Claude Code to confirm all eight agents are loaded.

## Workflows

| Command | Team | Flow |
|---|---|---|
| `/find-customers roofing companies in Dallas` | Scout → Hunter | Research → Qualify → Draft → **Human review** |
| `/build-brand spring Instagram campaign` | Nova → Pixel | Idea → Copy → Design → **Review** |
| `/build-product landing page with waitlist` | Atlas → Forge | Plan → Build → Test → **Review** |
| `/manage-business workspace/finance/inbox/march.csv` | Ledger + Echo | Records/Tickets → AI review → **Human approval** |
| `/launch our new AI receptionist product` | **All 8** | Parallel work → Launch package → **Founder approval** |
| `/standup` | Atlas | What's done, blocked, and waiting on you |

You can also talk to any employee directly: *"Use scout to find 10 dental clinics in Fort Worth"* or *"Ask ledger to categorize this CSV."*

## How `/launch` works

```
"Prepare a new product launch."
              │
        CLAUDE CODE
              │
 Wave 1 (parallel): ATLAS plan · SCOUT research · NOVA copy · FORGE prototype · LEDGER budget · ECHO FAQ
 Wave 2 (parallel): HUNTER prospect list (uses Scout) · PIXEL brand assets (uses Nova)
              │
   workspace/launches/<slug>/README.md  ← launch package
              │
       FOUNDER APPROVAL  ✔
```

## Safety: human in the loop

- Agents **draft**; they never send emails, post, publish, deploy, spend, or contact customers.
- Each agent has a fixed tool list (see the `tools:` line in `.claude/agents/*.md`), so subagents don't get your connected email, social, or payment tools at all.
- Everything outgoing lands in **`company/approvals.md`** as `PENDING`. You approve, then ask Claude to send it with your connected tools.
- Research must cite sources; agents are told never to invent contacts, numbers, or testimonials.

## Layout

```
.claude/agents/      the 8 employees (edit to change their job descriptions)
.claude/commands/    the workflows (/find-customers, /launch, …)
CLAUDE.md            company operating manual, read by every session
company/             profile, brand guide, approval queue
workspace/           where the team's work lands, one folder per department
```

## Customize

- **Change a role:** edit the agent's `.md` file. Its description decides when Claude calls it.
- **Give an agent a connected tool:** add the MCP tool name to its `tools:` line (e.g. let Scout use a prospecting connector). Keep send/post tools off agents and on the founder-approved path.
- **Hire a ninth employee:** copy an agent file, rename it, and add it to the table in `CLAUDE.md`.
