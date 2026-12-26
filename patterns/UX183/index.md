# UX183 · Action budget

Delegation and permissions

Set a limit on cost, time or tool calls for autonomous work before the agent has to ask again.

[Canonical page](https://ai-ux.tedt.org/patterns/UX183/) · [JSON](https://ai-ux.tedt.org/patterns/UX183/index.json) · Release 0.10.0+226b202a8420

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX183)

Set the allowance and unit before autonomous work.

Estimate → Set allowance → Select calls → Run or cancel

Expose each allowance as a pressed button. Announce the limit and used count as text.

A shared quota may be explicitly scoped to a team and period.

## Portable code

[ux-action-budget](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

State the unit, scope and expected cost. Bind the chosen allowance to a specific run and reserve the next unit before dispatch.

## A budget lacks a unit

**Impact.** Someone can mistake a call cap for a photo count or a monetary amount.

**How to check.** Compare the picker labels, consumption counter and requested operation size.

**Correction.** State the cost per operation and label the allowance in the same unit.

**Regression test.** Verify that each selected allowance announces calls before starting.

**Example severity.** Medium

**Check for false alarms.** A clearly labeled fixed one-call-per-photo tool may use a photo count.

Accessibility · Trust

## An allowance follows the wrong run

**Impact.** A new task can spend an earlier task’s allocation.

**How to check.** Switch albums after setting an allowance and inspect the next request.

**Correction.** Bind the reservation to the approved run and reject an unknown budget.

**Regression test.** Set two calls on Coast. Hills still needs its own decision.

**Example severity.** High

**Check for false alarms.** A shared quota may be explicitly scoped to a team and period.

Security · Consent · Autonomous agent behavior

## Related patterns

[UX171](../UX171/index.md) · [UX184](../UX184/index.md) · [UX192](../UX192/index.md)

## Alternate terms

set a call allowance · Pause at a run limit · Autonomy Budgets

## Sources

[AI Design Guide · Pause at a run limit](<https://www.aidesign.guide/agentic-ux-patterns/pause-at-a-run-limit>) · Public — Products include Zapier, VS Code Copilot.

[AI UX Playground · Autonomy Budgets](<https://aiuxplayground.com/pattern/autonomy-budgets#evidence>) · Public — The Evidence section compares product implementations.
