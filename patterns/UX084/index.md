# UX084 · Context overview

Context and personalization

Show the documents, instructions and prior turns contributing to the current request.

[Canonical page](https://ai-ux.tedt.org/patterns/UX084/) · [JSON](https://ai-ux.tedt.org/patterns/UX084/index.json) · Release 0.12.0+3296bd4dbe20

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX084)

Identify the files, previous messages and standing rules used by the request.

Three active inputs → Included in this request → Two inputs remain

Use Tab to reach Review request. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A visible session-wide setting may already describe inherited history.

## Portable code

[ux-context-inventory](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Identify the files, previous messages and standing rules used by the request. Show excluded choices and let the user remove optional context before running it.

## Hidden prior messages

**Impact.** A previous conversation steers the next answer without notice.

**How to check.** Compare the final request with the displayed inputs at dispatch.

**Correction.** List prior turns separately and let the user exclude them.

**Regression test.** Exclude the last turn and check its ID is absent from the next request.

**Example severity.** High

**Check for false alarms.** A visible session-wide setting may already describe inherited history.

Privacy · Autonomous agent behavior

## Decorative remove button

**Impact.** The visible chip disappears while the file remains active.

**How to check.** Compare focus, status text and the assembled request after keyboard removal.

**Correction.** Tie the list to request assembly and announce the changed count.

**Regression test.** Remove a file using the keyboard and inspect both the announced count and the source IDs.

**Example severity.** Medium

**Check for false alarms.** A mandatory instruction can remain if the control explains why.

Accessibility · Trust

## Related patterns

[UX080](../UX080/index.md) · [UX088](../UX088/index.md) · [UX096](../UX096/index.md)

## Alternate terms

inspect active prompt inputs · Docked side-panel copilot with a context chip · Context Map · Context Awareness

## Sources

[AI Design Guide · Docked side-panel copilot with a context chip](<https://www.aidesign.guide/agentic-ux-patterns/docked-side-panel-copilot-with-a-context-chip>) · Public — Products include Semrush, Fabric, Microsoft 365 Copilot.

[affectUI · Context Map](<https://www.affectui.com/components/context-map>) · Pro code — Public visual reference. Code requires Pro.

[AI Interfaces course · Context Awareness](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 15 in the public outline.
