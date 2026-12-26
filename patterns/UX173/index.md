# UX173 · Reversibility label

Delegation and permissions

Say what can be undone and what will be permanent before the user commits to an action.

[Canonical page](https://ai-ux.tedt.org/patterns/UX173/) · [JSON](https://ai-ux.tedt.org/patterns/UX173/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX173)

Separate recoverable and permanent operations.

Compare → Trash or erase → Confirm erasure → Restore or finish

Read the recovery terms before each action. Focus Cancel when a permanent operation needs confirmation.

A reversible move to trash can use an inline recovery action.

## Portable code

[ux-reversibility](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

State the deadline and affected copies next to the choice. Ask again before irreversible removal. Offer recovery only when a restorable copy exists.

## One undo promise covers every operation

**Impact.** Someone chooses permanent removal expecting to recover the originals.

**How to check.** Check the description for each action against its real recovery capability.

**Correction.** Give each action its own recovery statement before confirmation.

**Regression test.** Show a thirty-day window for trash and no recovery for erasure.

**Example severity.** High

**Check for false alarms.** A workspace may retain every version under a verified retention policy.

Trust · Consent

## The final warning arrives too late

**Impact.** People using a keyboard can commit before they hear the consequence.

**How to check.** Trace focus and the first write when permanent removal is chosen.

**Correction.** Explain the loss and initially focus a safe exit.

**Regression test.** Choose Erase forever. Press Escape and verify no removal.

**Example severity.** High

**Check for false alarms.** A reversible move to trash can use an inline recovery action.

Accessibility · Consent

## Related patterns

[UX172](../UX172/index.md) · [UX175](../UX175/index.md) · [UX188](../UX188/index.md)

## Alternate terms

irreversible action label · Action receipts and the limits of undo · Reversibility Marking · Approval UI for AI agents: what to show before an agent acts · When an AI Agent Can't Take It Back, Who Agreed?

## Sources

[AI Design Guide · Action receipts and the limits of undo](<https://www.aidesign.guide/agentic-ux-patterns/action-receipts-and-the-limits-of-undo>) · Public — Products include Gemini, Shopify Sidekick.

[AI UX Playground · Reversibility Marking](<https://aiuxplayground.com/pattern/reversibility-marking#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Approval UI for AI agents: what to show before an agent acts](<https://www.affectui.com/guides/approval-ui-ai-agents>) · Public

[Agent Experiences · When an AI Agent Can't Take It Back, Who Agreed?](<https://www.agentexperiences.com/blog/irreversible-agent-actions>) · Public
