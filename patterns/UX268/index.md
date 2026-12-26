# UX268 · Just-in-time consent

Data and consent

Request access when a user reaches the feature that needs it, with enough context for a meaningful choice.

[Canonical page](https://ai-ux.tedt.org/patterns/UX268/) · [JSON](https://ai-ux.tedt.org/patterns/UX268/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX268)

Ask at the moment a person requests a location-dependent task.

Browse trip → Request nearby stops → Single lookup or manual alternative → Departure selected

Press Enter to open the itinerary and find nearby stops. Focus should move to the manual alternative. Verify the prompt count before and after the action.

An already valid grant may permit a lookup without another prompt. Verify its scope and expiry before treating the missing prompt as a failure.

## Portable code

[ux-timely-consent](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Browsing an itinerary needs no location. Explain the benefit when the traveler asks for nearby stops. Keep manual station entry usable after a refusal.

## A location prompt appears before the feature

**Impact.** The person cannot judge why the application needs a location.

**How to check.** Open a stored plan with no lookup and count location prompts.

**Correction.** Delay the question until the person asks to find nearby stops.

**Regression test.** Opening the saved trip shows zero prompts. Find nearby stops to see the request.

**Example severity.** Medium

**Check for false alarms.** Opening a direct nearby-search link can itself request the feature.

Consent · Trust

## Manual planning is blocked after refusal

**Impact.** Someone unable or unwilling to share a location loses an unrelated task.

**How to check.** Refuse location and complete the trip using only the keyboard.

**Correction.** Keep a station entry path available and restrict temporary permission to one lookup.

**Regression test.** Choose the saved station and check the departure. A one-time lookup must leave no standing grant.

**Example severity.** High

**Check for false alarms.** A live tracking feature can depend on a location. Verify that a manual alternative actually fits this task.

Accessibility · Privacy · Consent

## Related patterns

[UX265](../UX265/index.md) · [UX267](../UX267/index.md) · [UX178](../UX178/index.md)

## Alternate terms

permission at point of use · Consent · Scoped permission

## Sources

[The Shape of AI · Consent](<https://www.shapeof.ai/patterns/consent>) · Public — The Examples section follows the pattern guidance.

[IF Catalogue · Just-in-time consent](<https://catalogue.projectsbyif.com/patterns/just-in-time-consent/>) · Public

[Agent Experiences · Scoped permission](<https://www.agentexperiences.com/axd/patterns#scoped-permission>) · Public
