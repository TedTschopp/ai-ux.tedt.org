# UX357 · Personalized checkout

Shopping and payments

Prefill relevant payment, address and delivery preferences while keeping each choice reviewable.

[Canonical page](https://ai-ux.tedt.org/patterns/UX357/) · [JSON](https://ai-ux.tedt.org/patterns/UX357/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX357)

Let shoppers inspect and change masked defaults before submitting.

Saved preferences → Check delivery details → Cart preferences saved

Use Tab to reach Show preferences. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A deliberately shared address book may contain authorized household addresses.

## Portable code

[ux-checkout-review](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Let shoppers inspect and change masked defaults before submitting. Require a fresh review when the account or destination changes.

## Saved details cross accounts

**Impact.** One shopper sees someone else’s payment or delivery information.

**How to check.** Change accounts with a cart open and inspect both panels and accessible names.

**Correction.** Clear stale preferences before rendering another account and mask private details.

**Regression test.** Switch accounts before a delayed prefill returns. Confirm no previous values appear.

**Example severity.** High

**Check for false alarms.** A deliberately shared address book may contain authorized household addresses.

Privacy · Security

## Prefill submits the order

**Impact.** Accepting an address can trigger a charge without a clear decision.

**How to check.** Change the pickup option by keyboard and trace order calls.

**Correction.** Separate editable defaults from the final order action and label each choice.

**Regression test.** Save pickup and verify no order is placed and the card stays editable.

**Example severity.** High

**Check for false alarms.** Saving a draft automatically is reasonable when it has no purchasing effect.

Consent · Accessibility

## Related patterns

[UX343](../UX343/index.md) · [UX345](../UX345/index.md) · [UX346](../UX346/index.md)

## Alternate terms

review saved pickup and payment choices

## Sources

[AI UX Playground · Personalized Checkout](<https://aiuxplayground.com/pattern/personalized-checkout#evidence>) · Public — The Evidence section compares product implementations.
