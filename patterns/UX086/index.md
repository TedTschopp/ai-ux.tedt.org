# UX086 · Context compression

Context and personalization

Condense older material as space runs low and identify what was summarized or left behind.

[Canonical page](https://ai-ux.tedt.org/patterns/UX086/) · [JSON](https://ai-ux.tedt.org/patterns/UX086/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX086)

Separate pinned constraints from conversation history.

History near capacity → Compare the digest → Rule preserved

Use Tab to reach Preview summary. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A retired rule may have an explicit replacement.

## Portable code

[ux-context-digest](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Separate pinned constraints from conversation history. Preview what the summary omits and preserve a path back to allowed originals.

## Constraint disappears in summary

**Impact.** A plan omits an access restriction when history is compressed.

**How to check.** Compare the constraint IDs before and after replacing the old messages.

**Correction.** Protect active instructions outside the text summarizer.

**Regression test.** Condense a long thread with one pinned restriction and verify it remains active.

**Example severity.** Medium

**Check for false alarms.** A retired rule may have an explicit replacement.

Autonomous agent behavior · Trust

## No way to audit omissions

**Impact.** A person cannot tell which qualifications were removed.

**How to check.** Check the text alternative and navigation from a digest to permitted source messages.

**Correction.** List omissions and expose only original records the viewer can still read.

**Regression test.** With one accessible and one revoked note, offer only the accessible original.

**Example severity.** High

**Check for false alarms.** An expired source can be marked unavailable.

Accessibility · Privacy

## Related patterns

[UX085](../UX085/index.md) · [UX087](../UX087/index.md) · [UX096](../UX096/index.md)

## Alternate terms

preserve instructions when condensing · Context Compaction · Design patterns for AI products

## Sources

[affectUI · Context Compaction](<https://www.affectui.com/components/context-compaction>) · Pro code — Public visual reference. Code requires Pro.

[Maven course · Design patterns for AI products](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only
