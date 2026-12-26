# UX091 · Memory manager

Context and personalization

List what the assistant remembers and let people correct, remove or add entries.

[Canonical page](https://ai-ux.tedt.org/patterns/UX091/) · [JSON](https://ai-ux.tedt.org/patterns/UX091/index.json) · Release 0.12.0+3296bd4dbe20

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX091)

Let the owner review, add, edit and remove individual entries.

Two saved preferences → Correct the meeting point → Place updated

Use Tab to reach Edit place. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

An explicit reset of all entries has different scope.

## Portable code

[ux-memory-editor](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Let the owner review, add, edit and remove individual entries. Identify the entry and its latest revision so an older edit cannot overwrite a later correction.

## Whole profile replacement

**Impact.** Updating a meeting point silently clears a separate access preference.

**How to check.** Compare stored entry IDs and values before and after one edit.

**Correction.** Patch one identified entry against the revision the owner saw.

**Regression test.** Change a single entry in a two-entry profile and verify the sibling is unchanged.

**Example severity.** High

**Check for false alarms.** An explicit reset of all entries has different scope.

Privacy · Autonomous agent behavior

## Phantom removal

**Impact.** The screen hides a fact but the next suggestion uses it again.

**How to check.** Read the saved record and the next retrieval after a removal.

**Correction.** Label pending removal and confirm the result before reporting success.

**Regression test.** Simulate a failed delete and verify an announced error with a retry path.

**Example severity.** Medium

**Check for false alarms.** A deletion awaiting service confirmation can still be pending.

Accessibility · Trust

## Related patterns

[UX090](../UX090/index.md) · [UX092](../UX092/index.md) · [UX514](../UX514/index.md)

## Alternate terms

edit an individual memory · Memory Inspector & Editor · User-visible memory manager · Memory Management · Design for memory and recall · Memory · Forget learning · Editable memory · Memory Panel · Agent / Memory · How to Design AI Memory & Personalization UX · Designing better AI chat (part 2 of 2) · The trust stack: 7 patterns that make AI feel safe to use · Foundations and prompting

## Sources

[Agentic UX Patterns · Memory Inspector & Editor](<https://agenticuxpatterns.com/patterns/memory-inspector-editor>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · User-visible memory manager](<https://www.aidesign.guide/agentic-ux-patterns/user-visible-memory-manager>) · Public — Products include Claude, ChatGPT, Perplexity.

[AI UX Playground · Memory Management](<https://aiuxplayground.com/pattern/memory-manage#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Design for memory and recall](<https://www.agenticpathdesign.com/ai-patterns/design-for-memory-and-recall>) · Public — Sharang Sharma’s GenAI design guidance.

[The Shape of AI · Memory](<https://www.shapeof.ai/patterns/memory>) · Public — The Examples section follows the pattern guidance.

[IF Catalogue · Forget learning](<https://catalogue.projectsbyif.com/patterns/forget-learning/>) · Public

[Agent Experiences · Editable memory](<https://www.agentexperiences.com/axd/patterns#editable-memory>) · Public

[affectUI · Memory Panel](<https://www.affectui.com/components/memory-panel>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Memory](<https://www.affectui.com/screens/agent-memory>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · How to Design AI Memory & Personalization UX](<https://aiuxplayground.com/guides/how-to-design-ai-memory-personalization#the-core-pattern-a-manageable-memory-list>) · Public — Opens the relevant section in the illustrated guide.

[AI UX Playground · Designing better AI chat (part 2 of 2)](<https://aiuxplayground.com/guides/designing-better-ai-chat-part-2#2-memory-is-the-difference-between-a-session-and-a-relationship>) · Public — Opens the relevant section in the illustrated guide.

[AI UX Playground · The trust stack: 7 patterns that make AI feel safe to use](<https://aiuxplayground.com/guides/trust-stack#7-memory-management-contextual-honesty>) · Public — Opens the relevant section in the illustrated guide.

[Aiverse · Memory](<https://aiverse.design/patterns/adapting-memory>) · Pro gallery — Public description. Full gallery requires sign-in.

[AI Interfaces course · Memory Management](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 6 in the public outline.

[Maven course · Foundations and prompting](<https://maven.com/web-adventures/design-patterns-ai-interfaces#syllabus>) · Outline only

## Product examples

[AI UX Playground · ChatGPT UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/chatgpt/personalization>) · Linked review

[AI UX Playground · ChatGPT vs Claude vs Perplexity: Personalization & Memory UX](<https://aiuxplayground.com/teardowns/compare/personalization-memory>) · Linked review

[AI UX Playground · Claude UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/claude/personalization>) · Linked review

[AI UX Playground · Granola Teardown: AI Meeting Notes Without a Bot](<https://aiuxplayground.com/teardowns/granola/meeting-notes>) · Linked review

[AI UX Playground · Perplexity UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/perplexity/personalization>) · Linked review

[Aiverse · ChatGPT's memory management](<https://aiverse.design/browse/chatgpt-memory-manage>) · Tagged example

[Aiverse · Origami's user memory](<https://aiverse.design/browse/origami-user-memory>) · Tagged example

[Aiverse · Pickle's memory and integrations](<https://aiverse.design/browse/pickle-memory>) · Tagged example

[Aiverse · Rewind's AI Chat](<https://aiverse.design/browse/rewind-ai-chat>) · Tagged example
