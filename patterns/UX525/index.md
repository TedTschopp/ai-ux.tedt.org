# UX525 · Determinate progress

Progress and monitoring

Show the measured fraction of a task that has finished with a filling bar or ring.

[Canonical page](https://ai-ux.tedt.org/patterns/UX525/) · [JSON](https://ai-ux.tedt.org/patterns/UX525/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX525)

Show a measured fraction when a reliable total exists.

Photo progress → Two photos matched → Duplicate ignored

Use Tab to reach Match two photos. Choose buttons with Enter or Space. Read the progress label, value and maximum before and after increasing the total. Verify the same values in text.

If each attempt is a billable unit, a meter labeled attempts may increase on retry.

## Portable code

[ux-measured-progress](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Show a measured fraction when a reliable total exists. Count unique accepted units and explain revisions to the denominator.

## A repeated callback advances the progress bar

**Impact.** The job can appear complete while some items are missing.

**How to check.** Deliver two success callbacks for the same item and compare the displayed count with distinct completed IDs.

**Correction.** Count accepted item IDs in the current run and ignore a duplicate completion.

**Regression test.** Two unique receipts and one replay leave the numerator at two.

**Example severity.** Medium

**Check for false alarms.** If each attempt is a billable unit, a meter labeled attempts may increase on retry.

Autonomous agent behavior · Trust

## The bar ignores newly discovered work

**Impact.** The visible completion fraction overstates how close the job is to finishing.

**How to check.** Add items after work starts and inspect the text, progress maximum and accessible value together.

**Correction.** Update the denominator and label in the same render. Explain why the fraction moved backwards.

**Regression test.** Add four photos while two are complete. The new maximum rises by four and the numerator stays at two.

**Example severity.** Medium

**Check for false alarms.** A closed batch may keep its total if additional items enter a separate visible batch.

Accessibility · Trust

## Related patterns

[UX196](../UX196/index.md) · [UX201](../UX201/index.md) · [UX202](../UX202/index.md)

## Alternate terms

update a measured photo count when the total changes · iOS 26 Progress, waveform, timer · iOS 27 Progress, waveform, timer · Wireframe Progress bar

## Sources

[AI UX Playground · iOS 26 Progress, waveform, timer](<https://aiuxplayground.com/kits/ios-26/progress>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · iOS 27 Progress, waveform, timer](<https://aiuxplayground.com/kits/ios-27/progress>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe Progress bar](<https://aiuxplayground.com/kits/wireframe/progress>) · Public — Prototype component from AI UX Playground’s independent UI kit.
