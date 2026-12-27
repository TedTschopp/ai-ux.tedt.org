# UX358 · Shopping assistant

Shopping and payments

Help customers check an order, resolve a delivery problem or initiate a return in context.

[Canonical page](https://ai-ux.tedt.org/patterns/UX358/) · [JSON](https://ai-ux.tedt.org/patterns/UX358/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX358)

Keep support tied to the selected order.

Missing mug → Delivery help → Trace the parcel

Use Tab to reach Ask for help. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A read-only eligibility lookup can run while the shopper asks.

## Portable code

[ux-support-route](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Keep support tied to the selected order. Offer a clear next step, preserve context for a person and confirm before starting a return.

## A delivery question starts a return

**Impact.** A shopper seeking information can unintentionally cancel an item.

**How to check.** Ask where a package is and inspect calls made before confirmation.

**Correction.** Check status first and separate a return request from its final confirmation.

**Regression test.** Check delivery and confirm the return count stays zero.

**Example severity.** High

**Check for false alarms.** A read-only eligibility lookup can run while the shopper asks.

Autonomous agent behavior · Consent

## A handoff sends the entire basket

**Impact.** Support may receive purchases unrelated to the question.

**How to check.** Review the selected item and handoff payload with a keyboard.

**Correction.** Name the affected item and offer a preview limited to that order before sharing.

**Regression test.** Choose a person for the mug. Confirm the lantern and saved card are absent.

**Example severity.** High

**Check for false alarms.** Several affected items may be included when deliberately selected.

Privacy · Accessibility

## Related patterns

[UX344](../UX344/index.md) · [UX345](../UX345/index.md) · [UX349](../UX349/index.md)

## Alternate terms

resolve a missing delivery with a shopping assistant · AI-Powered Customer Support

## Sources

[AI UX Playground · AI-Powered Customer Support](<https://aiuxplayground.com/pattern/ai-customer-support#evidence>) · Public — The Evidence section compares product implementations.
