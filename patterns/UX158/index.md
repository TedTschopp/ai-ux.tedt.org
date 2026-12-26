# UX158 · Action discovery for agents

Delegation and permissions

Publish a predictable catalog of actions so a person or their agent can identify what the service offers.

[Canonical page](https://ai-ux.tedt.org/patterns/UX158/) · [JSON](https://ai-ux.tedt.org/patterns/UX158/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX158)

Offer stable action IDs with plain descriptions, required inputs and current availability.

Ready → Find actions → Update catalog → Try old choice → Unavailable

Use Tab to reach Find actions. Activate with Enter or Space. Escape cancels where offered. Announce the change in Try old choice and keep focus inside the active panel.

Copy changes may keep a stable ID.

## Portable code

[ux-action-catalog](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Offer stable action IDs with plain descriptions, required inputs and current availability. Resolve an ID again just before use.

## Guessing a command by label

**Impact.** A helper can invoke a different operation.

**How to check.** Rename a visible action and inspect its dispatched ID.

**Correction.** Bind each choice to one unique action ID.

**Regression test.** Rename Check to Inspect. The same proof action should run.

**Example severity.** Medium

**Check for false alarms.** Copy changes may keep a stable ID.

Trust · Accessibility · Autonomous agent behavior

## Old menu after withdrawal

**Impact.** A retired action can receive a request.

**How to check.** Withdraw an action while its menu is open and try it again.

**Correction.** Refresh the catalog and explain unavailable actions.

**Regression test.** Withdraw proof. Expect zero calls from the old choice.

**Example severity.** Medium

**Check for false alarms.** A short-lived offer may carry a valid reservation.

Trust · Accessibility · Autonomous agent behavior

## Related patterns

[UX159](../UX159/index.md) · [UX161](../UX161/index.md) · [UX176](../UX176/index.md)

## Alternate terms

discover agent tools · Discover · Delegation loop

## Sources

[Agent Journey Map · Discover](<https://www.agentexperiences.com/axd/journey-map#discover>) · Public

[Agent Experiences · Delegation loop](<https://www.agentexperiences.com/applications/delegation>) · Public
