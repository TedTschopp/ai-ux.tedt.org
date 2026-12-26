# UX174 · Upcoming action notice

Delegation and permissions

Warn that a consequential step is about to happen, with time and a clear way to intervene.

[Canonical page](https://ai-ux.tedt.org/patterns/UX174/) · [JSON](https://ai-ux.tedt.org/patterns/UX174/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX174)

Warn people before a scheduled change starts.

Scheduled → Warning → Pause or advance → Outcome

Keep Pause now reachable before the deadline. Announce the warning once and expose time as text.

An informational notice for a finished task needs no pause control.

## Portable code

[ux-action-notice](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Name the action and time left, with a reachable pause control. Coordinate the warning with the actual worker. Choose a lead time appropriate to the task.

## The warning follows the write

**Impact.** A warning cannot prevent a move that already happened.

**How to check.** Compare the first warning time to the earliest worker commit.

**Correction.** Reserve the warning period before the first write.

**Regression test.** At the warning, all three items must still be in Library.

**Example severity.** High

**Check for false alarms.** A completion receipt can appear after an action if clearly labeled.

Trust · Autonomous agent behavior

## A countdown offers no usable pause

**Impact.** Some people cannot intervene in time.

**How to check.** Try pausing with only the keyboard while observing the worker queue.

**Correction.** Provide a visible pause action and propagate it to the worker.

**Regression test.** Pause during the interval and check zero archived photos at the deadline.

**Example severity.** High

**Check for false alarms.** An informational notice for a finished task needs no pause control.

Accessibility · Autonomous agent behavior

## Related patterns

[UX173](../UX173/index.md) · [UX175](../UX175/index.md) · [UX192](../UX192/index.md)

## Alternate terms

warning before action · Notice of upcoming action

## Sources

[IF Catalogue · Notice of upcoming action](<https://catalogue.projectsbyif.com/patterns/notice-of-upcoming-action/>) · Public
