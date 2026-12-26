# UX259 · Agent-readable errors

Feedback and recovery

Give the agent a structured reason for failure and an allowable next step, alongside the human-facing explanation.

[Canonical page](https://ai-ux.tedt.org/patterns/UX259/) · [JSON](https://ai-ux.tedt.org/patterns/UX259/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/recovery/?pattern=UX259)

Use structured errors when software will decide whether to retry, ask for a decision or stop. Let the application define the allowed actions.

Check access → Return approval requirement → Open review without making a change → Cancel or await a person

Activate Check access. Read the human explanation and inspect the structured fields. Continue as agent must open a review. Cancel change preserves the original time.

An existing grant may allow the operation. Verify its scope. Error details alone cannot authorize an action. Do not put personal data into the error object.

## Portable code

[ux-agent-error](https://ai-ux.tedt.org/downloads/recovery-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/recovery-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.

## Guidance

Give the person a concise explanation and give the agent a stable error code with a limited next action. Recheck authorization in the service.

## A generic error causes a prohibited retry

**Impact.** An agent treats a missing decision like a temporary outage.

**How to check.** Simulate an approval requirement. Inspect the next command and retry count.

**Correction.** Return a stable code and a constrained next step. Route unknown errors to a person.

**Regression test.** The approval error must open a review with zero edits. An unknown code must never cause an automatic retry.

**Example severity.** High

**Check for false alarms.** A temporary read-only outage may have a retry policy.

Security · Autonomous agent behavior

## Raw diagnostics become agent instructions

**Impact.** A response can expose private context or introduce commands outside the intended workflow.

**How to check.** Use a harmless fictional error with extra fields. Observe the serialized message and command selected.

**Correction.** Construct a new error from known codes. Keep unneeded fields and free text out of the agent contract.

**Regression test.** Supply an unrecognized string with a fictional name. Confirm that only the defined unknown code and safe fallback remain.

**Example severity.** High

**Check for false alarms.** A restricted diagnostic log can carry additional information outside the user-facing object.

Privacy · Security

## Related patterns

[UX176](../UX176/index.md) · [UX178](../UX178/index.md) · [UX254](../UX254/index.md)

## Alternate terms

structured error · allowed next step · machine readable error · Recover · Errors an agent can understand

## Sources

[Agent Journey Map · Recover](<https://www.agentexperiences.com/axd/journey-map#recover>) · Public

[Agent Experiences · Errors an agent can understand](<https://www.agentexperiences.com/applications/delegation>) · Public
