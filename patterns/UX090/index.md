# UX090 · Memory scope

Context and personalization

Choose whether information applies to one session, a project or the broader account.

[Canonical page](https://ai-ux.tedt.org/patterns/UX090/) · [JSON](https://ai-ux.tedt.org/patterns/UX090/index.json) · Release 0.14.0+66422c170f12

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX090)

Name the project and audience when someone saves a preference.

A red light preference → Where to remember it → Project only

Use Tab to reach Choose a scope. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

The owner may explicitly have selected account scope.

## Portable code

[ux-memory-boundary](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Name the project and audience when someone saves a preference. Show the effect in a second project and keep broader use an explicit choice.

## Account-wide by default

**Impact.** A private preference surfaces in another project.

**How to check.** Save one local default, switch projects and inspect the records used there.

**Correction.** Persist the chosen scope and owner and check both at retrieval.

**Regression test.** Verify session, project and account settings against two project IDs.

**Example severity.** High

**Check for false alarms.** The owner may explicitly have selected account scope.

Privacy · Consent

## Matching by project title

**Impact.** Unrelated teams with matching project names share context.

**How to check.** Use two distinct project IDs with the same visible name.

**Correction.** Match stable identities and verify current membership before use.

**Regression test.** Remove membership while keeping the same name. The preference should disappear.

**Example severity.** High

**Check for false alarms.** Two aliases can refer to one verified workspace.

Privacy · Security

## Related patterns

[UX089](../UX089/index.md) · [UX091](../UX091/index.md) · [UX097](../UX097/index.md)

## Alternate terms

project only memory visibility · Agent Context Repository & Workspace Profiles · Memory Scope Toggle · Context and Memory Design

## Sources

[Agentic UX Patterns · Agent Context Repository & Workspace Profiles](<https://agenticuxpatterns.com/patterns/context-repository-profile-store>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Memory Scope Toggle](<https://aiuxplayground.com/pattern/memory-scope-toggle#evidence>) · Public — The Evidence section compares product implementations.

[Voice of AI · Context and Memory Design](<https://www.voiceofai.io/chapters/context-and-memory>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

## Product examples

[AI UX Playground · ChatGPT UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/chatgpt/personalization>) · Linked review

[AI UX Playground · ChatGPT vs Claude vs Perplexity: Personalization & Memory UX](<https://aiuxplayground.com/teardowns/compare/personalization-memory>) · Linked review

[AI UX Playground · Claude UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/claude/personalization>) · Linked review

[AI UX Playground · Granola Teardown: AI Meeting Notes Without a Bot](<https://aiuxplayground.com/teardowns/granola/meeting-notes>) · Linked review

[AI UX Playground · Perplexity UX Teardown: Personalization & memory](<https://aiuxplayground.com/teardowns/perplexity/personalization>) · Linked review
