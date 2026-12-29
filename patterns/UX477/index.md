# UX477 · Animated number change

Visual feedback

Move between an old and a new numeric value so a change in a metric is perceptible.

[Canonical page](https://ai-ux.tedt.org/patterns/UX477/) · [JSON](https://ai-ux.tedt.org/patterns/UX477/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX477)

Show the confirmed total and the signed change.

Lantern count → Latest count → Latest count kept

Use Tab to reach Update the count. Choose with Enter or Space. Press Escape where Cancel is available. Activate an update with the keyboard. Check the status for one final value and verify the same change when motion is reduced.

A live counter may show real events as they arrive if it identifies the updates and offers a usable summary.

## Portable code

[ux-value-change](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Show the confirmed total and the signed change. Keep any interpolated numbers decorative and reject older revisions.

## The animated count becomes a stream of false updates

**Impact.** People and monitoring agents can mistake intermediate frames for measurements.

**How to check.** Observe live region mutations, exported values and change events during one update.

**Correction.** Separate the decorative number from a single canonical value. Announce and export only committed observations.

**Regression test.** Update from 24 to 36 and verify one committed value, a change of +12 and no intermediate live text.

**Example severity.** High

**Check for false alarms.** A live counter may show real events as they arrive if it identifies the updates and offers a usable summary.

Accessibility · Autonomous agent behavior · Trust

## A stale count reverses a confirmed update

**Impact.** A late response can overwrite the current total or hide a genuine zero.

**How to check.** Deliver two numbered responses out of order, then send a zero and a missing value.

**Correction.** Compare the record identity and revision before committing. Distinguish a measured zero from missing data.

**Regression test.** Resolve revision 3 before revision 2. Preserve revision 3 and accept zero at revision 4.

**Example severity.** High

**Check for false alarms.** A clearly labeled historical replay may deliberately show prior values.

Autonomous agent behavior · Trust

## Related patterns

[UX469](../UX469/index.md) · [UX478](../UX478/index.md) · [UX475](../UX475/index.md)

## Alternate terms

animate a confirmed count without announcing intermediate values · Number Ticker

## Sources

[affectUI · Number Ticker](<https://www.affectui.com/motion/number-ticker>) · Free code — Public visual reference. Free component code.
