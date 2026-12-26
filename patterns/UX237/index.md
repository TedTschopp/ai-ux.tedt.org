# UX237 · Consensus indicator

Evidence and trust

Summarize where sources or independent attempts agree and expose disagreements for review.

[Canonical page](https://ai-ux.tedt.org/patterns/UX237/) · [JSON](https://ai-ux.tedt.org/patterns/UX237/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX237)

Count independent origins and make dissent visible.

Three records → Raw counts → Independent split

Use Tab to reach Count records. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

Separate observations may live in the same catalog.

## Portable code

[ux-independent-votes](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Count independent origins and make dissent visible. Label unknown lineage and conflicts explicitly.

## Copies count as votes

**Impact.** A mirrored card creates a false majority.

**How to check.** Compare results before and after adding a duplicate of the leading record.

**Correction.** Group by documented lineage and show the excluded copies.

**Regression test.** Duplicate one vote twice. Independent support should be unchanged.

**Example severity.** High

**Check for false alarms.** Separate observations may live in the same catalog.

Trust · Autonomous agent behavior

## A tie looks unanimous

**Impact.** The first result wins even when another source disagrees.

**How to check.** Reverse the input order of a tied set.

**Correction.** Display both positions, counts and a split status.

**Regression test.** Reverse two disagreeing records and retain the split.

**Example severity.** High

**Check for false alarms.** A documented precedence rule may resolve which source to use.

Trust · Autonomous agent behavior

## Related patterns

[UX236](../UX236/index.md) · [UX232](../UX232/index.md) · [UX238](../UX238/index.md)

## Alternate terms

deduplicate source votes · Agent Consensus · Designing Output UX · Trust and confidence

## Sources

[affectUI · Agent Consensus](<https://www.affectui.com/components/agent-consensus>) · Pro code — Public visual reference. Code requires Pro.

[AI Interfaces course · Designing Output UX](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 26 in the public outline.

[Maven course · Trust and confidence](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only
