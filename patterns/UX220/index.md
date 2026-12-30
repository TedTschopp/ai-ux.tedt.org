# UX220 · Resource dashboard

Progress and monitoring

Show trends in consumption, cost and throughput with filters for time, project or model.

[Canonical page](https://ai-ux.tedt.org/patterns/UX220/) · [JSON](https://ai-ux.tedt.org/patterns/UX220/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX220)

Use a resource dashboard to compare demand and output over consistent periods.

Observatory usage → Scoped totals → Previous reply ignored

Use Tab to reach Show only Ridge. Choose buttons with Enter or Space. Choose the filter using the keyboard. Confirm each time bucket has a text value and older results cannot move focus or replace current totals.

An authorized comparison can include another team if its scope is explicitly labeled.

## Portable code

[ux-resource-trends](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Use a resource dashboard to compare demand and output over consistent periods. Give every total, chart and table the same filters and generation date.

## The summary includes another telescope after filtering

**Impact.** A scoped chart can lead to the wrong conclusion about efficiency and may disclose unrelated totals.

**How to check.** Select one of two instruments with different totals and reconcile the chart, count and summary.

**Correction.** Derive charts, counts and totals from one authorized filtered dataset. Label any independent benchmark.

**Regression test.** Filter to Ridge. Its hourly values add to the summary and the image count excludes Hill.

**Example severity.** Medium

**Check for false alarms.** An authorized comparison can include another team if its scope is explicitly labeled.

Trust · Privacy

## A slow response replaces the newer selection

**Impact.** The active filter can describe one project while the display shows another.

**How to check.** Return a previous request after the selected instrument has finished loading.

**Correction.** Match request scope and revision before painting data. Keep the most recent confirmed filter visible.

**Regression test.** Receive the all-instrument result last. The scoped chart and title remain paired.

**Example severity.** Medium

**Check for false alarms.** An earlier response may populate a properly isolated cache without changing the current view.

Autonomous agent behavior · Trust

## Related patterns

[UX217](../UX217/index.md) · [UX221](../UX221/index.md) · [UX223](../UX223/index.md)

## Alternate terms

keep a usage chart and its throughput in the same scope · Resource Usage Dashboard · Agent / Usage · Metering Chart · Model Usage · How to show AI agent costs and token usage

## Sources

[AI UX Playground · Resource Usage Dashboard](<https://aiuxplayground.com/pattern/resource-usage-dashboard#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Agent / Usage](<https://www.affectui.com/screens/agent-usage>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Metering Chart](<https://www.affectui.com/components/metering-chart>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Model Usage](<https://www.affectui.com/components/model-usage>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · How to show AI agent costs and token usage](<https://www.affectui.com/guides/ai-agent-costs-token-usage-ui>) · Public
