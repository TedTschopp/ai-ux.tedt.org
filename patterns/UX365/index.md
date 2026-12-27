# UX365 · Agent hierarchy

Agent coordination

Show which agent manages each specialist and the boundaries of the work delegated down the tree.

[Canonical page](https://ai-ux.tedt.org/patterns/UX365/) · [JSON](https://ai-ux.tedt.org/patterns/UX365/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX365)

Show the reporting line in text and visually.

Studio team → Trace the reporting line → Scope confirmed

Use Tab to reach Expand team. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A separately authorized assignment may have different scope.

## Portable code

[ux-agent-tree](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Show the reporting line in text and visually. Effective scope is limited by the whole chain, including any narrower role in the middle.

## Child inherits every capability

**Impact.** A narrow assignment can acquire unrelated publishing rights.

**How to check.** Compare the assistant’s requested scope against each parent’s permitted actions.

**Correction.** Limit the displayed roles to the intersection of confirmed scopes.

**Regression test.** Ask for publishing through an edit-only parent and verify it is excluded.

**Example severity.** High

**Check for false alarms.** A separately authorized assignment may have different scope.

Security · Autonomous agent behavior

## Unlabeled reporting tree

**Impact.** A user cannot identify who is accountable for a worker.

**How to check.** Read the hierarchy without visual position or connecting lines.

**Correction.** Name each parent and task in an ordered text alternative.

**Regression test.** Detach a parent. Confirm the orphan is identified and waits for review.

**Example severity.** Medium

**Check for false alarms.** A flat roster may have no manager relationships.

Accessibility · Trust

## Related patterns

[UX364](../UX364/index.md) · [UX366](../UX366/index.md) · [UX378](../UX378/index.md)

## Alternate terms

show the limits of a delegated role · Hierarchical Agents · Agent Org Chart · Agent Tree · Agent Crew

## Sources

[Agent Experiences · Hierarchical Agents](<https://www.agentexperiences.com/axd/patterns#hierarchical>) · Public

[affectUI · Agent Org Chart](<https://www.affectui.com/components/agent-org-chart>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Tree](<https://www.affectui.com/components/agent-tree>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Crew](<https://www.affectui.com/components/agent-crew>) · Pro code — Public visual reference. Code requires Pro.
