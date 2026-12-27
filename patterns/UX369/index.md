# UX369 · Live collaborator presence

Agent coordination

Show the people or agents currently working on a shared object and where their attention is focused.

[Canonical page](https://ai-ux.tedt.org/patterns/UX369/) · [JSON](https://ai-ux.tedt.org/patterns/UX369/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX369)

Limit presence to shared activity with a current timestamp.

Script open → Check the last update → Presence refreshed

Use Tab to reach See collaborators. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A separate permissioned audit record can retain necessary events.

## Portable code

[ux-presence-list](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Limit presence to shared activity with a current timestamp. Distinguish people from agents and show status in text without exposing hidden work.

## Presence ignores privacy choice

**Impact.** Someone who opted out still broadcasts where they are editing.

**How to check.** Turn off presence and inspect names and locations in another view.

**Correction.** Remove the live indicator and location when sharing ends.

**Regression test.** Hide activity and verify neither the active list nor its label contains the private location.

**Example severity.** High

**Check for false alarms.** A separate permissioned audit record can retain necessary events.

Privacy · Consent

## Stale cursor treated as live

**Impact.** People wait for an editor who left or mistake an agent for a person.

**How to check.** Advance the clock after the last update and read the presence labels.

**Correction.** Expire old activity and label whether each participant is human or automated.

**Regression test.** Advance beyond the presence window and check that no one is marked active.

**Example severity.** Medium

**Check for false alarms.** A named last-seen timestamp can remain in history.

Accessibility · Trust

## Related patterns

[UX368](../UX368/index.md) · [UX382](../UX382/index.md) · [UX383](../UX383/index.md)

## Alternate terms

expire stale agent and collaborator presence · Live Presence · Agent Cursors · Ambient Co-presence · Shared spaces

## Sources

[AI UX Playground · Live Presence](<https://aiuxplayground.com/pattern/live-presence#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Agent Cursors](<https://www.affectui.com/components/agent-cursors>) · Pro code — Public visual reference. Code requires Pro.

[Maggie Appleton · Ambient Co-presence](<https://maggieappleton.com/ambient-copresence>) · Public

[Aiverse · Shared spaces](<https://aiverse.design/patterns/observing-shared-spaces>) · Account — Additional entry in the public sitemap.
