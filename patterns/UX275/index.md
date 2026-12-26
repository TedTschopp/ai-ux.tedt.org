# UX275 · Group consent

Data and consent

Collect decisions from affected members and show whose approval is still needed for a shared choice.

[Canonical page](https://ai-ux.tedt.org/patterns/UX275/) · [JSON](https://ai-ux.tedt.org/patterns/UX275/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX275)

Collect individual decisions before sharing a plan that contains information about more than one person.

Two votes needed → Pending or declined → Agreement for this plan → Blocked or shared

Tab to each simulated voter action. Read each traveler’s decision in text and check that a blocked transfer is announced.

If one verified delegate can act for someone else, confirm the scope and validity of that representation. The organizer role alone is insufficient.

## Portable code

[ux-group-consent](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Track each affected traveler separately for the current revision. A missing vote stays pending. A decline blocks this group transfer. Ask again if the shared plan changes.

## The organizer decides for everyone

**Impact.** An agent shares the plan before all affected people decide.

**How to check.** Record only the organizer’s vote and attempt a transfer.

**Correction.** Require a current decision from each affected member and show who is pending.

**Regression test.** Mira agrees alone. Sharing stays blocked until Sol also agrees.

**Example severity.** Medium

**Check for false alarms.** A documented delegate may hold authority for another person.

Consent · Autonomous agent behavior

## A decline or stale vote counts as approval

**Impact.** An objection is ignored or a different itinerary inherits permission.

**How to check.** Try a decline, then change the plan revision with old votes.

**Correction.** Evaluate each decision against the active revision. Treat refusal and missing decisions separately.

**Regression test.** Block a decline and a vote on an old revision. Two current approvals allow one transfer.

**Example severity.** High

**Check for false alarms.** A spelling correction may leave the reviewed revision unchanged.

Consent · Trust · Security

## Related patterns

[UX269](../UX269/index.md) · [UX274](../UX274/index.md) · [UX280](../UX280/index.md)

## Alternate terms

all travelers approval · Group decision

## Sources

[IF Catalogue · Group decision](<https://catalogue.projectsbyif.com/patterns/group-decision/>) · Public
