# UX344 · Cross-store cart

Shopping and payments

Collect products from multiple sellers in a shared basket while retaining each seller’s delivery and return terms.

[Canonical page](https://ai-ux.tedt.org/patterns/UX344/) · [JSON](https://ai-ux.tedt.org/patterns/UX344/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX344)

Group items by seller.

Two-store basket → Delivery and returns → Both arrive in time

Use Tab to reach Open basket. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A single dispatch contract may genuinely cover all sellers.

## Portable code

[ux-seller-basket](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Group items by seller. Preserve each delivery promise, return window and shipping fee when the basket changes.

## Shipping terms are flattened

**Impact.** One deadline can conceal a late item that misses the trip.

**How to check.** Compare a mixed basket with each seller’s own promise.

**Correction.** Group items under seller names with separate delivery and return text.

**Regression test.** Delay one item and verify the other delivery date stays put.

**Example severity.** Medium

**Check for false alarms.** A single dispatch contract may genuinely cover all sellers.

Trust · Accessibility

## Removed items leave shipping behind

**Impact.** A shopper may agree to pay a fee for an empty parcel.

**How to check.** Remove the last item from one store and inspect the payable total.

**Correction.** Recompute fees from active sellers and show a revised total before payment.

**Regression test.** Remove the mug and verify that both its price and shipping disappear.

**Example severity.** High

**Check for false alarms.** A separately agreed service may remain payable if it is itemized.

Consent · Trust

## Related patterns

[UX345](../UX345/index.md) · [UX350](../UX350/index.md) · [UX354](../UX354/index.md)

## Alternate terms

compare seller delivery and returns · Universal Cart

## Sources

[AI UX Playground · Universal Cart](<https://aiuxplayground.com/pattern/universal-cart#evidence>) · Public — The Evidence section compares product implementations.
