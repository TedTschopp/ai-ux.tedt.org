# UX216 · Upfront cost estimate

Progress and monitoring

Estimate the price or credits needed for the proposed work and offer a chance to change scope first.

[Canonical page](https://ai-ux.tedt.org/patterns/UX216/) · [JSON](https://ai-ux.tedt.org/patterns/UX216/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX216)

Show a cost estimate before an expensive action.

Choose a batch → Review estimate → Smaller quote

Use Tab to reach Get estimate. Choose buttons with Enter or Space. Change the quantity with the keyboard. Review the estimated total before reaching the confirmation control and use Escape to cancel the quote.

A fixed minimum price can make the totals equal when the minimum is shown.

## Portable code

[ux-run-quote](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Show a cost estimate before an expensive action. State the scope, unit price and uncertainties, then require a current choice before starting.

## Changing quantity leaves an old total on the action

**Impact.** A person may authorize more work than the amount they reviewed.

**How to check.** Cut a batch in half and compare the total, quantity and confirmation summary.

**Correction.** Derive the amount and confirmation summary from the same version of the selection.

**Regression test.** Reduce four exposures to two. The item count and amount both update before confirmation.

**Example severity.** Medium

**Check for false alarms.** A fixed minimum price can make the totals equal when the minimum is shown.

Consent · Trust

## A price revision inherits an earlier approval

**Impact.** An earlier choice can start a job at a rate nobody accepted.

**How to check.** Simulate a rate change between preview and launch and inspect the accepted quote identifier.

**Correction.** Bind approval to a versioned quote and show the new total when the rate changes.

**Regression test.** Raise the unit price after review. The job waits for acceptance of the new amount.

**Example severity.** High

**Check for false alarms.** A signed price guarantee can honor the original rate through its stated expiration.

Consent · Autonomous agent behavior

## Related patterns

[UX215](../UX215/index.md) · [UX218](../UX218/index.md) · [UX223](../UX223/index.md)

## Alternate terms

revise a processing quote before spending credits · Pre-Task Cost Estimate · Cost estimates · How to show AI agent costs and token usage

## Sources

[AI UX Playground · Pre-Task Cost Estimate](<https://aiuxplayground.com/pattern/pre-task-cost-estimate#evidence>) · Public — The Evidence section compares product implementations.

[The Shape of AI · Cost estimates](<https://www.shapeof.ai/patterns/cost-estimates>) · Public — The Examples section follows the pattern guidance.

[affectUI · How to show AI agent costs and token usage](<https://www.affectui.com/guides/ai-agent-costs-token-usage-ui>) · Public
