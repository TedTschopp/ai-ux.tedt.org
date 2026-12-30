# UX353 · Price alert

Shopping and payments

Let shoppers track an item and receive a notification when the price reaches a chosen level.

[Canonical page](https://ai-ux.tedt.org/patterns/UX353/) · [JSON](https://ai-ux.tedt.org/patterns/UX353/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX353)

Bind each alert to an item, threshold and chosen channel.

Lantern price watch → Alert at $30 or less → One alert queued

Use Tab to reach Review alert. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A requested one-time on-screen price check can show immediately.

## Portable code

[ux-price-watch](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Bind each alert to an item, threshold and chosen channel. Make cancellation effective before processing another price update.

## A price watch enrolls shoppers by default

**Impact.** Messages reach a channel the shopper did not choose.

**How to check.** Open a product or disable its watch and trace pending alerts.

**Correction.** Require an explicit channel choice and honor cancellation before delivery.

**Regression test.** Disable the watch, lower the price and verify no notification is queued.

**Example severity.** High

**Check for false alarms.** A requested one-time on-screen price check can show immediately.

Privacy · Consent

## Every discount triggers a notification

**Impact.** Repeated irrelevant messages undermine a chosen target.

**How to check.** Test prices above, at and below the chosen amount.

**Correction.** Match the watched item and currency, then compare the current amount with the inclusive threshold.

**Regression test.** Test $32 and $30 against $30. Only the latter qualifies.

**Example severity.** Medium

**Check for false alarms.** A separately selected any-drop alert can use a different trigger.

Autonomous agent behavior · Trust

## Related patterns

[UX354](../UX354/index.md) · [UX355](../UX355/index.md) · [UX357](../UX357/index.md)

## Alternate terms

opt in to a price drop reminder · Price Drop Alerts

## Sources

[AI UX Playground · Price Drop Alerts](<https://aiuxplayground.com/pattern/price-drop-alerts#evidence>) · Public — The Evidence section compares product implementations.
