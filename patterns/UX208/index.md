# UX208 · Live background task list

Progress and monitoring

Keep running jobs accessible after the user leaves the original page, with state, owner and actions for each.

[Canonical page](https://ai-ux.tedt.org/patterns/UX208/) · [JSON](https://ai-ux.tedt.org/patterns/UX208/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX208)

Keep background jobs discoverable beyond the page that started them.

Field log → Background jobs → Same job restored

Use Tab to reach Leave field log. Choose buttons with Enter or Space. Use Tab to leave the detail, return through the named task and verify the owner. After reordering, pause by name.

A clearly identified foreground-only task may stop when the user leaves with confirmation.

## Portable code

[ux-background-list](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Keep background jobs discoverable beyond the page that started them. Bind status and available controls to the selected job and its owner.

## Changing pages makes a running job disappear

**Impact.** People may start a duplicate job when they cannot locate the first one.

**How to check.** Leave the launch view, change pages and look for the same job under its owner.

**Correction.** Read the task list from durable job records and provide a route back from the shared navigation.

**Regression test.** Leave and return. The same identifier, live status and owner are visible without another start.

**Example severity.** Medium

**Check for false alarms.** A clearly identified foreground-only task may stop when the user leaves with confirmation.

Accessibility · Autonomous agent behavior

## Pause targets the new occupant of an old row

**Impact.** The user can stop a different person’s work.

**How to check.** Refresh and sort the list between focus and activation. Compare the requested ID with the selected name.

**Correction.** Use a stable job ID and fresh authorization at activation. Restore focus to the same job after sorting.

**Regression test.** Move the selected job to a different row, then pause it. The other job stays active.

**Example severity.** High

**Check for false alarms.** An explicit multi-job pause can affect every named item after review.

Security · Autonomous agent behavior

## Related patterns

[UX206](../UX206/index.md) · [UX209](../UX209/index.md) · [UX210](../UX210/index.md)

## Alternate terms

return to running work without losing its owner or controls · Background/cloud agent sessions with PR status · Batch Processing Queue · Background task list · Agent Queue · Agent Task Queue · Agent / Tasks · Designing for AI agents: 6 UX patterns · Designing for Agent Work Nobody Is Watching

## Sources

[AI Design Guide · Background/cloud agent sessions with PR status](<https://www.aidesign.guide/agentic-ux-patterns/background-cloud-agent-sessions-with-pr-status>) · Public — Products include Cursor, Devin, Codex.

[AI UX Playground · Batch Processing Queue](<https://aiuxplayground.com/pattern/batch-processing-queue#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Background task list](<https://www.agentexperiences.com/axd/patterns#agent-task-list>) · Public

[affectUI · Agent Queue](<https://www.affectui.com/components/agent-queue>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Task Queue](<https://www.affectui.com/components/agent-task-queue>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Tasks](<https://www.affectui.com/screens/agent-tasks>) · Pro code — Public visual reference. Code requires Pro.

[AI UX Playground · Designing for AI agents: 6 UX patterns](<https://aiuxplayground.com/guides/designing-ai-agents#3-task-queue-manage-parallel-work>) · Public — Opens the relevant section in the illustrated guide.

[Agent Experiences · Designing for Agent Work Nobody Is Watching](<https://www.agentexperiences.com/blog/background-agent-work>) · Public
