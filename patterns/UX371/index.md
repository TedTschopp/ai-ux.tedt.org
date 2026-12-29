# UX371 · Partition and aggregate

Agent coordination

Divide a large collection into slices, repeat the same operation on each and combine the partial results.

[Canonical page](https://ai-ux.tedt.org/patterns/UX371/) · [JSON](https://ai-ux.tedt.org/patterns/UX371/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX371)

Track expected partition IDs, report coverage and reject conflicting or missing results.

Split transcript → Inspect slice IDs → Six lines counted

Use Tab to reach Review slices. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

Equal values in different partitions can be legitimate.

## Portable code

[ux-slice-count](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Track expected partition IDs, report coverage and reject conflicting or missing results. A repeated response must not inflate totals.

## Retry inflates totals

**Impact.** Repeated sections produce misleading coverage and line counts.

**How to check.** Submit the same partition identifier and value twice.

**Correction.** Deduplicate by partition and separate conflicting returns from repeats.

**Regression test.** Resend slice two. Confirm the total remains six.

**Example severity.** Medium

**Check for false alarms.** Equal values in different partitions can be legitimate.

Trust · Autonomous agent behavior

## Partial count shown as final

**Impact.** Missing sections can escape review.

**How to check.** Remove the last expected slice and inspect the completion summary.

**Correction.** Compare received IDs with the expected set and expose the missing slice.

**Regression test.** Omit the third section and verify that the subtotal is marked incomplete.

**Example severity.** Medium

**Check for false alarms.** A running subtotal may be shown when labeled partial.

Autonomous agent behavior · Trust

## Related patterns

[UX370](../UX370/index.md) · [UX377](../UX377/index.md) · [UX380](../UX380/index.md)

## Alternate terms

aggregate partitions without counting a duplicate · MapReduce

## Sources

[Agent Experiences · MapReduce](<https://www.agentexperiences.com/axd/patterns#map-reduce>) · Public
