# UX368 · Multi-agent workspace

Agent coordination

Display a team’s activity, messages and outputs around the common assignment so the user can coordinate the work.

[Canonical page](https://ai-ux.tedt.org/patterns/UX368/) · [JSON](https://ai-ux.tedt.org/patterns/UX368/index.json) · Release 0.14.0+66422c170f12

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX368)

Keep owners, tasks and outputs together under a stable assignment identifier.

Shared desk → Filter by assignment → Desk updated

Use Tab to reach Inspect updates. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

An explicitly authorized multi-show overview may aggregate counts.

## Portable code

[ux-shared-desk](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Keep owners, tasks and outputs together under a stable assignment identifier. Withhold unrelated payloads even when the display name matches.

## Updates cross shows

**Impact.** A late private result can appear in another producer’s workspace.

**How to check.** Deliver a result from the previous assignment while viewing the next one.

**Correction.** Filter results by stable assignment and current revision before display.

**Regression test.** Switch assignments and send an old update. Verify no old payload appears.

**Example severity.** High

**Check for false alarms.** An explicitly authorized multi-show overview may aggregate counts.

Privacy · Security

## Empty desk still shows old results

**Impact.** A stale result can be mistaken for current work.

**How to check.** Move from a populated assignment to one with no returned items.

**Correction.** Clear prior cards and announce which assignment is waiting.

**Regression test.** Open an empty desk. Verify zero current items and a readable status.

**Example severity.** Medium

**Check for false alarms.** A labeled prior snapshot can be useful alongside an empty view.

Accessibility · Trust

## Related patterns

[UX369](../UX369/index.md) · [UX370](../UX370/index.md) · [UX379](../UX379/index.md)

## Alternate terms

scope simultaneous agent activity to the current assignment · Multi-Agent Run · Live Session · AI Chat / Agents · Agent Crew · How Hebbia designed their AI agents for finance · Build a Design Team of AI Agents

## Sources

[affectUI · Multi-Agent Run](<https://www.affectui.com/components/multi-agent-run>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Live Session](<https://www.affectui.com/blocks/live-session>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · AI Chat / Agents](<https://www.affectui.com/screens/agent-chat>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Crew](<https://www.affectui.com/components/agent-crew>) · Pro code — Public visual reference. Code requires Pro.

[Aiverse · How Hebbia designed their AI agents for finance](<https://aiverse.design/insights/how-hebbia-designed-their-ai-agents>) · Free account — Public introduction. The rest of the essay requires sign-in.

[Into Design Systems · Build a Design Team of AI Agents](<https://www.intodesignsystems.com/agenda/design-team-of-ai-agents-bumble>) · Abstract only — Public session description. Recording access may vary.
