# UX231 · Source browser

Evidence and trust

Collect references in a panel with previews so readers can inspect the evidence without losing their place.

[Canonical page](https://ai-ux.tedt.org/patterns/UX231/) · [JSON](https://ai-ux.tedt.org/patterns/UX231/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX231)

Open an accessible list beside the active claim.

Reading a claim → Card preview → Ledger preview → Place restored

Use Tab to reach Browse records. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A reader may explicitly choose a new document.

## Portable code

[ux-source-shelf](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Open an accessible list beside the active claim. Keep its selection, reading position and focus target when moving between sources.

## Lost reading position

**Impact.** A reviewer has to search the document again.

**How to check.** Open two sources deep in an article and inspect focus on return.

**Correction.** Save the anchor and restore it on close.

**Regression test.** Return after the second preview. The original claim must be selected.

**Example severity.** High

**Check for false alarms.** A reader may explicitly choose a new document.

Accessibility · Privacy · Trust

## Leaking adjacent files

**Impact.** A source picker reveals unrelated donor records.

**How to check.** Change objects while viewing a source list and compare visible IDs with allowed IDs.

**Correction.** Scope the list to the current claim and access grant.

**Regression test.** Switch to a second exhibit. No private record from the first should appear.

**Example severity.** High

**Check for false alarms.** A public finding aid can deliberately cover multiple objects.

Accessibility · Privacy · Trust

## Related patterns

[UX230](../UX230/index.md) · [UX506](../UX506/index.md) · [UX232](../UX232/index.md)

## Alternate terms

preserve claim position · Inline citations and sources panel · Citations · Provide data sources · How to Design AI Citations & Sources UX

## Sources

[AI Design Guide · Inline citations and sources panel](<https://www.aidesign.guide/agentic-ux-patterns/inline-citations-and-sources-panel>) · Public — Products include NotebookLM, Perplexity, ChatGPT.

[AI UX Playground · Source Browser](<https://aiuxplayground.com/pattern/source-browser#evidence>) · Public — The Evidence section compares product implementations.

[AI UX Playground · Citations](<https://aiuxplayground.com/pattern/citations#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Provide data sources](<https://www.agenticpathdesign.com/ai-patterns/provide-data-sources>) · Public — Sharang Sharma’s GenAI design guidance.

[AI UX Playground · How to Design AI Citations & Sources UX](<https://aiuxplayground.com/guides/how-to-design-ai-citations#claim-level-chips-or-answer-level-audit>) · Public — Opens the relevant section in the illustrated guide.

## Product examples

[AI UX Playground · ChatGPT Citations UX: Inline Chips, Popovers & Sources](<https://aiuxplayground.com/teardowns/chatgpt/citations>) · Linked review

[AI UX Playground · ChatGPT vs Perplexity: Citations & Sources UX Compared](<https://aiuxplayground.com/teardowns/compare/trust-privacy-settings>) · Linked review

[AI UX Playground · Perplexity Citations UX: Source Chips & Trust Signals](<https://aiuxplayground.com/teardowns/perplexity/citations>) · Linked review
