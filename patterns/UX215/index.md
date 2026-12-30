# UX215 · Live usage meter

Progress and monitoring

Show consumed resources and remaining allowance during a run so users can intervene before costs accumulate.

[Canonical page](https://ai-ux.tedt.org/patterns/UX215/) · [JSON](https://ai-ux.tedt.org/patterns/UX215/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX215)

Keep a live meter beside work that can consume a limited resource.

Ready for an exposure → Exposure processed → Receipt counted once

Use Tab to reach Process one · 4 credits. Choose buttons with Enter or Space. Read the current value and remaining allowance in text. Confirm that Pause prevents another exposure and a duplicate receipt makes no extra announcement of consumption.

Two adjacent exposures can cost the same amount while having distinct receipt IDs.

## Portable code

[ux-credit-meter](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Keep a live meter beside work that can consume a limited resource. Include the unit, the amount left and a way to stop before the next charge.

## Redelivery consumes the same allowance twice

**Impact.** A duplicate event can make a funded job look over budget.

**How to check.** Deliver an identical usage record twice with the same account and receipt ID.

**Correction.** Reconcile unique receipts within the current account. Hold conflicting duplicates for review.

**Regression test.** Deliver one receipt twice. The used and available totals change once.

**Example severity.** Medium

**Check for false alarms.** Two adjacent exposures can cost the same amount while having distinct receipt IDs.

Autonomous agent behavior · Trust

## The next step runs through the displayed cap

**Impact.** An unattended run can exhaust an allowance before a person can stop it.

**How to check.** Start a step whose quoted cost exceeds the indicated balance and watch the dispatch counter.

**Correction.** Check the remaining balance at dispatch. Pause before a step that cannot fit and offer a smaller scope.

**Regression test.** Request five credits with four available. No job starts until the scope fits.

**Example severity.** High

**Check for false alarms.** An explicitly authorized overdraft may permit more work when its terms and limit are visible.

Autonomous agent behavior · Consent

## Related patterns

[UX217](../UX217/index.md) · [UX218](../UX218/index.md) · [UX219](../UX219/index.md)

## Alternate terms

track a live credit allowance without counting the same charge twice · Context-window and cost meter · Running Meters · Usage Meter · Token Budget

## Sources

[AI Design Guide · Context-window and cost meter](<https://www.aidesign.guide/agentic-ux-patterns/context-window-and-cost-meter>) · Public — Products include Claude Code, VS Code Copilot, Cursor.

[AI UX Playground · Running Meters](<https://aiuxplayground.com/pattern/running-meters#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Usage Meter](<https://www.affectui.com/components/usage-meter>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Token Budget](<https://www.affectui.com/components/token-budget>) · Pro code — Public visual reference. Code requires Pro.
