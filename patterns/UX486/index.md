# UX486 · Location trigger

Progress and monitoring

Start an action on arrival or departure from a chosen area and show the places where that rule applies.

[Canonical page](https://ai-ux.tedt.org/patterns/UX486/) · [JSON](https://ai-ux.tedt.org/patterns/UX486/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX486)

Use a location trigger only when crossing a selected boundary is meaningful and authorized.

Choose a boundary → Sample rule armed → Permission withdrawn

Use Tab to reach Enable sample rule. Choose buttons with Enter or Space. Enable the sample rule by keyboard. Read the selected area and direction, then check the status after a simulated entry or revocation.

A purely manual check-in can continue without background location access when clearly separated.

## Portable code

[ux-location-trigger](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Use a location trigger only when crossing a selected boundary is meaningful and authorized. Explain the direction, area and action and keep the rule easy to disable.

## A location rule stays active after permission is withdrawn

**Impact.** An unwanted task can reveal a visit after tracking was turned off.

**How to check.** Revoke the simulated location permission between arming and arrival. Inspect pending commands and stored observations.

**Correction.** Recheck the rule and current permission at the event boundary and invalidate queued triggers on revocation.

**Regression test.** Withdraw permission, then simulate arrival. No action starts or stores a location event.

**Example severity.** High

**Check for false alarms.** A purely manual check-in can continue without background location access when clearly separated.

Privacy · Consent

## Each position sample counts as a fresh arrival

**Impact.** An ordinary pause inside a reserve can cause many duplicate tasks.

**How to check.** Send outside, inside, inside and outside samples for the same boundary and count starts.

**Correction.** Track transitions for the selected area and direction. Suppress repeats until a verified exit resets the state.

**Regression test.** One entry and two inside samples yield one run. A different area cannot rearm the selected rule.

**Example severity.** Medium

**Check for false alarms.** An explicitly recurring presence check can report several samples if the interval and purpose are clear.

Autonomous agent behavior · Privacy

## Related patterns

[UX212](../UX212/index.md) · [UX213](../UX213/index.md) · [UX485](../UX485/index.md)

## Alternate terms

allow one arrival event within a chosen area and revoke it · Location-based event

## Sources

[IF Catalogue · Location-based event](<https://catalogue.projectsbyif.com/patterns/location-based-event/>) · Public
