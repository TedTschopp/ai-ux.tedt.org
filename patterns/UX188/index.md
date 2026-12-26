# UX188 · Undo an agent action

Delegation and permissions

Offer reversal at the level of the individual change, with a preview of the state the user will restore.

[Canonical page](https://ai-ux.tedt.org/patterns/UX188/) · [JSON](https://ai-ux.tedt.org/patterns/UX188/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX188)

Undo a selected item without overwriting newer edits.

Archive → Select item → Preview undo → Check version → Restore or block

Name the selected photo in every undo action. Read the proposed destination before confirming.

A verified merge may retain independent edits.

## Portable code

[ux-undo-change](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Preview the item’s previous state. Check the version that produced it, then reverse only the selected change. Preserve independent and more recent work.

## A single undo resets every item

**Impact.** The other two changes disappear unexpectedly.

**How to check.** Compare item identities and locations before and after a targeted reversal.

**Correction.** Keep an inverse for each independent change and expose the exact target.

**Regression test.** Undo Pier. Sail and Cliff must remain archived.

**Example severity.** High

**Check for false alarms.** Some changes form an indivisible transaction. Label the full scope before reversal.

Consent · Trust

## An old inverse erases a new edit

**Impact.** A collaborator’s star or classification is lost.

**How to check.** Change the selected version between the preview and commit.

**Correction.** Compare versions at write time and stop on conflict.

**Regression test.** Star the last photo after requesting undo. The newer edit must survive.

**Example severity.** High

**Check for false alarms.** A verified merge may retain independent edits.

Security · Autonomous agent behavior

## Related patterns

[UX173](../UX173/index.md) · [UX187](../UX187/index.md) · [UX189](../UX189/index.md)

## Alternate terms

undo one change · Action receipts and the limits of undo · Action audit and undo · Agent Ledger

## Sources

[AI Design Guide · Action receipts and the limits of undo](<https://www.aidesign.guide/agentic-ux-patterns/action-receipts-and-the-limits-of-undo>) · Public — Products include Gemini, Shopify Sidekick.

[Agent Experiences · Action audit and undo](<https://www.agentexperiences.com/axd/patterns#action-audit-undo>) · Public

[affectUI · Agent Ledger](<https://www.affectui.com/components/agent-ledger>) · Pro code — Public visual reference. Code requires Pro.
