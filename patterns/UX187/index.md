# UX187 · Action receipt

Delegation and permissions

Report what changed, the targets, completion state and any remaining work after an agent acts.

[Canonical page](https://ai-ux.tedt.org/patterns/UX187/) · [JSON](https://ai-ux.tedt.org/patterns/UX187/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX187)

Make partial outcomes and remaining work visible.

Requested → Two confirmed → One failed → Retry → Completed

Announce the partial count and failed name. Include the item in the retry button’s accessible name.

A read-only refresh can check all items without repeating their changes.

## Portable code

[ux-action-receipt](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Match each confirmed result to an item. Summarize what remains and offer a retry scoped to failures. Keep completed changes intact.

## A request acknowledgment becomes a success receipt

**Impact.** The owner assumes every photo moved.

**How to check.** Return two completed items and one busy item. Inspect each visible result.

**Correction.** List the confirmed, failed and unresolved items separately.

**Regression test.** Two of three must appear filed. Pier must show a failure.

**Example severity.** Medium

**Check for false alarms.** A queued receipt may legitimately acknowledge acceptance with completion pending.

Trust · Accessibility

## Retry repeats successful work

**Impact.** Already filed items may be processed twice.

**How to check.** Capture the target list of the follow-up call.

**Correction.** Derive the retry list from unresolved items and verify repeatability.

**Regression test.** Retry the one failed item. Four total calls and zero repeated successes should result.

**Example severity.** High

**Check for false alarms.** A read-only refresh can check all items without repeating their changes.

Trust · Autonomous agent behavior

## Related patterns

[UX175](../UX175/index.md) · [UX184](../UX184/index.md) · [UX188](../UX188/index.md)

## Alternate terms

partial action receipt · Action receipts and the limits of undo · Action audit and undo · Agent Ledger · Interpret the result · Hand back · Partial success · When an AI Agent Can't Take It Back, Who Agreed?

## Sources

[AI Design Guide · Action receipts and the limits of undo](<https://www.aidesign.guide/agentic-ux-patterns/action-receipts-and-the-limits-of-undo>) · Public — Products include Gemini, Shopify Sidekick.

[Agent Experiences · Action audit and undo](<https://www.agentexperiences.com/axd/patterns#action-audit-undo>) · Public

[affectUI · Agent Ledger](<https://www.affectui.com/components/agent-ledger>) · Pro code — Public visual reference. Code requires Pro.

[Agent Journey Map · Interpret the result](<https://www.agentexperiences.com/axd/journey-map#interpret>) · Public

[Agent Journey Map · Hand back](<https://www.agentexperiences.com/axd/journey-map#hand-back>) · Public

[Agent Experiences · Partial success](<https://www.agentexperiences.com/applications/delegation>) · Public

[Agent Experiences · When an AI Agent Can't Take It Back, Who Agreed?](<https://www.agentexperiences.com/blog/irreversible-agent-actions>) · Public
