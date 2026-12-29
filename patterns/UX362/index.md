# UX362 · Save a workflow as a skill

Agent coordination

Package a successful sequence of actions for reuse and make it available from a skills library.

[Canonical page](https://ai-ux.tedt.org/patterns/UX362/) · [JSON](https://ai-ux.tedt.org/patterns/UX362/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX362)

Keep only validated steps and named input slots.

Finished rehearsal → Choose what to save → Recipe saved

Use Tab to reach Review recipe. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

Named placeholders may describe required inputs.

## Portable code

[ux-skill-recipe](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Keep only validated steps and named input slots. Exclude the original transcript, participant details and one-time permissions.

## Session saved inside a skill

**Impact.** Guest notes travel to everyone who reuses the recipe.

**How to check.** Inspect a saved package for sample text, identities and one-time permissions.

**Correction.** Export an allowlist of reviewed step definitions and empty input slots.

**Regression test.** Add a unique private note. Check that it appears nowhere in the exported recipe.

**Example severity.** High

**Check for false alarms.** Named placeholders may describe required inputs.

Privacy · Consent

## Failed run becomes a trusted recipe

**Impact.** Others repeat an unfinished sequence that looks proven.

**How to check.** Follow a failed rehearsal into the skills library.

**Correction.** Require a successful rehearsal for a ready label and preserve drafts separately.

**Regression test.** Stop before review and verify the recipe stays unavailable for execution.

**Example severity.** Medium

**Check for false alarms.** An explicitly labeled draft may be retained for editing.

Trust · Autonomous agent behavior

## Related patterns

[UX361](../UX361/index.md) · [UX381](../UX381/index.md) · [UX515](../UX515/index.md)

## Alternate terms

save a reusable skill without guest data · Agent / Skills

## Sources

[AI Design Guide · Save a workflow as a skill](<https://www.aidesign.guide/agentic-ux-patterns/save-a-workflow-as-a-skill>) · Public — Products include ChatGPT, Shopify Sidekick.

[affectUI · Agent / Skills](<https://www.affectui.com/screens/agent-skills>) · Pro code — Public visual reference. Code requires Pro.
