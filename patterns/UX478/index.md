# UX478 · Progressive text reveal

Visual feedback

Reveal a phrase in a controlled sequence while keeping the completed message readable.

[Canonical page](https://ai-ux.tedt.org/patterns/UX478/) · [JSON](https://ai-ux.tedt.org/patterns/UX478/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX478)

Make the complete message available immediately.

Guide note → Message available → Complete message

Use Tab to reach Reveal message. Choose with Enter or Space. Press Escape where Cancel is available. Reach Show all by keyboard. Confirm the whole message is available as a single text alternative from the beginning.

A real streaming response may be incomplete. Label it as pending and wait for confirmation before offering dependent actions.

## Portable code

[ux-phrase-reveal](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Make the complete message available immediately. Stage a visual copy only and let people skip straight to the end.

## A staged message hides the important instruction

**Impact.** Someone who moves on early can miss the last step or act on a partial message.

**How to check.** Read the accessible text on the first frame and try to finish the reveal without waiting.

**Correction.** Expose the complete known message once. Keep the decorative sequence separate, with skip and reduced motion paths.

**Regression test.** Start a long reveal and immediately skip it. Confirm all words remain available with no repeated announcements.

**Example severity.** High

**Check for false alarms.** A real streaming response may be incomplete. Label it as pending and wait for confirmation before offering dependent actions.

Accessibility · Autonomous agent behavior

## Words from a previous message finish in the new one

**Impact.** An outdated instruction can appear to belong to the latest note.

**How to check.** Replace a message mid-reveal, then let the original callbacks finish. Check the text, selection and live region.

**Correction.** Key the reveal to a message revision. Cancel prior animations and discard late fragments.

**Regression test.** Replace East gate with West gate before completion. Only West gate remains in the current note.

**Example severity.** High

**Check for false alarms.** A transcript may keep earlier messages when each has its own identity and order.

Trust · Autonomous agent behavior

## Related patterns

[UX475](../UX475/index.md) · [UX477](../UX477/index.md) · [UX476](../UX476/index.md)

## Alternate terms

skip a staged text reveal and read the whole message immediately · Text Reveal

## Sources

[affectUI · Text Reveal](<https://www.affectui.com/motion/text-reveal>) · Free code — Public visual reference. Free component code.
