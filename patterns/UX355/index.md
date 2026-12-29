# UX355 · Stock forecast

Shopping and payments

Show likely availability or replenishment timing and distinguish a forecast from current stock.

[Canonical page](https://ai-ux.tedt.org/patterns/UX355/) · [JSON](https://ai-ux.tedt.org/patterns/UX355/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX355)

Separate confirmed inventory from a forecast.

Water filter → Shelf and forecast → No stock today

Use Tab to reach See supply. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A labeled preorder may accept an order for future delivery.

## Portable code

[ux-supply-status](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Separate confirmed inventory from a forecast. Show the observation time and qualify any predicted arrival.

## Predictions are treated as inventory

**Impact.** A shopper can commit to an item unavailable before departure.

**How to check.** Compare displayed stock against current inventory and forecast records.

**Correction.** Separate forecast copy from current stock and gate pickup on a current count.

**Regression test.** Set stock to zero with a positive forecast. Verify pickup is unavailable.

**Example severity.** High

**Check for false alarms.** A labeled preorder may accept an order for future delivery.

Autonomous agent behavior · Trust

## An estimate has no date or qualifier

**Impact.** People can read an old prediction as a firm promise.

**How to check.** Read the stock label without badges and check its timestamp.

**Correction.** Include the check time, prediction window and uncertainty in text.

**Regression test.** Hide the forecast and confirm the interface still explains current availability.

**Example severity.** Medium

**Check for false alarms.** An undated message is acceptable when it simply says availability is unknown.

Accessibility · Trust

## Related patterns

[UX353](../UX353/index.md) · [UX354](../UX354/index.md) · [UX358](../UX358/index.md)

## Alternate terms

tell stock from a restock estimate · Inventory Prediction · Forecast

## Sources

[AI UX Playground · Inventory Prediction](<https://aiuxplayground.com/pattern/inventory-prediction#evidence>) · Public — The Evidence section compares product implementations.

[AI Interaction Atlas · Forecast](<https://ai-interaction.com/atlas/task/task_forecast>) · Public — See the example and design guidance for this action.
