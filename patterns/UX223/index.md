# UX223 · Performance tips

Progress and monitoring

Suggest a specific change to reduce waiting, cost or resource use, with its expected tradeoff.

[Canonical page](https://ai-ux.tedt.org/patterns/UX223/) · [JSON](https://ai-ux.tedt.org/patterns/UX223/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX223)

Offer a specific performance improvement when a comparable measurement supports it.

Compare a preview → Full detail retained → Measure this instrument

Use Tab to reach Keep original. Choose buttons with Enter or Space. Reach Keep original and Try preview as separate choices. Read elapsed time and output size before and after. Verify that undo restores the original settings.

A private temporary preview is appropriate when the original settings stay intact and the scope is clear.

## Portable code

[ux-quality-tradeoff](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Offer a specific performance improvement when a comparable measurement supports it. Explain the tradeoff, preserve the original choice and let the person test and reverse it.

## Advice changes the output before consent

**Impact.** A quick preview can replace the resolution required for a final print.

**How to check.** Open the suggestion and inspect the saved output settings before accepting anything.

**Correction.** Show the expected time and resolution loss side by side. Keep full quality until the person explicitly opts in.

**Regression test.** Decline the suggestion. The saved output stays at 4096 pixels and the example reports the original processing time.

**Example severity.** Medium

**Check for false alarms.** A private temporary preview is appropriate when the original settings stay intact and the scope is clear.

Consent · Trust

## A performance claim comes from a different instrument

**Impact.** A promise about a faster workflow may be irrelevant to the current workload.

**How to check.** Change the telescope between measurement and recommendation and check what supports the time shown.

**Correction.** Match the device, operation and sample class before quoting timings. Offer a fresh measurement when the evidence differs.

**Regression test.** Switch the instrument in the timing record. No current speed estimate appears until a comparable sample is available.

**Example severity.** Medium

**Check for false alarms.** A labeled comparison can quote another instrument if it is clearly separate from the current estimate.

Trust

## Related patterns

[UX216](../UX216/index.md) · [UX220](../UX220/index.md) · [UX222](../UX222/index.md)

## Alternate terms

compare a faster draft with the loss in resolution · Performance Optimization Tips

## Sources

[AI UX Playground · Performance Optimization Tips](<https://aiuxplayground.com/pattern/performance-optimization-tips#evidence>) · Public — The Evidence section compares product implementations.
