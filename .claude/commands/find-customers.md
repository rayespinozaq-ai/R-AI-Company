---
description: The AI team that finds customers. Scout researches, Hunter qualifies and drafts outreach, then human review.
argument-hint: <market, niche, or location, e.g. "roofing companies in Dallas">
---

Run the **Find Customers** workflow for: **$ARGUMENTS**

RESEARCH → QUALIFY → DRAFT → HUMAN REVIEW (required before sending)

1. If `$ARGUMENTS` is empty, ask the founder which market/niche/location to target and stop.
2. **Research**: dispatch the `scout` agent: "Find 10–20 businesses matching our ICP in: $ARGUMENTS. Research their needs and summarize opportunities. Save to workspace/research/."
3. When Scout returns, **Qualify + Draft**: dispatch the `hunter` agent with Scout's file path: "Qualify these prospects, draft first-touch emails and 2 follow-ups for HOT/WARM prospects, and add each sequence to company/approvals.md as PENDING."
4. **Human review**: show the founder:
   - The top prospects (company, why they fit, score)
   - One sample email in full
   - Links to both files
   - The `PENDING` items in `company/approvals.md`
   Then ask which sequences to approve, change, or drop. **Do not send anything.** Only after explicit approval, and only if the founder asks you to, use a connected email tool to create drafts or send.
