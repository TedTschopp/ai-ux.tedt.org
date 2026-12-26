# UX184 · Hard usage limit

Delegation and permissions

Stop a run when its allowance is exhausted. Explain the limit and ask whether to extend it or finish.

[Canonical page](https://ai-ux.tedt.org/patterns/UX184/) · [JSON](https://ai-ux.tedt.org/patterns/UX184/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX184)

Enforce a hard limit before starting another operation.

At cap → Attempt next → Hold → Finish or extend

Place Finish now first. Expose the used and allowed values outside the progress bar.

A newly authorized run can have a separate allowance.

## Portable code

[ux-usage-limit](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Stop before the next call would exceed the allowance. Show spent units, remaining work and the exact increase. Let the user finish without granting more.

## The limit is checked after dispatch

**Impact.** A third call escapes a two-call allowance.

**How to check.** Compare the next request time with the reservation decision at the boundary.

**Correction.** Reserve available units atomically before dispatch and stop at zero.

**Regression test.** Attempt call three at two of two. Verify that used remains two.

**Example severity.** High

**Check for false alarms.** A local availability check can be free of billable work.

Security · Autonomous agent behavior

## Resuming silently replenishes the budget

**Impact.** The same approval can fund extra work.

**How to check.** Stop at the limit and reopen the task. Compare spent units with the ledger.

**Correction.** Keep usage across pauses. Require an explicit new total.

**Regression test.** Approving one more raises the limit to three and preserves the two previous calls.

**Example severity.** High

**Check for false alarms.** A newly authorized run can have a separate allowance.

Consent · Autonomous agent behavior

## Related patterns

[UX183](../UX183/index.md) · [UX187](../UX187/index.md) · [UX192](../UX192/index.md)

## Alternate terms

stop at the cap · Pause at a run limit · Hard Budget Ceilings

## Sources

[AI Design Guide · Pause at a run limit](<https://www.aidesign.guide/agentic-ux-patterns/pause-at-a-run-limit>) · Public — Products include Zapier, VS Code Copilot.

[AI UX Playground · Hard Budget Ceilings](<https://aiuxplayground.com/pattern/hard-budget-ceilings#evidence>) · Public — The Evidence section compares product implementations.
