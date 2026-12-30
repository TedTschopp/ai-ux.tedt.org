# UX359 · Workflow builder

Agent coordination

Arrange triggers, actions and decision points visually so a user can inspect and change the process before it runs.

[Canonical page](https://ai-ux.tedt.org/patterns/UX359/) · [JSON](https://ai-ux.tedt.org/patterns/UX359/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX359)

Separate editing from execution.

Show plan → Arrange the steps → Plan saved

Use Tab to reach Edit workflow. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A side-effect-free preview may update immediately.

## Portable code

[ux-rundown-flow](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Separate editing from execution. Offer keyboard controls for reordering and validate review dependencies before saving a runnable plan.

## Editing runs the workflow

**Impact.** A draft reorder can trigger effects the producer never approved.

**How to check.** Move one step and inspect the action log for a start event.

**Correction.** Split plan editing, validation and starting into distinct actions.

**Regression test.** Reorder and cancel a step. Assert zero run requests.

**Example severity.** High

**Check for false alarms.** A side-effect-free preview may update immediately.

Autonomous agent behavior · Consent

## Review can follow export

**Impact.** An unchecked script could enter the delivery queue.

**How to check.** Try moving the review after export using the keyboard.

**Correction.** Offer move controls, announce the new order and block invalid dependencies.

**Regression test.** Place review last. Check the warning and confirm the prior plan remains intact.

**Example severity.** Medium

**Check for false alarms.** An export into a private review workspace may precede approval.

Accessibility · Trust

## Related patterns

[UX361](../UX361/index.md) · [UX377](../UX377/index.md) · [UX515](../UX515/index.md)

## Alternate terms

review workflow order before a run · Workflow · Flow Builder · AI Chat / Workflow Builder · Designing for AI agents: 6 UX patterns · Delegation loop · Scaffolding (Part 1)

## Sources

[AI UX Playground · Workflow Builder](<https://aiuxplayground.com/pattern/workflow-builder#evidence>) · Public — The Evidence section compares product implementations.

[The Shape of AI · Workflow](<https://www.shapeof.ai/patterns/workflow>) · Public — The Examples section follows the pattern guidance.

[affectUI · Flow Builder](<https://www.affectui.com/components/flow-builder>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · AI Chat / Workflow Builder](<https://www.affectui.com/screens/ai-chat-workflow>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Workflow Builder](<https://www.affectui.com/screens/workflow-builder>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · Designing for AI agents: 6 UX patterns](<https://aiuxplayground.com/guides/designing-ai-agents#4-workflow-builder-user-defined-automation>) · Public — Opens the relevant section in the illustrated guide.

[Agent Experiences · Delegation loop](<https://www.agentexperiences.com/applications/delegation>) · Public

[AI Interfaces course · Scaffolding (Part 1)](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 18 in the public outline.
