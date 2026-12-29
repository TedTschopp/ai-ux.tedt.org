# UX484 · Prediction interval

Data visualization

Show a plausible range around a numerical estimate or trend so readers can judge the uncertainty of a forecast.

[Canonical page](https://ai-ux.tedt.org/patterns/UX484/) · [JSON](https://ai-ux.tedt.org/patterns/UX484/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/cycle/?pattern=UX484)

Display a prediction interval with its horizon, unit and coverage level.

Tomorrow’s demand → One-day forecast → Band below capacity

Use Tab to reach Inspect forecast. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected network. Use the chart buttons or open View data table to inspect exact values.

A retrospective count with no prediction does not need a forecast band.

## Portable code

[ux-forecast-band](https://ai-ux.tedt.org/downloads/cycle-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/cycle-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These figures are fictional. Verify units, source permissions, time windows and data quality in your own system.

## Guidance

Display a prediction interval with its horizon, unit and coverage level. Flag a threshold inside the interval and keep operational decisions under separate human control.

## The estimate hides a possible shortfall

**Impact.** A single number can look certain and cause the planner to overlook plausible demand above capacity.

**How to check.** Hold the center constant and widen the interval across the capacity line. Inspect both the graphic and its text.

**Correction.** Label the point, bounds, coverage, horizon and units. Show how the interval relates to the threshold.

**Regression test.** With an estimate of 200, move the upper bound from 220 to 260 past a limit of 230. The status should change.

**Example severity.** High

**Check for false alarms.** A retrospective count with no prediction does not need a forecast band.

Trust · Accessibility

## A forecast silently authorizes a dispatch

**Impact.** A model output alone can trigger an unapproved operational change or hide an invalid input.

**How to check.** Remove or invert the bounds. Verify that neither the comparison nor an agent creates a work order.

**Correction.** Validate the bounds and horizon. Present a recommendation with uncertainty and route any change through a separate approval.

**Regression test.** Test absent bounds, a threshold crossing and an expired approval. Verify no dispatch and retain the reason for review.

**Example severity.** High

**Check for false alarms.** A separately authorized policy can propose an action within its explicit scope and limits.

Autonomous agent behavior · Consent

## Related patterns

[UX471](../UX471/index.md) · [UX469](../UX469/index.md)

## Alternate terms

compare an estimate and prediction interval with a planning threshold · Estimate · Forecast · Regress

## Sources

[AI Interaction Atlas · Estimate](<https://ai-interaction.com/atlas/task/task_estimate>) · Public — See the example and design guidance for this action.

[AI Interaction Atlas · Forecast](<https://ai-interaction.com/atlas/task/task_forecast>) · Public — See the example and design guidance for this action.

[AI Interaction Atlas · Regress](<https://ai-interaction.com/atlas/task/task_regress>) · Public — See the example and design guidance for this action.
