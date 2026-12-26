# UX246 · Responsibility labels

Evidence and trust

Distinguish who requested, authorized and performed an action in the record of a task.

[Canonical page](https://ai-ux.tedt.org/patterns/UX246/) · [JSON](https://ai-ux.tedt.org/patterns/UX246/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX246)

Show who requested, authorized and performed an action with its precise scope.

Request → Limited authorization → Executor identified

Use Tab to reach Read request. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

One person can legitimately fill both roles with separate records.

## Portable code

[ux-action-roles](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Show who requested, authorized and performed an action with its precise scope. Keep missing roles visible.

## Initiator named as approver

**Impact.** A request appears to grant its own permission.

**How to check.** Compare actor labels with separate request and grant events.

**Correction.** Resolve each role from the relevant event and show absent grants.

**Regression test.** Remove the grant and check that the approver becomes unknown.

**Example severity.** High

**Check for false alarms.** One person can legitimately fill both roles with separate records.

Consent · Autonomous agent behavior · Trust

## Invisible automated action

**Impact.** The reviewer appears to have made a change performed by a tool.

**How to check.** Compare the activity line with the execution receipt.

**Correction.** Show the actual executor alongside the scope of authorization.

**Regression test.** Authorize a draft only. The record should show the helper prepared it and no release occurred.

**Example severity.** High

**Check for false alarms.** A person can act directly without automation.

Consent · Autonomous agent behavior · Trust

## Related patterns

[UX176](../UX176/index.md) · [UX226](../UX226/index.md) · [UX241](../UX241/index.md)

## Alternate terms

separate requester approver executor · Activity Timeline & Audit Log · Responsibility Attribution · Audit Trail

## Sources

[Agentic UX Patterns · Activity Timeline & Audit Log](<https://agenticuxpatterns.com/patterns/activity-timeline-audit-log>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Responsibility Attribution](<https://aiuxplayground.com/pattern/responsibility-attribution#evidence>) · Public — The Evidence section compares product implementations.

[AI UX Playground · Audit Trail](<https://aiuxplayground.com/pattern/audit-trail#evidence>) · Public — The Evidence section compares product implementations.
