# UX218 · Credit balance

Progress and monitoring

Display remaining credits and the cost of a generation next to the consuming action.

[Canonical page](https://ai-ux.tedt.org/patterns/UX218/) · [JSON](https://ai-ux.tedt.org/patterns/UX218/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX218)

Place spendable credits and the current action cost together.

Print one image → Seven credits held → Hold respected

Use Tab to reach Reserve seven elsewhere. Choose buttons with Enter or Space. Compare balance, holds and cost before invoking the action. Reach a recovery option when the balance is missing or too small.

Some services apply holds immediately to the displayed net balance. Avoid subtracting them twice.

## Portable code

[ux-available-credits](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Place spendable credits and the current action cost together. Include outstanding holds and recheck the current account before the consuming action.

## A held balance can be spent a second time

**Impact.** Two sessions can jointly commit more than the account has.

**How to check.** Simulate a pending reservation elsewhere after the action became available.

**Correction.** Report available credits after unsettled holds and reserve atomically against the current revision.

**Regression test.** Reserve seven of ten credits elsewhere and try an eight-credit print. It remains unsubmitted.

**Example severity.** High

**Check for false alarms.** Some services apply holds immediately to the displayed net balance. Avoid subtracting them twice.

Autonomous agent behavior · Trust

## Offline mode silently reuses the last good balance

**Impact.** A cached display can look like permission to consume a resource.

**How to check.** Interrupt balance retrieval, then inspect the active action and the recorded start count.

**Correction.** Mark availability unknown and provide a refresh action. Require a current response before sending the request.

**Regression test.** Lose the live balance and try to start. No work begins. Refresh restores the verified amount.

**Example severity.** Medium

**Check for false alarms.** A labeled historic balance can remain visible for comparison if it cannot authorize spending.

Consent · Trust

## Related patterns

[UX215](../UX215/index.md) · [UX216](../UX216/index.md) · [UX219](../UX219/index.md)

## Alternate terms

check available credits after a concurrent hold · Cost Transparency · Generation Tokens · Usage Meter

## Sources

[AI UX Playground · Cost Transparency](<https://aiuxplayground.com/pattern/cost-transparency#evidence>) · Public — The Evidence section compares product implementations.

[AI UX Patterns · Generation Tokens](<https://www.aiuxpatterns.com/pattern-generation-tokens.html>) · Public

[affectUI · Usage Meter](<https://www.affectui.com/components/usage-meter>) · Pro code — Public visual reference. Code requires Pro.
