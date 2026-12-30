# UX515 · Agent-accessible actions

Agent coordination

Offer a documented set of actions another tool can call on someone’s behalf, with identifiable inputs and results.

[Canonical page](https://ai-ux.tedt.org/patterns/UX515/) · [JSON](https://ai-ux.tedt.org/patterns/UX515/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX515)

Describe inputs, scope, effects and return evidence for each action.

Available actions → Review create-draft inputs → Draft confirmed

Use Tab to reach Inspect contract. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

Public documentation may list commands unavailable to the viewer.

## Portable code

[ux-action-offer](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Describe inputs, scope, effects and return evidence for each action. Discovery grants no authority. Wait for a matching service result before displaying a completed change.

## Listing mistaken for authorization

**Impact.** A discovered action can run outside the current role.

**How to check.** Compare a listed action against the host’s current permission result.

**Correction.** Separate discovery from permission and recheck scope at invocation.

**Regression test.** Revoke permission between discovery and use. Assert no confirmed action.

**Example severity.** High

**Check for false alarms.** Public documentation may list commands unavailable to the viewer.

Security · Autonomous agent behavior

## No input or result contract

**Impact.** A caller cannot tell whether a draft exists or what is missing.

**How to check.** Omit the required title, then return an unrelated request ID.

**Correction.** Publish required fields and effects, then match the receipt to the request.

**Regression test.** Try a blank title and an old receipt. Neither should create a success state.

**Example severity.** Medium

**Check for false alarms.** A discovery-only entry may describe a future operation.

Trust · Autonomous agent behavior

## Related patterns

[UX359](../UX359/index.md) · [UX361](../UX361/index.md) · [UX384](../UX384/index.md)

## Alternate terms

document callable actions and their result receipts · Discover · Understand the offer · Delegation loop · Your Customers Are Choosing Their Own Interface Now · Public API · API / SDK

## Sources

[Agent Journey Map · Discover](<https://www.agentexperiences.com/axd/journey-map#discover>) · Public

[Agent Journey Map · Understand the offer](<https://www.agentexperiences.com/axd/journey-map#understand>) · Public

[Agent Experiences · Delegation loop](<https://www.agentexperiences.com/applications/delegation>) · Public

[Agent Experiences · Your Customers Are Choosing Their Own Interface Now](<https://www.agentexperiences.com/blog/customers-choosing-their-interface>) · Public — Worked scenario in the Agent Experiences blog.

[AI Interaction Atlas · Public API](<https://ai-interaction.com/atlas/touchpoints>) · Public — Find “Public API” in the touchpoint list.

[The Shape of AI · API / SDK](<https://www.shapeof.ai/patterns/api-sdk>) · Empty detail page — Published title only. No worked example was visible.
