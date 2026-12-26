# UX255 · Partial success

Feedback and recovery

Report successful and failed items separately, and make it possible to retry just the unresolved work.

[Canonical page](https://ai-ux.tedt.org/patterns/UX255/) · [JSON](https://ai-ux.tedt.org/patterns/UX255/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX255)

Use itemized results when several independent operations may finish differently. Keep successful items stable across retries.

Reserve two items → Show results by item → Retry the unresolved reservation → Check the final counts

Activate Reserve items. Read the item names with their text statuses, then activate Retry missing item. Check the updated counts and final status.

An atomic transaction that rolls back all changes should be retried as a unit. Verify which items actually committed.

## Portable code

[ux-partial-success](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

Keep each item’s outcome visible. Retry only the failed items that can safely be repeated. Reconcile unknown outcomes separately.

## One status hides mixed results

**Impact.** Readers cannot tell what is safe to repeat.

**How to check.** Return one completed item and one failure. Inspect the individual results after refresh.

**Correction.** Show each affected item and its outcome in text. Keep the result attached to its stable ID.

**Regression test.** Use two named lines. Expect one reserved quantity and one explicit failure before retry.

**Example severity.** Medium

**Check for false alarms.** One result is enough for an atomic operation.

Trust · Accessibility

## Retry repeats successful items

**Impact.** Completing a batch can duplicate previous work.

**How to check.** Record the line IDs submitted on a partial retry.

**Correction.** Retry eligible failures only. Exclude successes, nonretryable errors and unknown states.

**Regression test.** Retry one failed line. Confirm the first quantity remains one and no unverified line is sent.

**Example severity.** High

**Check for false alarms.** A service that independently deduplicates the full batch may require the same payload.

Autonomous agent behavior · Trust

## Related patterns

[UX254](../UX254/index.md) · [UX257](../UX257/index.md) · [UX258](../UX258/index.md)

## Alternate terms

retry failed items · partial batch · keep completed work · The Eight States Every AI Feature Needs Before Launch · Interpret the result

## Sources

[AI UX Playground · The Eight States Every AI Feature Needs Before Launch](<https://aiuxplayground.com/guides/ai-feature-launch-states#partial>) · Public — Opens the relevant section in the illustrated guide.

[Agent Journey Map · Interpret the result](<https://www.agentexperiences.com/axd/journey-map#interpret>) · Public

[Agent Experiences · Partial success](<https://www.agentexperiences.com/applications/delegation>) · Public
