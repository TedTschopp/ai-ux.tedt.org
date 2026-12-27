# UX432 · Plan comparison

Shopping and payments

Present service levels using aligned prices, usage limits and feature descriptions so tradeoffs are visible.

[Canonical page](https://ai-ux.tedt.org/patterns/UX432/) · [JSON](https://ai-ux.tedt.org/patterns/UX432/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX432)

Put price, billing interval, usage limits and included features on the same basis.

Trail map plans → Cost and trip limits → Explorer covers three

Use Tab to reach See map plans. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

Monthly equivalents are useful when the commitment is equally clear.

## Portable code

[ux-plan-break-even](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Put price, billing interval, usage limits and included features on the same basis. Distinguish a monthly equivalent from the amount due today.

## The equivalent monthly rate hides prepayment

**Impact.** Shoppers may choose a plan whose first debit exceeds their budget.

**How to check.** Compare advertised amounts with the due-today amount for each interval.

**Correction.** Show the actual upfront amount, interval and monthly equivalent together.

**Regression test.** Set a $20 budget and verify the $48 annual option is excluded.

**Example severity.** High

**Check for false alarms.** Monthly equivalents are useful when the commitment is equally clear.

Trust · Consent

## Limits appear only behind icons

**Impact.** A shopper can miss a usage cap or compare different time periods.

**How to check.** Read the plan cards linearly without tooltips.

**Correction.** Give each plan the same labeled features, trip units and time window.

**Regression test.** Check three trips versus one and confirm the monthly limit affects eligibility.

**Example severity.** Medium

**Check for false alarms.** An icon can supplement an already visible label.

Accessibility · Trust

## Related patterns

[UX433](../UX433/index.md) · [UX434](../UX434/index.md) · [UX354](../UX354/index.md)

## Alternate terms

compare monthly fees and trip limits · Pricing Plans

## Sources

[affectUI · Pricing Plans](<https://www.affectui.com/blocks/pricing-plans>) · Pro code — Public visual reference. Code requires Pro.
