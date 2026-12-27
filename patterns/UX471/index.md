# UX471 · Trend chart

Data visualization

Show how a measure changes over time and let readers inspect a particular point.

[Canonical page](https://ai-ux.tedt.org/patterns/UX471/) · [JSON](https://ai-ux.tedt.org/patterns/UX471/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/cycle/?pattern=UX471)

Break the line at missing observations and plot measured zero at the baseline.

Trips by day → Wednesday selected → Wednesday measured

Use Tab to reach Inspect Wednesday. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected network. Use the chart buttons or open View data table to inspect exact values.

Explicit estimates may bridge gaps with a distinct mark and method label.

## Portable code

[ux-daily-trend](https://ai-ux.tedt.org/downloads/cycle-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/cycle-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These figures are fictional. Verify units, source permissions, time windows and data quality in your own system.

## Guidance

Break the line at missing observations and plot measured zero at the baseline. Let a reader inspect each point using touch, keyboard or a table.

## A missing reading draws a false crash

**Impact.** A reader or monitoring agent may treat a failed feed as a real drop in trips.

**How to check.** Remove one sample, then supply a true zero at the same time. Compare plotted points and exported values.

**Correction.** Represent unknowns separately. Break the path and keep zero for observed counts.

**Regression test.** Test 120, missing, 160 and then 120, zero, 160. Only the second line should reach the baseline.

**Example severity.** High

**Check for false alarms.** Explicit estimates may bridge gaps with a distinct mark and method label.

Autonomous agent behavior · Trust

## Only a hovering pointer can inspect the series

**Impact.** A keyboard or touch user cannot obtain the exact date and value behind the line.

**How to check.** Use Tab and a touch screen without a mouse. Check the reading and the table for each day.

**Correction.** Provide labeled point controls with visible focus, a text readout and an ordered data table.

**Regression test.** Reach Wednesday by keyboard and touch. Confirm the same value and missing status in both modes.

**Example severity.** High

**Check for false alarms.** A decorative sparkline can rely on equivalent nearby data.

Accessibility

## Related patterns

[UX468](../UX468/index.md) · [UX469](../UX469/index.md) · [UX484](../UX484/index.md)

## Alternate terms

show a missing observation as a gap in a trend line · KPI Chart

## Sources

[affectUI · Trend Chart](<https://www.affectui.com/components/trend-chart>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · KPI Chart](<https://www.affectui.com/components/kpi-chart>) · Pro code — Public visual reference. Code requires Pro.
