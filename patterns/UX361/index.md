# UX361 · Reusable workflow policies

Agent coordination

Provide reusable templates for repeatable tasks and the permission and approval rules that go with them.

[Canonical page](https://ai-ux.tedt.org/patterns/UX361/) · [JSON](https://ai-ux.tedt.org/patterns/UX361/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX361)

Show policy version, scope and inherited constraints before reuse.

Station rules → Check template scope → Rules copied

Use Tab to reach Inspect template. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

An explicit organization-wide policy can apply to both teams.

## Portable code

[ux-policy-template](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Show policy version, scope and inherited constraints before reuse. Ask for a current decision on any new grant.

## Borrowed permission

**Impact.** Copying an old plan can expose material to another team.

**How to check.** Compare the copied rule set with the source grants and recipient scope.

**Correction.** Copy constraints only and require fresh evidence of authority.

**Regression test.** Copy the template to another station. Check that no original grants survive.

**Example severity.** High

**Check for false alarms.** An explicit organization-wide policy can apply to both teams.

Security · Consent

## Archived rules appear current

**Impact.** A job can run under a withdrawn approval policy.

**How to check.** Inspect the version and status the editor uses on apply.

**Correction.** Show the active version and hold retired selections for review.

**Regression test.** Archive the selected version while the editor is open and try applying it.

**Example severity.** Medium

**Check for false alarms.** A read-only historical view can display old policies.

Autonomous agent behavior · Trust

## Related patterns

[UX359](../UX359/index.md) · [UX362](../UX362/index.md) · [UX515](../UX515/index.md)

## Alternate terms

apply a workflow policy without inheriting grants · Workflow & Policy Template Library

## Sources

[Agentic UX Patterns · Workflow & Policy Template Library](<https://agenticuxpatterns.com/patterns/workflow-policy-template-library>) · Public — Dustin Kirk’s interactive example.
