---
description: One command, the entire team at work. All 8 agents produce a launch package for founder approval.
argument-hint: <what you're launching, e.g. "a new product launch for our AI receptionist">
---

Run the **Launch** workflow for: **$ARGUMENTS**

If `$ARGUMENTS` is empty, ask the founder what is being launched, for whom, and by when, then stop.

Let `<slug>` be a short kebab-case name for this launch. All outputs collect in `workspace/launches/<slug>/`.

## Wave 1: dispatch these six agents IN PARALLEL (a single message with six Agent calls)
Give each one the launch description, the slug, and tell it to also copy or link its final file into `workspace/launches/<slug>/`.
- **atlas** → Project plan: tasks, owners, milestones, launch-day checklist
- **scout** → Market research: customer, competitors and pricing, positioning gaps, demand signals
- **nova** → Campaign copy: launch announcement, email, 5 social posts, landing page copy, content calendar, visual briefs
- **forge** → Product prototype: the smallest working demo or landing page for the launch, tested, with BUILD_NOTES.md
- **ledger** → Budget summary: launch costs (one-time vs recurring), low/expected/high case, break-even estimate
- **echo** → Support FAQ: the top 10–15 questions customers will ask at launch, with answers and escalation rules

## Wave 2: after wave 1 returns, dispatch these two IN PARALLEL
- **hunter** → Prospect list: qualify Scout's findings and draft launch outreach for the best prospects
- **pixel** → Brand assets: build every visual in Nova's briefs (launch graphic, social posts, landing hero)

## Assemble the launch package
Write `workspace/launches/<slug>/README.md`:
1. One-paragraph launch summary and the core message
2. Table of deliverables: `Agent | Deliverable | File | Status`
3. Key numbers: budget, target prospects, launch date
4. Risks and open questions (merged from all agents, de-duplicated)
5. **Founder approval checklist**: every `PENDING` item from `company/approvals.md` for this launch, as `- [ ]` checkboxes

## Founder approval
Present the summary to the founder, link the package, and walk through the approval checklist. **Nothing is sent, published, deployed, or purchased until the founder approves each item** and explicitly asks for it to be done.
