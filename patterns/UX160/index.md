# UX160 · Delegation receipt

Delegation and permissions

Show on whose behalf an agent acts, which permissions it holds and what service will accept that authority.

[Canonical page](https://ai-ux.tedt.org/patterns/UX160/) · [JSON](https://ai-ux.tedt.org/patterns/UX160/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX160)

Show the person, helper, service, task and limits on the receipt.

Ready → Inspect receipt → Try print desk → Different service

Use Tab to reach Inspect receipt. Activate with Enter or Space. Escape cancels where offered. Announce the change in Try print desk and keep focus inside the active panel.

A single-user local tool may have no delegated identity.

## Portable code

[ux-delegation-receipt](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Show the person, helper, service, task and limits on the receipt. Recheck the same details at the destination.

## Only the helper is named

**Impact.** A reviewer cannot tell whose permission applies.

**How to check.** Switch the represented person while the receipt stays open.

**Correction.** Show principal and helper separately on the decision.

**Regression test.** Switch from Jo to Sol. The old receipt must fail.

**Example severity.** High

**Check for false alarms.** A single-user local tool may have no delegated identity.

Security · Privacy · Consent · Trust

## Approval follows the helper

**Impact.** A different service receives a private draft.

**How to check.** Change the destination and inspect transfer events.

**Correction.** Bind the service, operation and job to the receipt.

**Regression test.** Route the receipt to the print desk. Expect zero files.

**Example severity.** High

**Check for false alarms.** Two display names may refer to one service ID.

Security · Privacy · Consent · Trust

## Related patterns

[UX166](../UX166/index.md) · [UX178](../UX178/index.md) · [UX179](../UX179/index.md)

## Alternate terms

authority receipt · Authentication Chains · Delegate permissions · Prove it has permission · Your Shopper Said Yes to the Agent. Did the Store? · Delegate Authority

## Sources

[AI UX Playground · Authentication Chains](<https://aiuxplayground.com/pattern/authentication-chains#evidence>) · Public — The Evidence section compares product implementations.

[IF Catalogue · Delegate permissions](<https://catalogue.projectsbyif.com/patterns/delegate-permissions/>) · Public

[Agent Journey Map · Prove it has permission](<https://www.agentexperiences.com/axd/journey-map#authenticate>) · Public

[Agent Experiences · Your Shopper Said Yes to the Agent. Did the Store?](<https://www.agentexperiences.com/blog/shopper-permission-store-permission>) · Public

[AI Interaction Atlas · Delegate Authority](<https://ai-interaction.com/atlas/human>) · Public — Find “Delegate Authority” in the list.

## Product examples

[AI UX Playground · ChatGPT Wallet Teardown: Agent Payment Approval UX](<https://aiuxplayground.com/teardowns/chatgpt/wallet>) · Linked review
