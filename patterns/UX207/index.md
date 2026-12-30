# UX207 · Activity history

Progress and monitoring

Record the sequence of events, who initiated each change, when it happened and its outcome.

[Canonical page](https://ai-ux.tedt.org/patterns/UX207/) · [JSON](https://ai-ux.tedt.org/patterns/UX207/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX207)

Use an activity history for changes whose actor, order or outcome matters.

Count history → Rejected change logged → Latest count retained

Use Tab to reach Reject a change. Choose buttons with Enter or Space. Read the event labels and times in sequence. After a late event arrives, check the current row and its actor without relying on color.

An attempted operation can appear in an audit history if its result is explicit.

## Portable code

[ux-event-history](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Use an activity history for changes whose actor, order or outcome matters. Record each event once with a stable identity and a clear result.

## A failed edit appears in history as a successful change

**Impact.** An investigator can blame the wrong person or use a value that was never saved.

**How to check.** Reject a staged update and compare its history entry with the actual stored count.

**Correction.** Keep actor, timestamp and outcome on each event and derive current state from confirmed events.

**Regression test.** Reject the edit. The attempt is attributed to its actor and the confirmed count stays unchanged.

**Example severity.** Medium

**Check for false alarms.** An attempted operation can appear in an audit history if its result is explicit.

Security · Trust

## Delivery order rewrites the event sequence

**Impact.** An older acknowledgement can erase a newer change or invert responsibility.

**How to check.** Send the same two events in opposite orders with different sequence numbers and identical display times.

**Correction.** Order by the authoritative sequence and deduplicate by ID. Preserve both event time and actor.

**Regression test.** An older event arrives last. The newest confirmed state remains current and the history shows both events once.

**Example severity.** Medium

**Check for false alarms.** A log labeled arrival order may sort by receipt time if source chronology is available separately.

Autonomous agent behavior · Trust

## Related patterns

[UX205](../UX205/index.md) · [UX206](../UX206/index.md) · [UX211](../UX211/index.md)

## Alternate terms

audit who changed a record and what actually succeeded · Activity Timeline & Audit Log · Audit Trail · Activity log · Action audit and undo · Agent Activity Log · Agent / Activity

## Sources

[Agentic UX Patterns · Activity Timeline & Audit Log](<https://agenticuxpatterns.com/patterns/activity-timeline-audit-log>) · Public — Dustin Kirk’s interactive example.

[AI UX Playground · Audit Trail](<https://aiuxplayground.com/pattern/audit-trail#evidence>) · Public — The Evidence section compares product implementations.

[IF Catalogue · Activity log](<https://catalogue.projectsbyif.com/patterns/activity-log/>) · Public

[Agent Experiences · Action audit and undo](<https://www.agentexperiences.com/axd/patterns#action-audit-undo>) · Public

[affectUI · Agent Activity Log](<https://www.affectui.com/components/agent-activity-log>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Activity](<https://www.affectui.com/screens/agent-activity>) · Pro code — Public visual reference. Code requires Pro.
