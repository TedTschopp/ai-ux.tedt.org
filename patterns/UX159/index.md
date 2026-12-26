# UX159 · Action requirements

Delegation and permissions

Describe inputs, units and prerequisites at the point where an action is selected, before attempting it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX159/) · [JSON](https://ai-ux.tedt.org/patterns/UX159/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX159)

Show the unit, allowed values and required stock before quoting.

Ready → Try quote → 30 cm · Matte → Quote ready

Use Tab to reach Try quote. Activate with Enter or Space. Escape cancels where offered. Announce the change in 30 cm · Matte and keep focus inside the active panel.

A fixed unit can be printed beside a locked field.

## Portable code

[ux-action-inputs](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Show the unit, allowed values and required stock before quoting. Preserve valid fields while correcting the missing ones.

## A number without a unit

**Impact.** The quote may describe a poster twice the intended size.

**How to check.** Enter a width with no unit and inspect the outgoing request.

**Correction.** Require an explicit unit or display the locked unit.

**Regression test.** Withhold the unit. A quote should wait.

**Example severity.** Medium

**Check for false alarms.** A fixed unit can be printed beside a locked field.

Accessibility · Trust · Autonomous agent behavior

## Guessing required materials

**Impact.** The first quote may price the wrong stock.

**How to check.** Omit stock and compare the selected options with the request body.

**Correction.** List missing inputs where the user can correct them.

**Regression test.** Choose 30 cm and matte. Expect one complete request.

**Example severity.** Medium

**Check for false alarms.** A named template can specify a visible default stock.

Accessibility · Trust · Autonomous agent behavior

## Related patterns

[UX158](../UX158/index.md) · [UX171](../UX171/index.md) · [UX176](../UX176/index.md)

## Alternate terms

missing measurement units · Understand the offer · Delegation loop

## Sources

[Agent Journey Map · Understand the offer](<https://www.agentexperiences.com/axd/journey-map#understand>) · Public

[Agent Experiences · Delegation loop](<https://www.agentexperiences.com/applications/delegation>) · Public
