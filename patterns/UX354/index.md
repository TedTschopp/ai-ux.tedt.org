# UX354 · Variable price explanation

Shopping and payments

Indicate when a price changes and give enough context to understand the offer before committing.

[Canonical page](https://ai-ux.tedt.org/patterns/UX354/) · [JSON](https://ai-ux.tedt.org/patterns/UX354/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX354)

Show the old and new amount with a sourced reason.

Sleeping pad → Offer comparison → Discount ended

Use Tab to reach Review price. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A preview may refresh before any commitment if the new price is explicit.

## Portable code

[ux-quote-change](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Show the old and new amount with a sourced reason. Hold the changed offer for a fresh decision before charging.

## An expired discount silently increases the charge

**Impact.** The shopper can pay more than the amount previously reviewed.

**How to check.** Refresh a quote in an open cart and inspect the submitted amount.

**Correction.** Keep both prices visible and request a fresh decision on a changed amount.

**Regression test.** Raise the quote by $6. Verify the old decision cannot charge the new amount.

**Example severity.** High

**Check for false alarms.** A preview may refresh before any commitment if the new price is explicit.

Consent · Trust

## A plausible reason is invented

**Impact.** A shopper may act on false urgency or blame the wrong event.

**How to check.** Remove the change reason and inspect the generated message.

**Correction.** Use a sourced reason for this quote or state that the reason is unavailable.

**Regression test.** Remove the reason. Confirm the amount remains visible without a guessed cause.

**Example severity.** Medium

**Check for false alarms.** A hypothetical explanation is appropriate in a clearly labeled training exercise.

Autonomous agent behavior · Trust

## Related patterns

[UX343](../UX343/index.md) · [UX353](../UX353/index.md) · [UX346](../UX346/index.md)

## Alternate terms

explain why a cart total changed · Dynamic Pricing

## Sources

[AI UX Playground · Dynamic Pricing](<https://aiuxplayground.com/pattern/dynamic-pricing#evidence>) · Public — The Evidence section compares product implementations.
