# Data visualization controls

Use the host’s existing chart components and styles first. Import just the functions you need from `state.js` for validation and presentation. To add a missing control, import `controls.js` once and set the custom element’s `model` property. Serve this directory on localhost to try `example.html`.

| ID | Element | Function | What to check |
| --- | --- | --- | --- |
| UX468 | `ux-trip-dashboard` | `dashboard` | Apply the same time window and network to every linked measure. |
| UX469 | `ux-metric-change` | `metricChange` | Label one measure with its unit and comparison period. |
| UX470 | `ux-part-breakdown` | `breakdown` | Account for the complete total and give each part a name and a value. |
| UX471 | `ux-daily-trend` | `trend` | Break the line at missing observations and plot measured zero at the baseline. |
| UX472 | `ux-district-rates` | `districtRates` | Compare districts with a common denominator and a labeled key. |
| UX473 | `ux-event-sequence` | `eventSequence` | Sort by when events happened, display the time zone and preserve identity across retries. |
| UX484 | `ux-forecast-band` | `forecast` | Display a prediction interval with its horizon, unit and coverage level. |

## Example

```js
import './controls.js'
import {trend, createCycle} from './state.js'

const ui = document.createElement('ux-daily-trend')
const controller = createCycle('UX471')
const rows = trend([{label:'Mon',value:8},{label:'Tue',value:null},{label:'Wed',value:0}])
ui.model = controller.present('report-4', {
  title:'Travel this week',
  chart:{kind:'line', caption:'Trips by day', unit:'trips', rows, selected:1},
  actions:[]
})
document.querySelector('main').append(ui)
```

Use a nonempty context scoped to a single snapshot. Supply a title and actions with unique nonempty keys and labels. Optional fields include detail, chart and metrics (label and display value pairs). A point button updates only its local readout. A host action emits a bubbling `ux-cycle` event. Pass `event.detail` to the same controller’s `accept`. Ignore a null result. Issue a fresh model after every decision. Call `suspend()` when the panel closes.

## Chart data

These controls suit small, reviewed datasets. Pass an ordered array of `{label, value, info}` records in `chart.rows` and specify a caption and unit. Use short, distinct labels and an optional zero-based `selected` index. The accessible table presents those rows. Supply only data the user may see.

- `dashboard` plots nonnegative daily counts. Optional `stats` contains pairs of labels and values. Match network, window and revision in the summary, rows and grant. The caller must reject stale responses.
- `card` takes two comparable counts and a formatted `rate` string. Use an absolute change for a zero base, and withhold the comparison for incompatible periods.
- `mix` takes up to four mutually exclusive parts of a positive `total`. Use `bars` for counts that cannot be reconciled. Verify membership in the source before marking groups disjoint.
- `line` expects regular intervals with explicit nulls for gaps. Use `trend` to mark connected points. The starter layout fits seven daily counts.
- `map` takes rates and matching `regions` with SVG path data `d` and button centers `x` and `y` in a 350 by 164 view. Supply trusted, non-overlapping geometry and short labels. Use equal denominators in meaning and comparable observation windows.
- `events` uses short time strings. Supply event times in epoch milliseconds to `eventSequence` first, then format each result in the stated time zone. Keep unknowns distinct.
- `band` takes an estimate, a capacity limit and optional validated low and high bounds in trips. Include the same values in rows. Label the horizon and prediction level. This example uses integer trip counts. Check tick spacing and units for other ranges.

Style with `--ux-action`, `--ux-on-action`, `--ux-surface`, `--ux-muted`, `--ux-ink`, `--ux-focus`, `--ux-border`, `--ux-chart` and `--ux-radius`. Test keyboard, contrast, translation, wrapping and real screen reader output.

The host must enforce access before transmission and review derived totals for disclosure. These helpers neither authorize a request nor establish forecast quality. They never dispatch vehicles or publish data. Preserve approved exceptions and obtain approval before applying an uncertain correction.
