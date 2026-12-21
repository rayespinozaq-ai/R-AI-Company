---
description: The AI team that builds the product. Atlas plans, Forge builds and tests, then review.
argument-hint: <feature, product, or bug, e.g. "a landing page with a waitlist form">
---

Run the **Build the Product** workflow for: **$ARGUMENTS**

PLAN → BUILD → TEST → REVIEW

1. If `$ARGUMENTS` is empty, ask the founder what to build or fix and stop.
2. **Plan**: dispatch the `atlas` agent: "Break down this product work into tasks with acceptance criteria and milestones: $ARGUMENTS."
3. **Build + Test**: dispatch the `forge` agent with Atlas's plan path: "Build and test the tasks owned by forge in this plan. Run the tests and write BUILD_NOTES.md." If the plan includes design or copy tasks, dispatch `pixel` / `nova` **in parallel** with Forge (same message).
4. **Verify**: read Forge's BUILD_NOTES.md. If any test failed or wasn't run, send Forge back once to fix it.
5. **Review**: tell the founder what was built, how to run/see it, the test results, and any approvals needed (deploy, domain, paid services). Do not deploy without explicit approval.
