# UX214 · Capacity-aware scheduling

Progress and monitoring

Plot scheduled demand against a usage limit and move work to another time to avoid overloading a service.

[Canonical page](https://ai-ux.tedt.org/patterns/UX214/) · [JSON](https://ai-ux.tedt.org/patterns/UX214/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX214)

Compare total scheduled demand with a shared limit before committing a time.

Choose a count time → Eight is over capacity → Reservation held back

Use Tab to reach Try eight. Choose buttons with Enter or Space. Choose a time from the named options, read proposed usage and use the move action without dragging a bar. Check the revised hour in text.

A display explicitly labeled incremental demand may omit existing work if the total is also shown.

## Portable code

[ux-capacity-plan](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Compare total scheduled demand with a shared limit before committing a time. Preview alternatives and check the selected slot again at reservation.

## The capacity chart counts only the new request

**Impact.** Several individually small jobs can overload the same time slot.

**How to check.** Schedule a two-unit count on top of three units already booked under a four-unit limit.

**Correction.** Add existing and requested demand in the same unit before enabling a reservation. Offer an hour that fits.

**Regression test.** Three plus two exceeds four. The overloaded hour stays unbooked and the next valid hour is offered.

**Example severity.** Medium

**Check for false alarms.** A display explicitly labeled incremental demand may omit existing work if the total is also shown.

Autonomous agent behavior · Trust

## A preview consumes a slot after capacity changes

**Impact.** Two operators can both claim the last available capacity.

**How to check.** Select an available hour, book the remaining space from a second fixture and confirm the old preview.

**Correction.** Revalidate availability and revision atomically at booking. Preserve the proposal if the slot is gone.

**Regression test.** A concurrent reservation fills the hour. Confirmation offers another time and does not overbook.

**Example severity.** High

**Check for false alarms.** A live reservation with a valid hold can guarantee a slot until its stated expiration.

Autonomous agent behavior · Security

## Related patterns

[UX212](../UX212/index.md) · [UX213](../UX213/index.md) · [UX208](../UX208/index.md)

## Alternate terms

fit a scheduled job under a shared hourly limit · Rate Limit Planner

## Sources

[affectUI · Rate Limit Planner](<https://www.affectui.com/components/rate-limit-planner>) · Pro code — Public visual reference. Code requires Pro.
