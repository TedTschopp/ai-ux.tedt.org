# UX468 · Metrics dashboard

Data visualization

Group related indicators with shared filters and routes to investigate the underlying records.

[Canonical page](https://ai-ux.tedt.org/patterns/UX468/) · [JSON](https://ai-ux.tedt.org/patterns/UX468/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/cycle/?pattern=UX468)

Apply the same time window and network to every linked measure.

Weekly bike report → Saturday and Sunday → Weekend reconciled

Use Tab to reach Select weekend. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected network. Use the chart buttons or open View data table to inspect exact values.

A labeled benchmark can retain a different period if the comparison needs it.

## Portable code

[ux-trip-dashboard](https://ai-ux.tedt.org/downloads/cycle-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/cycle-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These figures are fictional. Verify units, source permissions, time windows and data quality in your own system.

## Guidance

Apply the same time window and network to every linked measure. Show the scope on the dashboard and require a current grant before revealing the supporting rows.

## The dashboard mixes time windows

**Impact.** A weekend label over a weekly total can make demand look much higher and mislead an automated planner.

**How to check.** Switch from seven days to two and compare the dates and sum in each card, query and detail view.

**Correction.** Use one immutable filter for all dependent queries. Reject results from an older filter.

**Regression test.** Select the weekend, deliver a late weekly response and verify that only Saturday and Sunday count.

**Example severity.** High

**Check for false alarms.** A labeled benchmark can retain a different period if the comparison needs it.

Trust · Autonomous agent behavior

## Summary access unlocks the underlying rows

**Impact.** A reader allowed to see an aggregate may learn a restricted travel pattern.

**How to check.** Revoke the detail grant while a breakdown is open. Inspect the response, the rendered rows and the accessibility tree.

**Correction.** Authorize each query at the service. Invalidate cached detail when the network, revision or grant changes.

**Regression test.** Use a summary-only account. Verify that the detail endpoint denies access and that no earlier rows remain.

**Example severity.** High

**Check for false alarms.** A separately authorized public aggregate can stay visible.

Security · Privacy · Consent

## Related patterns

[UX469](../UX469/index.md) · [UX471](../UX471/index.md) · [UX473](../UX473/index.md)

## Alternate terms

keep a dashboard filter and its drilldown in the same scope · Analytics · KPI Board · Web Dashboard

## Sources

[affectUI · Analytics](<https://www.affectui.com/screens/analytics>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · KPI Board](<https://www.affectui.com/blocks/kpi-board>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Metrics Dashboard](<https://www.affectui.com/blocks/metrics-dashboard>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Web Dashboard](<https://ai-interaction.com/atlas/touchpoints>) · Public — Find “Web Dashboard” in the touchpoint list.
