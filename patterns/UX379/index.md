# UX379 · Isolated workspaces

Agent coordination

Keep parallel attempts in separate work areas until their results can be safely compared or combined.

[Canonical page](https://ai-ux.tedt.org/patterns/UX379/) · [JSON](https://ai-ux.tedt.org/patterns/UX379/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX379)

Give each attempt a separate workspace.

Separate scripts → Pick a line to transfer → Public line copied

Use Tab to reach Inspect workspaces. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A selected public excerpt may be deliberately transferred.

## Portable code

[ux-draft-boundary](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Give each attempt a separate workspace. Show destination and selected material before an explicit transfer and never treat local notes as shared.

## Scratch notes cross the workspace boundary

**Impact.** A second team receives material intended only for the first.

**How to check.** Place a unique note in one draft and inspect the other workspace.

**Correction.** Allow only reviewed shareable fields to cross a boundary.

**Regression test.** Choose the private line. Inspect the destination for any copied text.

**Example severity.** High

**Check for false alarms.** A selected public excerpt may be deliberately transferred.

Privacy · Consent

## Preview causes a transfer

**Impact.** Opening a comparison changes a destination draft without consent.

**How to check.** Compare both workspaces before and after canceling the preview.

**Correction.** Separate inspecting a line from authorizing its transfer.

**Regression test.** Cancel before copying. Confirm destination content and count remain unchanged.

**Example severity.** High

**Check for false alarms.** A side-by-side local preview may show both drafts.

Consent · Autonomous agent behavior

## Related patterns

[UX368](../UX368/index.md) · [UX378](../UX378/index.md) · [UX380](../UX380/index.md)

## Alternate terms

keep workspaces isolated until an explicit transfer · Isolated workspaces for parallel agents

## Sources

[AI Design Guide · Isolated workspaces for parallel agents](<https://www.aidesign.guide/agentic-ux-patterns/parallel-workspaces>) · Public — Products include Codex, VS Code Copilot, Cursor.
