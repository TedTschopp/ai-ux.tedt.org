# UX279 · Access based on context

Data and consent

Adapt what information is available to the current activity or environment and show when access changes.

[Canonical page](https://ai-ux.tedt.org/patterns/UX279/) · [JSON](https://ai-ux.tedt.org/patterns/UX279/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX279)

Show the current viewing context.

Private screen → Shared screen → Details hidden → Private view restored

Use Tab to reach Share screen. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A public district label can be intentional in both contexts.

## Portable code

[ux-context-view](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Show the current viewing context. When it changes or becomes unknown, remove private details and explain how to return to a private view.

## A context change leaves stale details

**Impact.** Observers can see exact locations after presentation begins.

**How to check.** Change context while the result is mounted and inspect the accessibility tree and rendered fields.

**Correction.** Rebuild the visible model from the allowed fields when the display changes.

**Regression test.** Switch from private to shared. No full pin should remain on the shared surface.

**Example severity.** High

**Check for false alarms.** A public district label can be intentional in both contexts.

Accessibility · Privacy · Security

## A missing signal restores private content

**Impact.** A device disconnect reveals information during uncertainty.

**How to check.** Remove the context signal and monitor newly rendered content.

**Correction.** Keep unknown context restricted until private viewing is established again.

**Regression test.** Drop the signal, then explicitly return. Restore detail only on confirmed return.

**Example severity.** High

**Check for false alarms.** A verified private session can use an independent active context token.

Accessibility · Privacy · Security

## Related patterns

[UX277](../UX277/index.md) · [UX278](../UX278/index.md) · [UX282](../UX282/index.md)

## Alternate terms

shared screen privacy

## Sources

[IF Catalogue · Access based on context](<https://catalogue.projectsbyif.com/patterns/access-based-on-context/>) · Public
