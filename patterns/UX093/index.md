# UX093 · Learning from corrections

Context and personalization

Show how feedback changes a future default and give the user a way to reverse the learning.

[Canonical page](https://ai-ux.tedt.org/patterns/UX093/) · [JSON](https://ai-ux.tedt.org/patterns/UX093/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX093)

Offer a separate choice to make an edit a future default.

12-hour time → Use 24-hour time tonight → One-time edit

Use Tab to reach Correct this plan. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

The user may have explicitly selected an ongoing learning mode.

## Portable code

[ux-feedback-default](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Offer a separate choice to make an edit a future default. Let the owner undo the learning without reversing the completed edit.

## Feedback silently trains defaults

**Impact.** A correction for one plan changes all future output.

**How to check.** Compare the next task’s preferences after an ordinary edit.

**Correction.** Separate accepting an edit from remembering the choice.

**Regression test.** Use once, then open another plan and confirm the old default remains.

**Example severity.** High

**Check for false alarms.** The user may have explicitly selected an ongoing learning mode.

Privacy · Consent

## Undo reverts a finished draft

**Impact.** Undoing a learned preference removes a deliberate change to this plan.

**How to check.** Compare the saved draft and profile before and after undo.

**Correction.** Restore the previous default without changing document content.

**Regression test.** Remember a format and undo learning. The corrected plan should keep its format.

**Example severity.** Medium

**Check for false alarms.** A separately labeled undo edit may target the draft.

Autonomous agent behavior · Trust

## Related patterns

[UX094](../UX094/index.md) · [UX514](../UX514/index.md) · [UX091](../UX091/index.md)

## Alternate terms

undo a learned correction · Feedback Memory · Harvest · Memory

## Sources

[affectUI · Feedback Memory](<https://www.affectui.com/components/feedback-memory>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Harvest](<https://ai-interaction.com/atlas/ai>) · Public — Find “Harvest” in the list.

[Aiverse · Memory](<https://aiverse.design/patterns/adapting-memory>) · Pro gallery — Public description. Full gallery requires sign-in.
