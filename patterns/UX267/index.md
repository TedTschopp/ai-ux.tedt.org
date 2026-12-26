# UX267 · Permission setup

Data and consent

Present relevant permissions together during initial setup and let the person choose an appropriate starting scope.

[Canonical page](https://ai-ux.tedt.org/patterns/UX267/) · [JSON](https://ai-ux.tedt.org/patterns/UX267/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX267)

Offer a starting scope when several optional capabilities are apparent at setup.

Optional access off → Select starting scope → Confirm planning permissions

Use Space on a starting mode. Confirm the pressed state and the list of enabled permissions before choosing Start planning.

A required feature may need a specific capability. Explain that dependency without enabling unrelated capabilities.

## Portable code

[ux-permission-setup](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Separate a manual path from timetable access. Keep unrelated location and contacts off even when the user enables schedule lookup.

## All optional permissions start enabled

**Impact.** A traveler discloses contacts and location by starting a basic plan.

**How to check.** Inspect first-run defaults before any user choice.

**Correction.** Initialize optional access off and publish the selected scope only after confirmation.

**Regression test.** Start manually with a fresh record. Expect all three optional permissions off.

**Example severity.** High

**Check for false alarms.** A restored choice may have been granted earlier. Check a fresh profile too.

Consent · Privacy

## One choice unlocks unrelated capabilities

**Impact.** The agent gains access beyond what was selected.

**How to check.** Enable timetable reads and compare all effective grants with the selected mode.

**Correction.** Map each mode to an explicit permission list with all other operations disabled.

**Regression test.** Choose timetable mode. Contacts and location must stay off.

**Example severity.** High

**Check for false alarms.** Two labels can describe one underlying operation. Confirm the actual resources.

Security · Autonomous agent behavior

## Related patterns

[UX268](../UX268/index.md) · [UX269](../UX269/index.md) · [UX270](../UX270/index.md)

## Alternate terms

permission setup scope · Agent consent and behaviour settings · Setting permissions up-front

## Sources

[AI Design Guide · Agent consent and behaviour settings](<https://www.aidesign.guide/agentic-ux-patterns/agent-consent-and-behaviour-settings>) · Public — Products include Quicken, Clay, ChatGPT.

[IF Catalogue · Setting permissions up-front](<https://catalogue.projectsbyif.com/patterns/setting-permissions-up-front/>) · Public
