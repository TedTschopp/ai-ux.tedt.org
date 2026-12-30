# UX349 · Purchase activity log

Shopping and payments

List what an agent has ordered, what needs approval and the current status of each purchase.

[Canonical page](https://ai-ux.tedt.org/patterns/UX349/) · [JSON](https://ai-ux.tedt.org/patterns/UX349/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX349)

Keep one timeline per order and identify the requester.

Trip activity → Order history → Activity reconciled

Use Tab to reach Open activity. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A list of requests can include pending items when clearly marked.

## Portable code

[ux-order-ledger](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Keep one timeline per order and identify the requester. Retain pending requests and reconcile receipts by order and revision.

## A request is logged as a purchase

**Impact.** The shopper may assume a pending item has already shipped.

**How to check.** Compare actor and status against each order receipt.

**Correction.** Distinguish requested, confirmed and delivered states with their actor and evidence.

**Regression test.** Keep one request pending. Verify it is excluded from completed orders.

**Example severity.** High

**Check for false alarms.** A list of requests can include pending items when clearly marked.

Autonomous agent behavior · Trust

## Old updates overwrite the latest receipt

**Impact.** A duplicate event can reverse a delivery or conceal an outstanding request.

**How to check.** Replay an older event after a confirmed delivery.

**Correction.** Reconcile by account, order and monotonically increasing revision. Keep the latest confirmed status.

**Regression test.** Replay revision one after revision two and confirm delivery remains visible.

**Example severity.** High

**Check for false alarms.** A separate chronological audit trail may display older facts with dates.

Security · Trust

## Related patterns

[UX343](../UX343/index.md) · [UX346](../UX346/index.md) · [UX358](../UX358/index.md)

## Alternate terms

distinguish a pending order from a receipt · Activity Log

## Sources

[AI UX Playground · Activity Log](<https://aiuxplayground.com/pattern/activity-log#evidence>) · Public — The Evidence section compares product implementations.
