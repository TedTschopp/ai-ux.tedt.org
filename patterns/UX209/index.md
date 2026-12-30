# UX209 · Agent inbox

Progress and monitoring

Bring requests for input, progress reports and finished work from several agents into one inbox.

[Canonical page](https://ai-ux.tedt.org/patterns/UX209/) · [JSON](https://ai-ux.tedt.org/patterns/UX209/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX209)

Use a shared inbox for several agents when a person must distinguish requests from progress and completed work.

Calls for attention → Decision first → New owner must reply

Use Tab to reach Add three updates. Choose buttons with Enter or Space. Move through the inbox in reading order. Verify the decision comes first and focus stays with that request after refresh.

A chronological activity log may preserve time order if actionable requests have a separate entry point.

## Portable code

[ux-agent-inbox](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Use a shared inbox for several agents when a person must distinguish requests from progress and completed work. Keep the owner, due time and current decision together.

## Routine progress buries the only decision

**Impact.** A blocked count can miss its deadline while low-priority updates fill the first screen.

**How to check.** Add several progress reports behind a pending review and inspect the first visible and first spoken row.

**Correction.** Group by required action before freshness and retain the owner and due time for each unresolved request.

**Regression test.** Add three progress messages. The same unresolved request is first with its original due time.

**Example severity.** Medium

**Check for false alarms.** A chronological activity log may preserve time order if actionable requests have a separate entry point.

Accessibility · Autonomous agent behavior

## A reassigned request still accepts the old reviewer’s answer

**Impact.** A decision can be applied by someone who no longer owns it.

**How to check.** Transfer the review after opening the inbox and submit the older response against a fake service.

**Correction.** Check the active assignee and request revision before accepting the decision. Refresh stale replies as drafts.

**Regression test.** Transfer the task, then answer the original form. It must leave the question open for its new owner.

**Example severity.** High

**Check for false alarms.** A delegated backup reviewer may respond if current policy explicitly grants that access.

Security · Autonomous agent behavior

## Related patterns

[UX208](../UX208/index.md) · [UX210](../UX210/index.md) · [UX211](../UX211/index.md)

## Alternate terms

surface agent decisions ahead of routine status updates · Agent inbox: Needs input / Working / Completed · Agent / Inbox · Agent / Inbox Board

## Sources

[AI Design Guide · Agent inbox: Needs input / Working / Completed](<https://www.aidesign.guide/agentic-ux-patterns/agent-inbox-needs-input-working-completed>) · Public — Products include Claude Code, Warp, VS Code Copilot.

[affectUI · Agent Inbox](<https://www.affectui.com/components/agent-inbox>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Inbox](<https://www.affectui.com/screens/inbox>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Inbox Board](<https://www.affectui.com/screens/agent-inbox-board>) · Pro code — Public visual reference. Code requires Pro.
