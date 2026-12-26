# UX254 · Failure disclosure

Feedback and recovery

Name what failed and what the system already did, especially when a task involved external changes.

[Canonical page](https://ai-ux.tedt.org/patterns/UX254/) · [JSON](https://ai-ux.tedt.org/patterns/UX254/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX254)

Use separate statuses for an order and its receipt. Distinguish a confirmed failure from a missing response.

Order recorded → Receipt delivery fails → Explain both outcomes → Resend only the receipt

Activate Send receipt with Enter. Check that Resend receipt receives focus, the status is announced and the receipt count updates after Space.

When the order status itself is unknown, check it before claiming it was saved. Do not expose internal logs or personal contact details.

## Portable code

[ux-failure-disclosure](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

Say which step failed, which changes are already durable and what the next action will repeat. Show uncertainty when the result is unknown.

## A notification failure looks like a failed transaction

**Impact.** Someone can repeat an order to get a missing confirmation.

**How to check.** Fail only the notification after an order is saved. Compare the message with the service trace.

**Correction.** Name the successful and unsuccessful steps. Scope the retry to the notification.

**Regression test.** Simulate a lost receipt. Retry and expect one order and one delivered receipt.

**Example severity.** High

**Check for false alarms.** A transaction that actually rolled back can legitimately require full resubmission.

Trust · Autonomous agent behavior

## An unknown result is described as a confirmed failure

**Impact.** An agent can repeat a completed operation without checking it.

**How to check.** Drop the status response while keeping the existing receipt and inspect the wording.

**Correction.** Explain the missing confirmation and offer to check the original request.

**Regression test.** Run the linked safe retry case. A timeout must lead to reconciliation before another change.

**Example severity.** High

**Check for false alarms.** A definitive rejection before any changes can be described directly.

Trust · Security

## Related patterns

[UX257](../UX257/index.md) · [UX255](../UX255/index.md) · [UX207](../UX207/index.md)

## Alternate terms

receipt failed · order saved but email failed · explain a failure · Safe Failure States · Design for AI error states · The Eight States Every AI Feature Needs Before Launch · Plan for mistakes · Error states & recovery

## Sources

[Agentic UX Patterns · Safe Failure States](<https://agenticuxpatterns.com/patterns/safe-failure-states>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Failure Disclosure](<https://aiuxplayground.com/pattern/failure-disclosure#evidence>) · Public — The Evidence section compares product implementations.

[AgenticPath · Design for AI error states](<https://www.agenticpathdesign.com/ai-patterns/design-for-ai-error-states>) · Public — Sharang Sharma’s GenAI design guidance.

[AI UX Playground · The Eight States Every AI Feature Needs Before Launch](<https://aiuxplayground.com/guides/ai-feature-launch-states#error>) · Public — Opens the relevant section in the illustrated guide.

[Agent Experiences · Plan for mistakes](<https://www.agentexperiences.com/axd/design-principles>) · Public

[Aiverse · Error states & recovery](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[AI UX Playground · How to Design an AI Feature: Step-by-Step](<https://aiuxplayground.com/guides/how-to-design-an-ai-feature>) · Linked review
