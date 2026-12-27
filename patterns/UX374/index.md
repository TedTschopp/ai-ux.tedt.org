# UX374 · Independent critique

Agent coordination

Assign a separate reviewer to challenge a draft or propose corrections before the author revises it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX374/) · [JSON](https://ai-ux.tedt.org/patterns/UX374/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX374)

Tie a critique to its reviewer and exact draft.

Draft ready → Compare reviewer and author → Critique recorded

Use Tab to reach Check reviewer. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A clearly identified self-check can be useful before independent review.

## Portable code

[ux-independent-editor](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Tie a critique to its reviewer and exact draft. Preserve the proposed change separately until the writer accepts it.

## Author counted as independent reviewer

**Impact.** One person’s judgment is presented as corroboration.

**How to check.** Compare reviewer and author IDs rather than display names.

**Correction.** Require a distinct reviewer when independence is claimed.

**Regression test.** Choose the author as reviewer and confirm the critique is held.

**Example severity.** Medium

**Check for false alarms.** A clearly identified self-check can be useful before independent review.

Trust · Autonomous agent behavior

## Comment silently changes the draft

**Impact.** The author loses control over which corrections are applied.

**How to check.** Compare the draft before and after recording feedback.

**Correction.** Keep feedback separate and bind it to the revision inspected.

**Regression test.** Change the draft during review. Confirm no old suggestion applies.

**Example severity.** High

**Check for false alarms.** A previously authorized automatic formatting pass can edit directly.

Autonomous agent behavior · Consent

## Related patterns

[UX373](../UX373/index.md) · [UX375](../UX375/index.md) · [UX502](../UX502/index.md)

## Alternate terms

distinguish an independent critique from self review · Critic-Actor · Evaluator-Optimizer

## Sources

[Agent Experiences · Critic-Actor](<https://www.agentexperiences.com/axd/patterns#critic-actor>) · Public

[Agent Experiences · Evaluator-Optimizer](<https://www.agentexperiences.com/axd/patterns#evaluator-optimizer>) · Public
