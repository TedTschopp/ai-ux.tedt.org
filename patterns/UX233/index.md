# UX233 · Verification guidance

Evidence and trust

Identify claims that warrant review and suggest a concrete way to check them against independent information.

[Canonical page](https://ai-ux.tedt.org/patterns/UX233/) · [JSON](https://ai-ux.tedt.org/patterns/UX233/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX233)

Identify the disputed detail and suggest an independent check a reader can actually complete.

Unverified date → Check proposed → Object inspected

Use Tab to reach Plan verification. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A purely decorative label may have no consequential claim.

## Portable code

[ux-check-claim](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Identify the disputed detail and suggest an independent check a reader can actually complete. Track the result separately from opening the instructions.

## Empty disclaimer

**Impact.** Reviewers know a claim could be wrong but have no next step.

**How to check.** Read the warning without any surrounding training material.

**Correction.** Name the claim, an independent record and the detail to compare.

**Regression test.** A reviewer should be able to identify the relevant sheet and field.

**Example severity.** High

**Check for false alarms.** A purely decorative label may have no consequential claim.

Trust · Autonomous agent behavior

## Circular confirmation

**Impact.** A repeat of the same note looks like validation.

**How to check.** Trace both references back to their original record.

**Correction.** Compare source lineage and retain the pending state for copies.

**Regression test.** Open a mirror of the catalog card. It must not confirm its parent.

**Example severity.** High

**Check for false alarms.** Two readings may legitimately share an index but cite different originals.

Trust · Autonomous agent behavior

## Related patterns

[UX230](../UX230/index.md) · [UX236](../UX236/index.md) · [UX247](../UX247/index.md)

## Alternate terms

independent source check · Verification Next Steps · Verification · Verify · Trust and confidence

## Sources

[AI UX Playground · Verification Next Steps](<https://aiuxplayground.com/pattern/verification-next-steps#evidence>) · Public — The Evidence section compares product implementations.

[The Shape of AI · Verification](<https://www.shapeof.ai/patterns/verification>) · Public — The Examples section follows the pattern guidance.

[AI Interaction Atlas · Verify](<https://ai-interaction.com/atlas/task/task_verify>) · Public — See the example and design guidance for this action.

[Maven course · Trust and confidence](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only
