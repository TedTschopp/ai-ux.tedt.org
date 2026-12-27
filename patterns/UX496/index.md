# UX496 · Branching prototypes

Design system workflows

Develop alternative prototypes from a common starting point to compare approaches before committing to a design.

[Canonical page](https://ai-ux.tedt.org/patterns/UX496/) · [JSON](https://ai-ux.tedt.org/patterns/UX496/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX496)

Keep a common baseline with separate named alternatives.

Card alternatives → Two private branches → Both layouts available

Use Tab to reach Fork two layouts. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

A personal scratch document may overwrite its own disposable state.

## Portable code

[ux-branch-preview](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Keep a common baseline with separate named alternatives. Show a comparison before choosing one and flag a changed baseline before merging.

## Trying an alternative replaces the shared design

**Impact.** A reviewer can lose a teammate’s work by exploring a second layout.

**How to check.** Compare the base and branch identifiers before and after choosing a preview.

**Correction.** Create named branches from an immutable reference and separate selection from merge.

**Regression test.** Select A and then inspect B. The shared revision and both alternatives must survive.

**Example severity.** High

**Check for false alarms.** A personal scratch document may overwrite its own disposable state.

Consent · Trust

## The agent merges against an outdated base

**Impact.** An older design can undo a more recent approved edit.

**How to check.** Advance the base after branching and inspect merge eligibility.

**Correction.** Check revision and branch ownership in the host before presenting a merge proposal.

**Regression test.** Change revision 7 to 8. Keep both previews and require a fresh comparison.

**Example severity.** High

**Check for false alarms.** Independent, nonoverlapping edits may be reconciled by a separately verified merge policy.

Autonomous agent behavior · Security

## Related patterns

[UX490](../UX490/index.md) · [UX493](../UX493/index.md) · [UX495](../UX495/index.md)

## Alternate terms

compare prototype branches against a shared revision · Exploratory AI Prototyping for Design Systems

## Sources

[Into Design Systems · Exploratory AI Prototyping for Design Systems](<https://www.intodesignsystems.com/agenda/prototyping-for-the-unknown>) · Abstract only — Public session description. Recording access may vary.
