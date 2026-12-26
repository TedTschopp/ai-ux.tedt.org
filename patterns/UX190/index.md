# UX190 · Fork from a checkpoint

Delegation and permissions

Resume from an earlier state on a separate branch while preserving later attempts for comparison.

[Canonical page](https://ai-ux.tedt.org/patterns/UX190/) · [JSON](https://ai-ux.tedt.org/patterns/UX190/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX190)

Try an alternate path from an earlier checkpoint without replacing the current one.

Save → Finish version A → Fork from checkpoint → Edit B → Compare

Name both versions in the control and heading. Make switching available without drag gestures.

A command explicitly labeled Duplicate current should copy A.

## Portable code

[ux-fork-snapshot](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Copy the saved state into a new revision. Keep the original addressable. Switching the visible version must leave both histories unchanged.

## The second version overwrites the first

**Impact.** The user cannot compare alternatives.

**How to check.** Edit the new branch and reopen the earlier one by ID.

**Correction.** Give the alternate a separate ID and an independent copy.

**Regression test.** After brightening B, version A must remain monochrome.

**Example severity.** High

**Check for false alarms.** Renaming one draft in place is fine if no second version was promised.

Trust · Autonomous agent behavior

## A branch starts from the current draft

**Impact.** The comparison no longer uses the chosen starting point.

**How to check.** Compare B before editing to the checkpoint and later A.

**Correction.** Identify the selected checkpoint and read it before creating B.

**Regression test.** B begins with the three saved filters, before any monochrome edit.

**Example severity.** Medium

**Check for false alarms.** A command explicitly labeled Duplicate current should copy A.

Trust · Accessibility

## Related patterns

[UX188](../UX188/index.md) · [UX189](../UX189/index.md) · [UX192](../UX192/index.md)

## Alternate terms

branch from a saved edit · Rewind Branches · Agent Checkpoints

## Sources

[affectUI · Rewind Branches](<https://www.affectui.com/components/rewind-branches>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Checkpoints](<https://www.affectui.com/components/agent-checkpoints>) · Pro code — Public visual reference. Code requires Pro.
