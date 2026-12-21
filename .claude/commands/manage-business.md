---
description: The AI team that manages the business. Ledger handles records, Echo handles tickets, AI review, then human approval.
argument-hint: <path to records/tickets, or "expenses", "tickets", or "both">
---

Run the **Manage the Business** workflow for: **$ARGUMENTS**

RECORDS / TICKETS → AI REVIEW → HUMAN APPROVAL

1. Work out the inputs from `$ARGUMENTS`: financial records (CSV/XLSX exports, receipts lists) go to **ledger**; support tickets/customer messages go to **echo**. If nothing is given, glob the repo for likely files (`*.csv`, `*.xlsx`, `tickets*`, `inbox*`), and if still nothing, ask the founder to drop the exports into `workspace/finance/inbox/` or `workspace/support/inbox/` and stop.
2. Dispatch `ledger` and `echo` **in parallel** (one message) for whichever inputs exist:
   - ledger: "Categorize these records, summarize revenue and expenses, and flag unusual records: <paths>"
   - echo: "Organize these tickets, draft replies, write bug reports for forge, and escalate complex issues: <paths>"
3. **AI review**: read both outputs. Check Ledger's totals add up and Echo's replies don't promise anything not in `company/profile.md`. Fix or send back if not.
4. **Human approval**: show the founder net income/loss, the top flags, the ticket counts, the escalations needing their decision, and the `PENDING` approval items. If Echo wrote bug reports, offer to run `/build-product` on them.
