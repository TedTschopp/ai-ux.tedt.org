# UX265 · Data request with purpose

Data and consent

Explain what information a feature needs, why it is needed and how the user benefits from sharing it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX265/) · [JSON](https://ai-ux.tedt.org/patterns/UX265/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX265)

Explain a data dependency before a request reaches the user, especially when the task can work with less information.

Date needed → Calendar or manual date → Departures and access count

Tab between entering the day and reading the event date. Read the resulting calendar field count aloud with assistive technology.

An ongoing calendar sync may need more than one date. Explain that separate job and its scope before connecting it.

## Portable code

[ux-purpose-request](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

A departure search needs a day. Tell the traveler what that date enables and let them enter it without connecting a calendar.

## A generic request hides the purpose

**Impact.** A traveler has to guess what granting access will enable.

**How to check.** Open the request without preceding help and read its accessible description.

**Correction.** State the needed item and the feature it enables before requesting access.

**Regression test.** Confirm that the notice identifies one date and a departure search.

**Example severity.** Medium

**Check for false alarms.** A visible, associated explanation can supply the purpose outside the button.

Trust · Consent · Accessibility

## Manual entry still imports a calendar

**Impact.** Unrelated meetings enter the planner even though a typed date suffices.

**How to check.** Count the fields read on the manual path and check the source of each.

**Correction.** Give the manual route its own path with no calendar operation.

**Regression test.** Select the typed date. Expect zero calendar fields and usable departures.

**Example severity.** High

**Check for false alarms.** Existing local date values do not prove a new calendar read.

Privacy · Autonomous agent behavior

## Related patterns

[UX268](../UX268/index.md) · [UX269](../UX269/index.md) · [UX276](../UX276/index.md)

## Alternate terms

why ask for data · Convert User Needs to Data Needs · Consent · Consent and privacy

## Sources

[AgenticPath · Convert User Needs to Data Needs](<https://www.agenticpathdesign.com/ai-patterns/convert-user-needs-to-data-needs>) · Public — Sharang Sharma’s GenAI design guidance.

[The Shape of AI · Consent](<https://www.shapeof.ai/patterns/consent>) · Public — The Examples section follows the pattern guidance.

[Agent Experiences · Consent and privacy](<https://www.agentexperiences.com/axd/design-principles>) · Public
