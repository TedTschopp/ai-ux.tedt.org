# UX469 · Metric card

Data visualization

Display one important number with units, comparison and a small trend when it aids interpretation.

[Canonical page](https://ai-ux.tedt.org/patterns/UX469/) · [JSON](https://ai-ux.tedt.org/patterns/UX469/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/cycle/?pattern=UX469)

Label one measure with its unit and comparison period.

Trips this week → Find the baseline → Prior week used

Use Tab to reach Compare weeks. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected network. Use the chart buttons or open View data table to inspect exact values.

A share of today’s total can use the current value when it is labeled as a share.

## Portable code

[ux-metric-change](https://ai-ux.tedt.org/downloads/cycle-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/cycle-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These figures are fictional. Verify units, source permissions, time windows and data quality in your own system.

## Guidance

Label one measure with its unit and comparison period. Show the absolute change when a percentage has no valid baseline.

## The current value becomes the denominator

**Impact.** The displayed rate understates growth and exaggerates decline.

**How to check.** Recalculate a known change with a nonzero starting value. Check the accessible label as well as the card.

**Correction.** Divide the difference by the previous value, label the period and retain a signed count.

**Regression test.** Move from 800 to 1,000 trips. The increase must read 200 trips and 25%.

**Example severity.** High

**Check for false alarms.** A share of today’s total can use the current value when it is labeled as a share.

Trust · Accessibility

## A partial or empty baseline produces a confident rate

**Impact.** An agent may act on a growth claim that the available observations cannot support.

**How to check.** Check the period length, units, missing values and the zero case before accepting a percentage.

**Correction.** Compare equivalent windows only. For zero show an absolute difference, and for incomplete data explain the missing comparison.

**Regression test.** Try zero, missing history and a three-day baseline against a full week. Check that no percentage reaches a tooltip, summary or export.

**Example severity.** High

**Check for false alarms.** Two matching partial periods can be compared if both display the cutoff.

Autonomous agent behavior · Trust

## Related patterns

[UX468](../UX468/index.md) · [UX471](../UX471/index.md)

## Alternate terms

compare a metric to a matching period when the baseline is zero · Stat Card · KPI Chart

## Sources

[affectUI · Stat Card](<https://www.affectui.com/components/stat-card>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · KPI Chart](<https://www.affectui.com/components/kpi-chart>) · Pro code — Public visual reference. Code requires Pro.
