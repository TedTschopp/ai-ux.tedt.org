# UX372 · Independent attempts

Agent coordination

Run alternatives in parallel and let the user compare, select or combine the strongest outcome.

[Canonical page](https://ai-ux.tedt.org/patterns/UX372/) · [JSON](https://ai-ux.tedt.org/patterns/UX372/index.json) · Release 0.14.0+66422c170f12

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX372)

Keep drafts independent and label authors and differences.

Two writers → Compare opening lines → Take A selected

Use Tab to reach Read both takes. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

A user may have chosen an explicit first-valid-result rule.

## Portable code

[ux-take-selection](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Keep drafts independent and label authors and differences. Make selection explicit and preserve both candidates until the user discards one.

## Arrival order decides the winner

**Impact.** An arbitrary response replaces the editor’s choice.

**How to check.** Reverse the order of two replies without changing their content.

**Correction.** Select by stable take ID and require an explicit choice.

**Regression test.** Select B, then reorder results. The selected text must still belong to B.

**Example severity.** High

**Check for false alarms.** A user may have chosen an explicit first-valid-result rule.

Consent · Autonomous agent behavior

## Deferred option disappears

**Impact.** Returning later leaves the editor with only the default draft.

**How to check.** Defer the choice and inspect retained alternatives.

**Correction.** Keep both labeled drafts until a separate discard action.

**Regression test.** Defer, reopen review and confirm both takes remain available.

**Example severity.** Medium

**Check for false alarms.** The user can deliberately discard an unwanted take.

Accessibility · Trust

## Related patterns

[UX370](../UX370/index.md) · [UX373](../UX373/index.md) · [UX502](../UX502/index.md)

## Alternate terms

compare independent agent results before choosing · Multiple Presented Options · Best-of-N: pick from parallel attempts · Parallel Attempts · Choose Winner

## Sources

[Agentic UX Patterns · Multiple Presented Options](<https://agenticuxpatterns.com/patterns/multiple-presented-options>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Best-of-N: pick from parallel attempts](<https://www.aidesign.guide/agentic-ux-patterns/best-of-n-pick-from-parallel-attempts>) · Public — Products include Google Stitch, Cursor, Codex.

[affectUI · Parallel Attempts](<https://www.affectui.com/components/parallel-attempts>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Choose Winner](<https://ai-interaction.com/atlas/task/human_choose>) · Public — See the example and design guidance for this action.
