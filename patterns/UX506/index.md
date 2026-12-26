# UX506 · Citation preview

Evidence and trust

Preview the source and supporting excerpt on hover or focus before navigating away from an answer.

[Canonical page](https://ai-ux.tedt.org/patterns/UX506/) · [JSON](https://ai-ux.tedt.org/patterns/UX506/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX506)

Put a short supporting excerpt on a focusable citation.

Marker → Excerpt pinned → Claim restored

Use Tab to reach Preview citation. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A permanently visible excerpt already provides equivalent access.

## Portable code

[ux-passage-preview](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Put a short supporting excerpt on a focusable citation. Provide a tap path, keyboard dismissal and a stable return target.

## Mouse-only excerpt

**Impact.** Touch and keyboard readers miss the evidence.

**How to check.** Try hover, Tab and a touch activation from the same claim.

**Correction.** Support focus and tap, plus a way to close without moving the pointer.

**Regression test.** Inspect the same excerpt via focus, click and touch.

**Example severity.** High

**Check for false alarms.** A permanently visible excerpt already provides equivalent access.

Accessibility · Trust

## Moving excerpt target

**Impact.** Reviewers cannot reach or dismiss the preview reliably.

**How to check.** Move from the marker into the preview, then press Escape.

**Correction.** Keep the preview open across the pointer path, support Escape and restore the marker.

**Regression test.** Dismiss and reopen. Check the excerpt ID still belongs to that citation.

**Example severity.** High

**Check for false alarms.** A static inline quote needs no popover.

Accessibility · Trust

## Related patterns

[UX230](../UX230/index.md) · [UX231](../UX231/index.md) · [UX555](../UX555/index.md)

## Alternate terms

keyboard source peek · Inline citations and sources panel · Citations · AI Answer · How to Design AI Citations & Sources UX

## Sources

[AI Design Guide · Inline citations and sources panel](<https://www.aidesign.guide/agentic-ux-patterns/inline-citations-and-sources-panel>) · Public — Products include NotebookLM, Perplexity, ChatGPT.

[AI UX Playground · Citations](<https://aiuxplayground.com/pattern/citations#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · AI Answer](<https://www.affectui.com/components/ai-answer>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · How to Design AI Citations & Sources UX](<https://aiuxplayground.com/guides/how-to-design-ai-citations#pattern-spine-preview-audit-and-correction>) · Public — Opens the relevant section in the illustrated guide.
