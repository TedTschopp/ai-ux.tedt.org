# UX238 · Evidence timeline

Evidence and trust

Show how new sources changed the system’s assessment over the course of a task.

[Canonical page](https://ai-ux.tedt.org/patterns/UX238/) · [JSON](https://ai-ux.tedt.org/patterns/UX238/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX238)

Let readers follow dated changes and the sources that caused them.

Initial record → Conflict arrived → Earlier snapshot

Use Tab to reach Add ledger. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A live summary can intentionally reflect the latest information.

## Portable code

[ux-evidence-timeline](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Let readers follow dated changes and the sources that caused them. Viewing an earlier point should leave the latest decision intact.

## Newest answer everywhere

**Impact.** Past assessments silently change when new material arrives.

**How to check.** Compare a saved revision before and after a conflicting source is added.

**Correction.** Store immutable snapshots with dates and source references.

**Regression test.** View the first event after a correction. Only evidence available then should appear.

**Example severity.** High

**Check for false alarms.** A live summary can intentionally reflect the latest information.

Accessibility · Trust

## Viewing rewinds the task

**Impact.** Inspecting history replaces the working judgment.

**How to check.** Navigate back and forth and inspect persisted status.

**Correction.** Separate inspection state from the active decision.

**Regression test.** Open the earlier event, return to today and verify the conflict is still open.

**Example severity.** High

**Check for false alarms.** An explicit restore can deliberately create a new revision.

Accessibility · Trust

## Related patterns

[UX236](../UX236/index.md) · [UX237](../UX237/index.md) · [UX226](../UX226/index.md)

## Alternate terms

history of a disputed claim · Belief Trail

## Sources

[affectUI · Belief Trail](<https://www.affectui.com/components/belief-trail>) · Pro code — Public visual reference. Code requires Pro.
