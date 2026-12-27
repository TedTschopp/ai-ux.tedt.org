# UX385 · Agent releases

Agent coordination

Track versions of an agent so users can see which behavior changed, monitor rollout and restore an earlier version.

[Canonical page](https://ai-ux.tedt.org/patterns/UX385/) · [JSON](https://ai-ux.tedt.org/patterns/UX385/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX385)

Identify the deployed behavior, previous version and rollout scope.

Two versions → Check a small release → Pilot retained

Use Tab to reach Inspect rollout. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A manual release may follow an independently recorded decision.

## Portable code

[ux-release-track](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Identify the deployed behavior, previous version and rollout scope. Show a measured result and a verified rollback path before widening release.

## Unchecked expansion

**Impact.** A flawed model reaches every show without measured results.

**How to check.** Remove pilot health data and inspect the next rollout step.

**Correction.** Keep the current cohort stable and pause expansion when observations are absent.

**Regression test.** Remove the health report. Confirm deployment does not expand.

**Example severity.** Medium

**Check for false alarms.** A manual release may follow an independently recorded decision.

Autonomous agent behavior · Trust

## Rollback announced before confirmation

**Impact.** Editors may rely on a previous version that is not running.

**How to check.** Compare a rollback request with the service’s current version.

**Correction.** Update the version label only after a matching host receipt.

**Regression test.** Report errors, delay the rollback receipt and confirm the status waits.

**Example severity.** High

**Check for false alarms.** An explicit restoration request can be shown as pending.

Security · Trust

## Related patterns

[UX375](../UX375/index.md) · [UX384](../UX384/index.md) · [UX515](../UX515/index.md)

## Alternate terms

roll back a staged agent release after regression · Agent Versioning · Agent / Releases

## Sources

[AI UX Playground · Agent Versioning](<https://aiuxplayground.com/pattern/agent-versioning#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Agent / Releases](<https://www.affectui.com/screens/agent-releases>) · Pro code — Public visual reference. Code requires Pro.
