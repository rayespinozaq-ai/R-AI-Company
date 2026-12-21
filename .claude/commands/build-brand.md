---
description: The AI team that builds the brand. Nova plans and writes, Pixel designs, then review.
argument-hint: <campaign or goal, e.g. "spring promo for Instagram and LinkedIn">
---

Run the **Build the Brand** workflow for: **$ARGUMENTS**

IDEA → COPY → DESIGN → REVIEW

1. If `$ARGUMENTS` is empty, ask the founder what the campaign or goal is and stop.
2. **Idea + Copy**: dispatch the `nova` agent: "Plan a campaign for: $ARGUMENTS. Build the content calendar, write all copy drafts, and write visual briefs for pixel."
3. **Design**: when Nova returns, dispatch the `pixel` agent with Nova's copy file path: "Create the visual assets for every visual brief in this file, following company/brand.md. If brand.md is mostly TODO, make a brand moodboard first."
4. **Brand check**: dispatch `pixel` again only if the first pass reported open brand issues; otherwise skip.
5. **Review**: show the founder the core message, the calendar (as a table), 2–3 sample posts with their asset paths, and the `PENDING` items in `company/approvals.md`. Ask what to approve or change. **Do not publish or schedule anything** without explicit approval and a request to do it.
