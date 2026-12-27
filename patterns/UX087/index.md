# UX087 · Context handoff

Context and personalization

Transfer a compact task state to another session or agent when a working context runs out or changes hands.

[Canonical page](https://ai-ux.tedt.org/patterns/UX087/) · [JSON](https://ai-ux.tedt.org/patterns/UX087/index.json) · Release 0.14.0+66422c170f12

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX087)

Transfer the task, open questions and constraints in a small reviewed brief.

A new planning shift → Brief for the guide → Three fields delivered

Use Tab to reach Preview handoff. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A reviewed full-history transfer can be appropriate for an authorized recipient.

## Portable code

[ux-context-transfer](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Transfer the task, open questions and constraints in a small reviewed brief. Recheck the recipient and omit private background material.

## Transcript by default

**Impact.** A second assistant receives sensitive details unrelated to the next step.

**How to check.** Compare actual handoff fields with the preview.

**Correction.** Build a brief from an explicit list of needed fields.

**Regression test.** Seed a private note and verify it is absent from the received brief.

**Example severity.** High

**Check for false alarms.** A reviewed full-history transfer can be appropriate for an authorized recipient.

Privacy · Consent

## Approval travels with the brief

**Impact.** A different agent inherits permission granted to the original recipient.

**How to check.** Change the destination between preview and dispatch.

**Correction.** Check sender scope, recipient and revision when submitting the handoff.

**Regression test.** Swap recipients after approval. The receiving fixture should show zero new fields.

**Example severity.** High

**Check for false alarms.** A renamed agent may have the same verified identity.

Security · Autonomous agent behavior

## Related patterns

[UX084](../UX084/index.md) · [UX086](../UX086/index.md) · [UX097](../UX097/index.md)

## Alternate terms

compact agent handover · Agent Handover Briefs · Context Portability · Context Relay

## Sources

[Agentic UX Patterns · Agent Handover Briefs](<https://agenticuxpatterns.com/patterns/agent-handover-briefs>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Context Portability](<https://aiuxplayground.com/pattern/context-portability#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Context Relay](<https://www.affectui.com/components/context-relay>) · Pro code — Public visual reference. Code requires Pro.
