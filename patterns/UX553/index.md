# UX553 · Annotated wireframes

Design system workflows

Connect numbered markers to explanatory notes, highlight the relevant control and record questions or unresolved details.

[Canonical page](https://ai-ux.tedt.org/patterns/UX553/) · [JSON](https://ai-ux.tedt.org/patterns/UX553/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX553)

Connect each numbered note to a stable control ID and revision.

Annotated card → Two questions on the sketch → Button highlighted

Use Tab to reach Open notes. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

Fixed coordinates can be appropriate on a frozen, versioned image with a text equivalent.

## Portable code

[ux-marker-target](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Connect each numbered note to a stable control ID and revision. Show the active target with text and a visible outline and retain open questions after edits.

## Notes attach only to pixels

**Impact.** A rearranged card can point a reviewer at the wrong control.

**How to check.** Move Save trip and follow its marker by keyboard without relying on color.

**Correction.** Bind the note to the component ID and revision. Pair its number with an outline and target name.

**Regression test.** Reorder controls. Note 2 must still name and highlight Save trip.

**Example severity.** Medium

**Check for false alarms.** Fixed coordinates can be appropriate on a frozen, versioned image with a text equivalent.

Accessibility · Trust

## An open question becomes a requirement

**Impact.** A coding agent may implement a suggestion the designer has not accepted.

**How to check.** Export a note phrased as a question and inspect the proposed implementation tasks.

**Correction.** Keep open questions separate from accepted decisions and ask for confirmation before coding.

**Regression test.** Select the second question. Check that it stays open and produces no edit.

**Example severity.** High

**Check for false alarms.** A resolved decision may be given to the agent when the owner and version are recorded.

Autonomous agent behavior · Consent

## Related patterns

[UX551](../UX551/index.md) · [UX493](../UX493/index.md) · [UX495](../UX495/index.md)

## Alternate terms

link wireframe numbers to open design questions · Wireframe Callout · Wireframe Notes · Wireframe Sticky note · Wireframe Highlight · Wireframe TBD

## Sources

[AI UX Playground · Wireframe Callout](<https://aiuxplayground.com/kits/wireframe/callout>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe Notes](<https://aiuxplayground.com/kits/wireframe/notes>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe Sticky note](<https://aiuxplayground.com/kits/wireframe/note>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe Highlight](<https://aiuxplayground.com/kits/wireframe/highlight>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe TBD](<https://aiuxplayground.com/kits/wireframe/tbd>) · Public — Prototype component from AI UX Playground’s independent UI kit.
