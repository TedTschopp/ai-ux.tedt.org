# UX088 · Thread context options

Context and personalization

Let users decide whether a new request continues an existing thread or begins with a clean context.

[Canonical page](https://ai-ux.tedt.org/patterns/UX088/) · [JSON](https://ai-ux.tedt.org/patterns/UX088/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX088)

Distinguish conversation history from project instructions and remembered defaults.

Two previous turns → Choose a starting point → History excluded

Use Tab to reach Compare thread options. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A linked continuation may intentionally inherit messages.

## Portable code

[ux-thread-choice](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Distinguish conversation history from project instructions and remembered defaults. Let users compare a fresh thread with a continuation.

## Cosmetic new thread

**Impact.** Old conversation data silently enters a fresh request.

**How to check.** Trace prior turn IDs after choosing a clean start.

**Correction.** Create a separate history selection and disclose the remaining project rules.

**Regression test.** Start fresh and verify no prior turn IDs in the new input.

**Example severity.** High

**Check for false alarms.** A linked continuation may intentionally inherit messages.

Privacy · Consent

## Fresh erases project rules

**Impact.** A person assumes standing obligations remain active but they disappear.

**How to check.** Inspect active instructions and their accessible labels in both modes.

**Correction.** Separate the history toggle from changes of project membership.

**Regression test.** Switch between fresh and continued in the same project. The standing rule must stay visible.

**Example severity.** Medium

**Check for false alarms.** Leaving the project may legitimately change which rules apply.

Accessibility · Trust

## Related patterns

[UX089](../UX089/index.md) · [UX084](../UX084/index.md) · [UX090](../UX090/index.md)

## Alternate terms

start with empty thread history · Memory Scope Toggle · Thread Options · Context and Memory Design

## Sources

[AI UX Playground · Memory Scope Toggle](<https://aiuxplayground.com/pattern/memory-scope-toggle#evidence>) · Public — The Evidence section compares product implementations.

[AI UX Patterns · Thread Options](<https://www.aiuxpatterns.com/pattern-thread-options.html>) · Public

[Voice of AI · Context and Memory Design](<https://www.voiceofai.io/chapters/context-and-memory>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
