# UX202 · Time remaining estimate

Progress and monitoring

Give a realistic wait estimate and revise it when the expected finish changes.

[Canonical page](https://ai-ux.tedt.org/patterns/UX202/) · [JSON](https://ai-ux.tedt.org/patterns/UX202/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX202)

Offer a range when recent throughput can support a prediction.

Time remaining → Estimate revised → Estimate unavailable

Use Tab to reach Slow queue. Choose buttons with Enter or Space. Focus Slow queue and read the revised range, its units and the reason for the change. Avoid announcements for every second.

A scheduled deadline belongs beside the estimate if the two have different labels.

## Portable code

[ux-remaining-window](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Offer a range when recent throughput can support a prediction. Refresh the range when conditions change and withdraw it when the evidence runs out.

## The original finish time survives a slowdown

**Impact.** People plan around a deadline that the job is likely to miss.

**How to check.** Reduce the measured processing rate while work remains and compare the estimate to remaining units.

**Correction.** Recalculate from the remaining work and current rate. Show the revised range and what changed.

**Regression test.** Halve the processing rate. Both ends of the remaining-time range should increase.

**Example severity.** Medium

**Check for false alarms.** A scheduled deadline belongs beside the estimate if the two have different labels.

Trust

## Missing timing data is displayed as zero

**Impact.** People leave the page assuming a result is ready.

**How to check.** Remove the rate sample and compare remaining work with the displayed finish message.

**Correction.** Represent unavailable rates explicitly and keep the active status separate from the estimate.

**Regression test.** With work outstanding and no valid sample, show that the estimate is unavailable and the job is running.

**Example severity.** Medium

**Check for false alarms.** Zero is appropriate after the final item has a confirmed outcome.

Accessibility · Trust

## Related patterns

[UX199](../UX199/index.md) · [UX201](../UX201/index.md) · [UX525](../UX525/index.md)

## Alternate terms

revise a finish estimate when the queue slows down · Processing Time Estimates

## Sources

[AI UX Playground · Processing Time Estimates](<https://aiuxplayground.com/pattern/processing-time-estimates#evidence>) · Public — The Evidence section compares product implementations.
