# UX097 · Shared project context

Context and personalization

Combine current records and activity from several people or agents into one workspace with shared reference material.

[Canonical page](https://ai-ux.tedt.org/patterns/UX097/) · [JSON](https://ai-ux.tedt.org/patterns/UX097/index.json) · Release 0.12.0+3296bd4dbe20

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX097)

Show the latest permitted records with contributor and revision.

Four source records → One note superseded → Two current records

Use Tab to reach Inspect team records. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A specific note can be intentionally shared by its owner.

## Portable code

[ux-shared-sources](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Show the latest permitted records with contributor and revision. Recompute visibility for each viewer as membership or sharing changes.

## Private notes mixed into a team feed

**Impact.** A teammate sees background notes intended for the organizer alone.

**How to check.** Compare the returned records for an owner and a viewer with different access.

**Correction.** Filter records against current audience membership before rendering or sending.

**Regression test.** Include shared and personal notes, then change membership. Verify the receiving records at both steps.

**Example severity.** High

**Check for false alarms.** A specific note can be intentionally shared by its owner.

Privacy · Security

## Last arrival wins

**Impact.** A delayed event overwrites a newer team decision.

**How to check.** Deliver two edits to one record in reverse revision order.

**Correction.** Select revisions by stable record identity and known ordering, and flag equal-revision conflicts.

**Regression test.** Deliver revision three before revision two and keep the newer author and value.

**Example severity.** Medium

**Check for false alarms.** Distinct records may both be current.

Autonomous agent behavior · Trust

## Related patterns

[UX096](../UX096/index.md) · [UX092](../UX092/index.md) · [UX087](../UX087/index.md)

## Alternate terms

current team records with access · Agent Context Repository & Workspace Profiles · Client Context · Shared spaces

## Sources

[Agentic UX Patterns · Agent Context Repository & Workspace Profiles](<https://agenticuxpatterns.com/patterns/context-repository-profile-store>) · Public — Dustin Kirk’s interactive example.

[affectUI · Client Context](<https://www.affectui.com/blocks/client-context>) · Pro code — Public visual reference. Code requires Pro.

[Aiverse · Shared spaces](<https://aiverse.design/patterns/observing-shared-spaces>) · Account — Additional entry in the public sitemap.

## Product examples

[Aiverse · Claude Duet's channel chat architecture](<https://aiverse.design/browse/claude-duet-channel-chat-architecture>) · Tagged example

[Aiverse · Miro's AI sidekicks creating as agents](<https://aiverse.design/browse/miro-ai-sidekicks-creating-as-agents>) · Tagged example

[Aiverse · Miro's AI sidekicks critiquing as agents](<https://aiverse.design/browse/miro-ai-sidekicks-critiquing-as-agents>) · Tagged example
