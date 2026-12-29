# UX433 · Billing schedule

Shopping and payments

Show upcoming charges and billing dates so customers can see what they will owe and when.

[Canonical page](https://ai-ux.tedt.org/patterns/UX433/) · [JSON](https://ai-ux.tedt.org/patterns/UX433/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX433)

List upcoming charges with dates and amounts.

Guide trial → Billing calendar → Next charge on May 1

Use Tab to reach Open schedule. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

An offer with no automatic billing needs no debit date.

## Portable code

[ux-billing-dates](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

List upcoming charges with dates and amounts. Distinguish a trial, a scheduled debit and an effective cancellation.

## The trial obscures the first charge

**Impact.** A shopper can miss when the paid period starts.

**How to check.** Read the renewal schedule before accepting a trial.

**Correction.** Show the trial end, first debit and next scheduled amount before enrollment.

**Regression test.** Check the free period and confirm May 1 is the first paid date.

**Example severity.** High

**Check for false alarms.** An offer with no automatic billing needs no debit date.

Consent · Trust

## Cancellation leaves ghost charges

**Impact.** A stale schedule can make people believe a canceled plan will renew.

**How to check.** Apply an effective cancellation and inspect the announced upcoming charges.

**Correction.** Filter scheduled charges by the effective date, retain history and announce the new count.

**Regression test.** Cancel before the first renewal and verify zero upcoming charges.

**Example severity.** High

**Check for false alarms.** A final already-incurred balance may still be due if identified.

Autonomous agent behavior · Accessibility

## Related patterns

[UX432](../UX432/index.md) · [UX434](../UX434/index.md) · [UX353](../UX353/index.md)

## Alternate terms

locate the next renewal after a trial · Settings / Billing

## Sources

[affectUI · Billing Schedule](<https://www.affectui.com/components/billing-schedule>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Settings / Billing](<https://www.affectui.com/screens/settings-subscription>) · Pro code — Public visual reference. Code requires Pro.
