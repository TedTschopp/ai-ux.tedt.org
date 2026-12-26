# UX260 · Repair agreement

Feedback and recovery

Restate the correction, what will change and what will be preserved before acting on a complaint.

[Canonical page](https://ai-ux.tedt.org/patterns/UX260/) · [JSON](https://ai-ux.tedt.org/patterns/UX260/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX260)

Restate the problem and show what the proposed fix changes and preserves.

The hide is wrong → Change one field → Place corrected

Use Tab to reach Review repair. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A derived display name may recalculate without changing stored data.

## Portable code

[ux-repair-agreement](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Restate the problem and show what the proposed fix changes and preserves. Apply only the reviewed revision after agreement.

## Agreement expands to other fields

**Impact.** A small fix destroys the observer’s caption or date.

**How to check.** Diff all stored fields before and after a single-field repair.

**Correction.** Build an explicit patch for the reviewed key. Show preserved fields alongside it.

**Regression test.** Change only the hide. Preserve the caption and recorded date exactly.

**Example severity.** Medium

**Check for false alarms.** A derived display name may recalculate without changing stored data.

Accessibility · Consent · Trust · Autonomous agent behavior

## A stale repair wins

**Impact.** A second editor loses recent work.

**How to check.** Change the version between review and application.

**Correction.** Compare the saved revision at write time. Refresh the preview on a conflict.

**Regression test.** Change the revision while reviewing. No stale write should reach the note.

**Example severity.** Medium

**Check for false alarms.** Nonoverlapping patches may have a verified merge policy.

Accessibility · Consent · Trust · Autonomous agent behavior

## Related patterns

[UX251](../UX251/index.md) · [UX261](../UX261/index.md) · [UX508](../UX508/index.md)

## Alternate terms

confirm repair scope · Repair Contract

## Sources

[AI UX Playground · Repair Contract](<https://aiuxplayground.com/pattern/repair-contract#evidence>) · Public — The Evidence section compares product implementations.
