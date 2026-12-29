# UX094 · Preference profile

Context and personalization

Keep personal preferences in a visible profile so users can update the defaults applied to later work.

[Canonical page](https://ai-ux.tedt.org/patterns/UX094/) · [JSON](https://ai-ux.tedt.org/patterns/UX094/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX094)

Show the profile default and any one-time override together.

Distances in miles → Two different scopes → Profile saved

Use Tab to reach Preview kilometers. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A confirmed accessibility or project requirement may take priority.

## Portable code

[ux-profile-defaults](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Show the profile default and any one-time override together. Preview the consequence of changing one and provide a way to restore the other.

## Invisible override

**Impact.** Changing a setting appears ineffective because a plan keeps its own value.

**How to check.** Compare the stored preference, local override and displayed result.

**Correction.** Label the effective value and its source, with a way to clear a local choice.

**Regression test.** Set the profile to kilometers while a plan uses miles. Both sources should be named.

**Example severity.** Medium

**Check for false alarms.** A confirmed accessibility or project requirement may take priority.

Accessibility · Trust

## Local edit becomes global

**Impact.** A single itinerary changes future defaults without consent.

**How to check.** Inspect profile writes following a task-only setting change.

**Correction.** Use separate save targets and preview which plans will change.

**Regression test.** Set a one-plan override and check that a new project still uses the profile.

**Example severity.** High

**Check for false alarms.** Editing in the profile itself is an intentional global action.

Privacy · Consent

## Related patterns

[UX093](../UX093/index.md) · [UX095](../UX095/index.md) · [UX090](../UX090/index.md)

## Alternate terms

personal default versus override · User Preference & Personal Context Profiles · Settings / Preferences · Configure System · Personalization

## Sources

[Agentic UX Patterns · User Preference & Personal Context Profiles](<https://agenticuxpatterns.com/patterns/user-preference-context-profiles>) · Public — Dustin Kirk’s interactive example.

[affectUI · Settings / Preferences](<https://www.affectui.com/screens/settings-preferences>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Configure System](<https://ai-interaction.com/atlas/task/human_configure>) · Public — See the example and design guidance for this action.

[Aiverse · Personalization](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.
