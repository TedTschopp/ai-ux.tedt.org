# UX212 · Schedule a task

Progress and monitoring

Define when a task should run, how it repeats and how to disable or change the next run.

[Canonical page](https://ai-ux.tedt.org/patterns/UX212/) · [JSON](https://ai-ux.tedt.org/patterns/UX212/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX212)

Use a recurring schedule for repeated work that can run without a person present.

Daily count → Review next start → One daily rule

Use Tab to reach Preview change. Choose buttons with Enter or Space. Use the time selector with the keyboard, inspect the next occurrence and tab to Apply or Turn off. Verify the disabled state in text.

A second independent schedule is valid when it was explicitly created and named.

## Portable code

[ux-task-schedule](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Use a recurring schedule for repeated work that can run without a person present. Show the time zone, repeat rule and next occurrence before saving.

## Changing a schedule creates a duplicate run

**Impact.** Two workers can start the same count and spend the allowance twice.

**How to check.** Edit the next start while a prior alarm is pending. Inspect the active trigger identifiers and times.

**Correction.** Replace the existing rule under one stable identity. Show the next start in the schedule’s declared zone.

**Regression test.** Change the hour and apply it once. Only one daily rule remains and the earlier trigger is obsolete.

**Example severity.** Medium

**Check for false alarms.** A second independent schedule is valid when it was explicitly created and named.

Autonomous agent behavior · Consent

## A disabled schedule starts one more job

**Impact.** Background work continues after the person has withdrawn permission.

**How to check.** Turn off the schedule while one trigger is already queued and let that trigger reach the worker.

**Correction.** Invalidate pending occurrences and recheck enablement and revision immediately before starting.

**Regression test.** Disable the rule, deliver its old occurrence and verify zero starts and no next run.

**Example severity.** High

**Check for false alarms.** A job already in execution might need a separate Stop action with its state clearly shown.

Autonomous agent behavior · Consent

## Related patterns

[UX213](../UX213/index.md) · [UX214](../UX214/index.md) · [UX486](../UX486/index.md)

## Alternate terms

preview a recurring task and cancel its next occurrence · Scheduled actions and automation triggers · Scheduled Tasks & Recurring Actions · Scheduled Runs · Agent / Schedules · Scheduling

## Sources

[AI Design Guide · Scheduled actions and automation triggers](<https://www.aidesign.guide/agentic-ux-patterns/scheduled-actions-and-automation-triggers>) · Public — Products include ChatGPT, Gemini, Devin.

[AI UX Playground · Scheduled Tasks & Recurring Actions](<https://aiuxplayground.com/pattern/scheduled-tasks#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Scheduled Runs](<https://www.affectui.com/components/scheduled-runs>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Schedules](<https://www.affectui.com/screens/agent-schedules>) · Pro code — Public visual reference. Code requires Pro.

[Aiverse · Scheduling](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[Aiverse · Copilot's automations scheduling](<https://aiverse.design/browse/copilot-automations-scheduling>) · Tagged example

[Aiverse · Manus scheduling a task](<https://aiverse.design/browse/manuss-scheduling-task>) · Tagged example
