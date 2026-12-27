# UX373 · Pairwise judging

Agent coordination

Compare two candidates at a time and expose which candidate advances and why.

[Canonical page](https://ai-ux.tedt.org/patterns/UX373/) · [JSON](https://ai-ux.tedt.org/patterns/UX373/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX373)

Name the criterion, show comparable evidence and explain who advances.

Two introductions → Shorter intro wins → Take B advances

Use Tab to reach Compare durations. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A fixed seed may legitimately determine presentation order.

## Portable code

[ux-pair-review](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Name the criterion, show comparable evidence and explain who advances. Keep ties and missing evidence open for review.

## Position bias in a bracket

**Impact.** The first option advances even if it misses the stated criterion.

**How to check.** Swap two candidates while keeping their durations fixed.

**Correction.** Compare the actual measurements and explain the winning value.

**Regression test.** Reverse the candidates and confirm the shorter take still advances.

**Example severity.** Medium

**Check for false alarms.** A fixed seed may legitimately determine presentation order.

Trust · Autonomous agent behavior

## A tie has no visible state

**Impact.** Missing or equal evidence produces a misleading selection.

**How to check.** Try equal measurements and one missing duration.

**Correction.** Show a tie or missing measurement in text and ask for review.

**Regression test.** Compare equal durations and then remove one. Verify neither produces a winner.

**Example severity.** Medium

**Check for false alarms.** A documented secondary criterion can break a tie.

Accessibility · Trust

## Related patterns

[UX372](../UX372/index.md) · [UX374](../UX374/index.md) · [UX502](../UX502/index.md)

## Alternate terms

compare two candidates and explain ties · Judge Bracket · Choose Winner

## Sources

[affectUI · Judge Bracket](<https://www.affectui.com/components/judge-bracket>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Choose Winner](<https://ai-interaction.com/atlas/task/human_choose>) · Public — See the example and design guidance for this action.
