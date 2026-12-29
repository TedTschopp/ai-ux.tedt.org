# UX472 · Regional comparison map

Data visualization

Use geographic areas to compare a measure across locations with a clear key and selectable regions.

[Canonical page](https://ai-ux.tedt.org/patterns/UX472/) · [JSON](https://ai-ux.tedt.org/patterns/UX472/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/cycle/?pattern=UX472)

Compare districts with a common denominator and a labeled key.

Network map → Choose a district → Rate leader found

Use Tab to reach Inspect districts. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected network. Use the chart buttons or open View data table to inspect exact values.

Raw totals are useful for questions about total workload.

## Portable code

[ux-district-rates](https://ai-ux.tedt.org/downloads/cycle-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/cycle-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These figures are fictional. Verify units, source permissions, time windows and data quality in your own system.

## Guidance

Compare districts with a common denominator and a labeled key. Give each region a keyboard path and keep suppressed values out of every representation.

## A map ranks unlike districts by volume

**Impact.** The largest network looks busiest even when a smaller district serves more trips per dock.

**How to check.** Check whether the question asks about demand per dock. Compare counts and denominators for two differently sized regions.

**Correction.** Use matching denominators, name the unit in the key and provide the same values in a selectable list.

**Regression test.** Compare 500 trips at 100 docks with 110 at 10. Mill should rank ahead of Quay per dock.

**Example severity.** High

**Check for false alarms.** Raw totals are useful for questions about total workload.

Trust · Accessibility

## A hidden region leaks its count through another view

**Impact.** A muted shape may still reveal a sensitive count in a tooltip, table or exported label.

**How to check.** Check the authorized payload, map label, detail view and table after access changes. Test whether a total reveals the remainder.

**Correction.** Suppress at the service before rendering and avoid complementary totals. Show a text reason with no numeric value.

**Regression test.** Disable access to Mill. Confirm that its rate and counts disappear from the model, text, chart and rankings.

**Example severity.** High

**Check for false alarms.** Explicitly approved coarser statistics may be shown when suppressed values cannot be recovered.

Privacy · Security

## Related patterns

[UX469](../UX469/index.md) · [UX470](../UX470/index.md)

## Alternate terms

compare district rates using a denominator and a map key · AI Search / Regions

## Sources

[affectUI · AI Search / Regions](<https://www.affectui.com/screens/brand-regions>) · Pro code — Public visual reference. Code requires Pro.
