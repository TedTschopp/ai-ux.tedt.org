# UX434 · Invoice adjustment

Shopping and payments

Show the original invoice and its credit note together so people can reconcile line items and revised totals.

[Canonical page](https://ai-ux.tedt.org/patterns/UX434/) · [JSON](https://ai-ux.tedt.org/patterns/UX434/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX434)

Keep the original invoice visible beside the credit.

Gear invoice → Credit note for one mug → Revised balance $36

Use Tab to reach View invoice. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

An explicitly allocated account credit may span multiple invoices.

## Portable code

[ux-invoice-balance](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Keep the original invoice visible beside the credit. Match the invoice, currency and line before displaying a revised balance.

## An unrelated credit changes the balance

**Impact.** A customer may rely on the wrong outstanding amount.

**How to check.** Present a credit for a different invoice with the same total.

**Correction.** Check invoice, line, currency and amount against the original before adjusting.

**Regression test.** Use another invoice number. The $48 balance must remain intact.

**Example severity.** High

**Check for false alarms.** An explicitly allocated account credit may span multiple invoices.

Security · Trust

## The revised total erases its history

**Impact.** The shopper cannot reconcile the credit with the item that changed.

**How to check.** Read the adjustment without color and try to recover the original cost.

**Correction.** Show original lines, signed credit and revised balance in reading order.

**Regression test.** Match the $12 mug credit and confirm the original $48 and new $36 remain available.

**Example severity.** Medium

**Check for false alarms.** A compact account summary may link to a complete reconciliation.

Accessibility · Trust

## Related patterns

[UX433](../UX433/index.md) · [UX349](../UX349/index.md) · [UX358](../UX358/index.md)

## Alternate terms

match a credit note to an invoice line · Invoice & Credit Note

## Sources

[affectUI · Invoice & Credit Note](<https://www.affectui.com/blocks/invoice-credit>) · Pro code — Public visual reference. Code requires Pro.
