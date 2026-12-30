# UX213 · Run window

Progress and monitoring

Constrain permitted execution to a time range and make the next eligible period visible.

[Canonical page](https://ai-ux.tedt.org/patterns/UX213/) · [JSON](https://ai-ux.tedt.org/patterns/UX213/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX213)

Restrict starts to the permitted window when timing matters.

Overnight window → Start permitted → Wait for opening

Use Tab to reach Try 00∶30. Choose buttons with Enter or Space. Read the allowed range and its zone before selecting a sample time. Verify that the next eligible start is announced for a blocked time.

A genuine split-day policy can exclude the early hours if those intervals are separately defined.

## Portable code

[ux-execution-window](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Restrict starts to the permitted window when timing matters. Identify the zone, whether the end is inclusive and the next eligible time.

## A window across midnight rejects its second half

**Impact.** Work permitted in the early morning is incorrectly deferred for another day.

**How to check.** Evaluate a 22∶00–02∶00 rule at 00∶30 in the schedule’s zone.

**Correction.** Normalize the local time and use a wraparound interval with the intended calendar and zone.

**Regression test.** At 00∶30 a window opened at 22∶00 remains eligible until 02∶00.

**Example severity.** Medium

**Check for false alarms.** A genuine split-day policy can exclude the early hours if those intervals are separately defined.

Autonomous agent behavior · Trust

## A job starts at the excluded end of a window

**Impact.** Work can run during a period reserved for another activity.

**How to check.** Inject an event at the exact end and compare both the visible decision and actual scheduler result.

**Correction.** Use the same start-inclusive and end-exclusive rule in preview and dispatch. Show when the next window opens.

**Regression test.** At 02∶00 an overnight rule ending at 02∶00 rejects the start and identifies 22∶00 as the next opening.

**Example severity.** High

**Check for false alarms.** A published inclusive endpoint is valid if neighboring windows do not overlap.

Autonomous agent behavior · Security

## Related patterns

[UX212](../UX212/index.md) · [UX214](../UX214/index.md) · [UX486](../UX486/index.md)

## Alternate terms

respect start and end boundaries of an overnight run window

## Sources

[affectUI · Run Window](<https://www.affectui.com/components/run-window>) · Pro code — Public visual reference. Code requires Pro.
