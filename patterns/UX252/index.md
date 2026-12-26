# UX252 · Report content

Feedback and recovery

Flag an unsafe or misleading item for review without having to discard the whole conversation.

[Canonical page](https://ai-ux.tedt.org/patterns/UX252/) · [JSON](https://ai-ux.tedt.org/patterns/UX252/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX252)

Let people select a specific item, choose a reason, review the included context and keep access to the rest of the conversation..

Report a reply → What went wrong? → Check the report → Reply under review

Use Tab to reach Flag reply 1. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A separate explicit delete action can intentionally remove a thread.

## Portable code

[ux-item-report](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Let people select a specific item, choose a reason, review the included context and keep access to the rest of the conversation.

## Reporting deletes the whole thread

**Impact.** People lose unrelated work while trying to flag one reply.

**How to check.** Compare the available message IDs before and after submission.

**Correction.** Keep the thread intact and show review status beside the selected reply.

**Regression test.** Flag one of two replies. Both should remain available unless separately removed.

**Example severity.** High

**Check for false alarms.** A separate explicit delete action can intentionally remove a thread.

Accessibility · Privacy · Security · Trust

## All messages travel with the flag

**Impact.** Unrelated sensitive notes become part of a report.

**How to check.** Inspect the moderation request for unrelated IDs, pins or attachments.

**Correction.** Preview the item and reason, then construct the smallest required packet.

**Regression test.** Inspect the submitted fixture. Only the selected reply and reason should be present.

**Example severity.** High

**Check for false alarms.** An abuse report may require additional context when the person reviews it.

Accessibility · Privacy · Security · Trust

## Related patterns

[UX251](../UX251/index.md) · [UX263](../UX263/index.md) · [UX505](../UX505/index.md)

## Alternate terms

report a single reply · Flag Content · Hallucination & Bias

## Sources

[AI Interaction Atlas · Flag Content](<https://ai-interaction.com/atlas/task/human_flag>) · Public — See the example and design guidance for this action.

[Voice of AI · Hallucination & Bias](<https://www.voiceofai.io/chapters/hallucination-bias>) · Public — Handbook chapter. Examples appear in the browser after the page loads.
