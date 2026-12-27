# UX470 · Composition breakdown

Data visualization

Divide a total into labeled parts and link the chart to values or a table for closer inspection.

[Canonical page](https://ai-ux.tedt.org/patterns/UX470/) · [JSON](https://ai-ux.tedt.org/patterns/UX470/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/cycle/?pattern=UX470)

Account for the complete total and give each part a name and a value.

Pass types → Check the denominator → Every trip counted

Use Tab to reach Inspect passes. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected network. Use the chart buttons or open View data table to inspect exact values.

A clearly labeled view of classified rides can use that subtotal.

## Portable code

[ux-part-breakdown](https://ai-ux.tedt.org/downloads/cycle-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/cycle-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These figures are fictional. Verify units, source permissions, time windows and data quality in your own system.

## Guidance

Account for the complete total and give each part a name and a value. Keep unclassified observations visible and flag overlaps before drawing shares.

## Missing categories quietly disappear

**Impact.** The apparent member share rises when the chart drops unclassified rides.

**How to check.** Compare the source total with the sum of the displayed categories. Inspect the labels without color.

**Correction.** Show the denominator and include an explicit unclassified row with its count. Offer the same values in text.

**Regression test.** With 1,000 rides and 880 classified, verify that 120 remain visible and the member share is 60%.

**Example severity.** High

**Check for false alarms.** A clearly labeled view of classified rides can use that subtotal.

Accessibility · Trust

## Overlapping groups are drawn as parts of a whole

**Impact.** A normalized chart conceals duplicate records and invites a false comparison.

**How to check.** Test for shared record IDs or a sum above the source total before calculating shares.

**Correction.** Require disjoint categories for a composition. Keep counts separate and flag overlap for the data owner.

**Regression test.** Introduce a duplicate and verify that the chart withholds the split while retaining the supplied counts.

**Example severity.** High

**Check for false alarms.** A multiple-choice survey may intentionally exceed 100% if each category uses its own bar.

Trust · Autonomous agent behavior

## Related patterns

[UX468](../UX468/index.md) · [UX469](../UX469/index.md)

## Alternate terms

reconcile chart segments with the full total including unknowns · Breakdown Chart · Compact Breakdown

## Sources

[affectUI · Breakdown Chart](<https://www.affectui.com/components/breakdown-chart>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Compact Breakdown](<https://www.affectui.com/components/compact-breakdown>) · Pro code — Public visual reference. Code requires Pro.
