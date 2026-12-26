# UX273 · Consent history

Data and consent

Show when a permission was granted and how the service has used it since then.

[Canonical page](https://ai-ux.tedt.org/patterns/UX273/) · [JSON](https://ai-ux.tedt.org/patterns/UX273/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX273)

Use history when a grant, a later action and a revocation happen at different times.

Grant recorded → Lookup recorded → Permission withdrawn → Activity history

Open history by keyboard. Navigate the ordered list and verify the time, action and purpose in reading order.

A grant with no activity should show no use events. Respect any documented history retention limits.

## Portable code

[ux-consent-history](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Record the purpose and time of each use with a stable subject. Show activity in order. Keep the permission event distinct from later reads and avoid storing raw payloads.

## A setting replaces the activity history

**Impact.** Someone cannot tell whether a past grant was actually used.

**How to check.** Compare the current off state with dated service events.

**Correction.** List grant, use and withdrawal in chronological reading order.

**Regression test.** Inspect the three entries after one fare lookup and revocation.

**Example severity.** Medium

**Check for false alarms.** A never-used permission can legitimately have no access events.

Trust · Accessibility

## Records from another trip appear in history

**Impact.** An activity view reveals information outside the current subject.

**How to check.** Switch trips and compare the timeline with each trip’s own history.

**Correction.** Filter by the authorized subject and include only time, action and purpose.

**Regression test.** Use Lake and Ridge separately. No company from the other plan should appear.

**Example severity.** High

**Check for false alarms.** A clearly authorized aggregate view can intentionally span subjects.

Privacy · Security

## Related patterns

[UX266](../UX266/index.md) · [UX271](../UX271/index.md) · [UX272](../UX272/index.md)

## Alternate terms

permission timeline · Show how consent has been used

## Sources

[IF Catalogue · Show how consent has been used](<https://catalogue.projectsbyif.com/patterns/show-how-consent-has-been-used/>) · Public
