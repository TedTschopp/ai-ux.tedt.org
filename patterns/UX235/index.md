# UX235 · Uncertainty highlighting

Evidence and trust

Mark specific words, claims or fields that need checking so a reviewer can focus on the uncertain parts.

[Canonical page](https://ai-ux.tedt.org/patterns/UX235/) · [JSON](https://ai-ux.tedt.org/patterns/UX235/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX235)

Associate uncertainty with a specific word and accessible explanation.

Draft text → One span marked → Reading withheld

Use Tab to reach Locate uncertainty. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

A redundant decorative highlight can accompany an explicit annotation.

## Portable code

[ux-uncertain-fragment](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Associate uncertainty with a specific word and accessible explanation. Keep other details intact while the reader checks that word.

## Color carries meaning alone

**Impact.** A reader who cannot see the tint misses which word is uncertain.

**How to check.** Inspect the accessible text with color removed.

**Correction.** Give the fragment a text label and an explanation anchored to it.

**Regression test.** With forced colors, the uncertain word and reason must still be identifiable.

**Example severity.** High

**Check for false alarms.** A redundant decorative highlight can accompany an explicit annotation.

Accessibility · Trust

## Clearing the entire draft

**Impact.** Resolving one word falsely clears unrelated doubts.

**How to check.** Compare uncertainty flags before and after accepting one reading.

**Correction.** Resolve only the inspected fragment and revision.

**Regression test.** Check the word on a clearer scan. The date should remain pending.

**Example severity.** High

**Check for false alarms.** A single review may cover all fields if the scope is shown and approved.

Accessibility · Trust

## Related patterns

[UX234](../UX234/index.md) · [UX236](../UX236/index.md) · [UX505](../UX505/index.md)

## Alternate terms

highlight a disputed phrase · Semantic Highlighting of Uncertainty · Detect

## Sources

[Agentic UX Patterns · Semantic Highlighting of Uncertainty](<https://agenticuxpatterns.com/patterns/semantic-highlighting-uncertainty>) · Public — Dustin Kirk’s interactive example.

[AI Interaction Atlas · Detect](<https://ai-interaction.com/atlas/task/task_detect>) · Public — See the example and design guidance for this action.
