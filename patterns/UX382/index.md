# UX382 · Handoff timeline

Agent coordination

Show the sequence of owners, when responsibility changed and what material moved with the task.

[Canonical page](https://ai-ux.tedt.org/patterns/UX382/) · [JSON](https://ai-ux.tedt.org/patterns/UX382/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX382)

Distinguish an offered handoff from a completed one.

Shift change → Trace the offer → New owner confirmed

Use Tab to reach Review events. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

An explicit automatic assignment policy may take effect on dispatch.

## Portable code

[ux-ownership-trail](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Distinguish an offered handoff from a completed one. Order the events, show what moved and retain the previous owner until acceptance.

## Offer shown as acceptance

**Impact.** Responsibility can appear to transfer to someone who never accepted.

**How to check.** Inspect the owner immediately after an offer.

**Correction.** Retain the existing owner until acceptance is confirmed.

**Regression test.** Keep the offer pending and check that the original producer remains assigned.

**Example severity.** Medium

**Check for false alarms.** An explicit automatic assignment policy may take effect on dispatch.

Autonomous agent behavior · Trust

## Decline erased from history

**Impact.** The next shift cannot tell why the job returned to the producer.

**How to check.** Decline a handoff and read the timeline without relying on colors.

**Correction.** List the offer, response, material and owner in order.

**Regression test.** Decline the offer. Check the textual sequence and final owner.

**Example severity.** Medium

**Check for false alarms.** A condensed current-owner label may omit history if a full log is available.

Accessibility · Trust

## Related patterns

[UX369](../UX369/index.md) · [UX381](../UX381/index.md) · [UX383](../UX383/index.md)

## Alternate terms

show ownership before and after handoff acceptance · Handoff Relay · Handoff Swimlanes · Agent Run / Handoffs · Agent Metro Map · Agent Handoff

## Sources

[affectUI · Handoff Relay](<https://www.affectui.com/components/handoff-relay>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Handoff Swimlanes](<https://www.affectui.com/components/handoff-swimlanes>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Run / Handoffs](<https://www.affectui.com/screens/agent-handoffs>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Metro Map](<https://www.affectui.com/components/agent-metro-map>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Handoff](<https://www.affectui.com/components/agent-handoff>) · Pro code — Public visual reference. Code requires Pro.
