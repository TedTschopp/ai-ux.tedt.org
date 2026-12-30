# UX485 · Alert sensitivity controls

Progress and monitoring

Group repeated notifications and let users adjust the threshold at which a monitoring event becomes an alert.

[Canonical page](https://ai-ux.tedt.org/patterns/UX485/) · [JSON](https://ai-ux.tedt.org/patterns/UX485/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX485)

Use sensitivity controls when repeated observations can swamp a person’s attention.

Minimum flock size → One grouped notice → Priority alert retained

Use Tab to reach Apply and receive sightings. Choose buttons with Enter or Space. Change the minimum with arrow keys and inspect its text value. Confirm that one grouped notice identifies the number of sightings.

Distinct events outside the grouping interval may each deserve a notice.

## Portable code

[ux-alert-threshold](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Use sensitivity controls when repeated observations can swamp a person’s attention. Group duplicates and explain which signals bypass the chosen threshold.

## An alert storm ignores a chosen threshold

**Impact.** People may mute every notification to escape repeated interruptions.

**How to check.** Select a higher threshold, replay three updates from the same flock and count separate notices.

**Correction.** Apply the chosen threshold before notifying and combine related events within a stated window.

**Regression test.** Three qualifying updates for one flock produce one grouped notice with the total. Small flocks remain quiet.

**Example severity.** Medium

**Check for false alarms.** Distinct events outside the grouping interval may each deserve a notice.

Accessibility · Consent

## A low-noise setting hides a priority warning

**Impact.** Suppressing routine activity can also hide a blocked instrument.

**How to check.** Raise the ordinary threshold and then inject a designated priority event into a test sink.

**Correction.** Separate ordinary sensitivity from priority routes and show the exception before applying a change.

**Regression test.** A priority sensor warning appears once with its reason even when every small flock stays quiet.

**Example severity.** Medium

**Check for false alarms.** A channel explicitly muted for every event can suppress warnings if a responsible fallback is defined.

Autonomous agent behavior · Trust

## Related patterns

[UX209](../UX209/index.md) · [UX210](../UX210/index.md) · [UX486](../UX486/index.md)

## Alternate terms

group repeated sightings without silencing a priority alert · Settings / Notifications · Notification Stack · Monitor

## Sources

[affectUI · Settings / Notifications](<https://www.affectui.com/screens/settings-notifications>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Notification Stack](<https://www.affectui.com/components/notification-stack>) · Free code — Public visual reference. Free component code.

[AI Interaction Atlas · Monitor](<https://ai-interaction.com/atlas/task/task_monitor>) · Public — See the example and design guidance for this action.
