# UX230 · Inline citations

Evidence and trust

Attach source markers to individual claims and make the relevant supporting passage easy to open.

[Canonical page](https://ai-ux.tedt.org/patterns/UX230/) · [JSON](https://ai-ux.tedt.org/patterns/UX230/index.json) · Release 0.11.0+a5501cef8c02

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/evidence/?pattern=UX230)

Use a claim-level citation when an answer combines facts that readers may want to check independently. Bind the passage to the claim and its revision so a changed reading order cannot swap sources.

Read a claim and its source label → Open the relevant passage → Return to the same marker → Recheck the mapping after an edit or a missing source

Tab to a marker. Its accessible name includes the claim and source. Press Enter or Space to open the passage. Escape or Return to claim restores focus. Check marker order and announced context after edits.

A single passage can support several statements. Keep a shared marker when the scope is clear, the passage covers each claim and every reader can reach it.

## Portable code

[ux-inline-citations](https://ai-ux.tedt.org/downloads/evidence-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/evidence-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Fictional excerpts. Review claim scope and source material independently.

## Guidance

Place a marker beside the statement it supports. Open the exact passage and let the reader return to that statement. If a source disappears, flag the gap.

## A source list without claim links

**Impact.** Readers can mistake a list of titles for evidence of every assertion.

**How to check.** Inspect a two-claim answer with two different sources. Follow each marker using the keyboard and record the passage it reaches.

**Correction.** Place a labeled control beside each claim. Provide the supporting excerpt, author, date and location, and restore focus on close.

**Regression test.** Open each source by keyboard. Match its excerpt to one claim, press Escape and check the focused marker. Remove a source and verify the visible warning.

**Example severity.** Medium

**Check for false alarms.** A short answer with one clearly identified passage can already be unambiguous. Check what the passage covers.

Trust · Accessibility

## A citation follows its old position

**Impact.** A reordered answer points to a real source that supports a different claim.

**How to check.** Reverse two sentences with distinct evidence. Repeat the first lookup and replay a delayed selection from the old answer.

**Correction.** Keep a stable claim-to-passage mapping, invalidate stale events on edits and regenerate the visible numbers in reading order.

**Regression test.** Reverse the claims. The bike marker must still open the bike rule. A click from an obsolete revision must leave the current view unchanged.

**Example severity.** High

**Check for false alarms.** Numbering may legitimately change after editing. Compare the actual passage and claim IDs before reporting a defect.

Trust · Security

## Related patterns

[UX232](../UX232/index.md) · [UX506](../UX506/index.md)

## Alternate terms

source attribution · link to evidence · citation moved · source marker · wrong source link · claim attribution · inline references · Source Anchoring & Grounding · Inline citations and sources panel · Citations · Provide data sources · Show Citations · Cited Answer · AI Answer · How to Design AI Citations & Sources UX · Designing better AI chat (part 2 of 2) · The trust stack: 7 patterns that make AI feel safe to use · Citations & traceability · Context Awareness

## Sources

[Agentic UX Patterns · Source Anchoring & Grounding](<https://agenticuxpatterns.com/patterns/source-anchoring-grounding>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Inline citations and sources panel](<https://www.aidesign.guide/agentic-ux-patterns/inline-citations-and-sources-panel>) · Public — Products include NotebookLM, Perplexity, ChatGPT.

[AI UX Playground · Citations](<https://aiuxplayground.com/pattern/citations#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Provide data sources](<https://www.agenticpathdesign.com/ai-patterns/provide-data-sources>) · Public — Sharang Sharma’s GenAI design guidance.

[The Shape of AI · Citations](<https://www.shapeof.ai/patterns/citations>) · Public — The Examples section follows the pattern guidance.

[AI UX Patterns · Show Citations](<https://www.aiuxpatterns.com/pattern-result-citations.html>) · Public

[Agent Experiences · Citations](<https://www.agentexperiences.com/axd/patterns#citations>) · Public

[affectUI · Cited Answer](<https://www.affectui.com/components/cited-answer>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · AI Answer](<https://www.affectui.com/components/ai-answer>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · How to Design AI Citations & Sources UX](<https://aiuxplayground.com/guides/how-to-design-ai-citations#the-core-pattern-attach-evidence-to-claims>) · Public — Opens the relevant section in the illustrated guide.

[AI UX Playground · Designing better AI chat (part 2 of 2)](<https://aiuxplayground.com/guides/designing-better-ai-chat-part-2#1-trust-is-not-a-vibe-it-is-evidence>) · Public — Opens the relevant section in the illustrated guide.

[AI UX Playground · The trust stack: 7 patterns that make AI feel safe to use](<https://aiuxplayground.com/guides/trust-stack#1-citations-show-your-work>) · Public — Opens the relevant section in the illustrated guide.

[Aiverse · Citations & traceability](<https://aiverse.design/patterns/observing-citations>) · Pro gallery — Public description. Full gallery requires sign-in.

[AI Interfaces course · Context Awareness](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 15 in the public outline.

## Product examples

[AI UX Playground · Ask Maps by Google Maps: Chat Beside the Map](<https://aiuxplayground.com/teardowns/google-maps/ask-maps>) · Linked review

[AI UX Playground · Ask YouTube: Guides Built From Video](<https://aiuxplayground.com/teardowns/youtube/ask-youtube>) · Linked review

[AI UX Playground · ChatGPT Citations UX: Inline Chips, Popovers & Sources](<https://aiuxplayground.com/teardowns/chatgpt/citations>) · Linked review

[AI UX Playground · ChatGPT Intelligent UI: GPT-6 Generative UI Teardown](<https://aiuxplayground.com/teardowns/chatgpt/intelligent-ui>) · Linked review

[AI UX Playground · ChatGPT vs Perplexity: Citations & Sources UX Compared](<https://aiuxplayground.com/teardowns/compare/trust-privacy-settings>) · Linked review

[AI UX Playground · Google AI Mode Interface Design: Composer UX](<https://aiuxplayground.com/teardowns/google-ai-mode/composer>) · Linked review

[AI UX Playground · Granola Teardown: AI Meeting Notes Without a Bot](<https://aiuxplayground.com/teardowns/granola/meeting-notes>) · Linked review

[AI UX Playground · How to Design an AI Feature: Step-by-Step](<https://aiuxplayground.com/guides/how-to-design-an-ai-feature>) · Linked review

[AI UX Playground · Perplexity Citations UX: Source Chips & Trust Signals](<https://aiuxplayground.com/teardowns/perplexity/citations>) · Linked review

[Aiverse · Acrobat's PDF Chat](<https://aiverse.design/browse/acrobat-s-pdf-chat>) · Tagged example

[Aiverse · Arc Search's browse for me](<https://aiverse.design/browse/arc-search-s-browse-for-me>) · Tagged example

[Aiverse · Delphi's citations](<https://aiverse.design/browse/delphi-citations>) · Tagged example

[Aiverse · Gemini's AI Sources](<https://aiverse.design/browse/gemini-ai-sources>) · Tagged example

[Aiverse · Gemini's double check response](<https://aiverse.design/browse/gemini-doublecheck>) · Tagged example

[Aiverse · Google's Search](<https://aiverse.design/browse/google-search>) · Tagged example

[Aiverse · Granola's context referencing](<https://aiverse.design/browse/granola-s-context-referencing>) · Tagged example

[Aiverse · H2O's Chat](<https://aiverse.design/browse/h2o-chat>) · Tagged example

[Aiverse · Jenni AI's Chatbot](<https://aiverse.design/browse/jenni-ai-chatbot>) · Tagged example

[Aiverse · Legora's autofill action](<https://aiverse.design/browse/legora-autofill-action>) · Tagged example

[Aiverse · Legora's citations in a table](<https://aiverse.design/browse/legora-tabular-citations>) · Tagged example

[Aiverse · Meta AI's thinking steps](<https://aiverse.design/browse/metaai-thinking-steps>) · Tagged example

[Aiverse · Microsoft Bing's search](<https://aiverse.design/browse/bing-search>) · Tagged example

[Aiverse · New Computer's Dot assistant](<https://aiverse.design/browse/new-computer-s-dot-assistant>) · Tagged example

[Aiverse · Notion's Q&A](<https://aiverse.design/browse/notion-q-a>) · Tagged example

[Aiverse · Notion's Search](<https://aiverse.design/browse/notion-search>) · Tagged example

[Aiverse · NVIDIA's RTX Chatbot](<https://aiverse.design/browse/nvidia-rtx-chatbot>) · Tagged example

[Aiverse · Orbital's citing source for real estate docs](<https://aiverse.design/browse/orbital-citing-source-for-real-estate-docs>) · Tagged example

[Aiverse · PDF to Chat](<https://aiverse.design/browse/pdf-to-chat>) · Tagged example

[Aiverse · Perplexity's Chatbot](<https://aiverse.design/browse/perplexity-chatbot>) · Tagged example

[Aiverse · Reducto's document parsing](<https://aiverse.design/browse/reducto-document-parsing>) · Tagged example

[Aiverse · Sana AI's conversational chat](<https://aiverse.design/browse/sana-ai-s-conversational-chat>) · Tagged example

[Aiverse · Vic AI's invoice traceability](<https://aiverse.design/browse/vicai-invoice-traceability>) · Tagged example
