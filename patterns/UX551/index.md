# UX551 · Wireframe placeholders

Design system workflows

Use a device frame and stand-ins for text and imagery to test layout and hierarchy before final content is available.

[Canonical page](https://ai-ux.tedt.org/patterns/UX551/) · [JSON](https://ai-ux.tedt.org/patterns/UX551/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX551)

Mark placeholders inside a device frame and test them with varied content lengths.

Station wireframe → Content before polish → Phone layout fits

Use Tab to reach Open phone frame. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

A short skeleton used only during loading need not contain the final string.

## Portable code

[ux-frame-fit](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Mark placeholders inside a device frame and test them with varied content lengths. Keep the reading order and primary action available before final copy arrives.

## Perfect placeholders hide lost text

**Impact.** A long station name may cover the primary action or lose its destination.

**How to check.** Substitute a long localized name at a narrow width and zoom the page.

**Correction.** Use representative text lengths, allow wrapping and preserve reading order and button access.

**Regression test.** Try a long station in the phone frame. Verify all words and the action remain reachable.

**Example severity.** Medium

**Check for false alarms.** A short skeleton used only during loading need not contain the final string.

Accessibility · Trust

## Real passenger data fills a mockup

**Impact.** A reusable prototype can spread private itineraries or names.

**How to check.** Check dummy records, image alternatives and exports for real identifiers.

**Correction.** Use fictional, visibly labeled samples and generic image blocks with a written purpose.

**Regression test.** Inspect the preview and exported text. Only fictional places and placeholder labels should appear.

**Example severity.** Medium

**Check for false alarms.** A restricted usability study can use separately authorized data under its agreed scope.

Privacy · Trust

## Related patterns

[UX553](../UX553/index.md) · [UX554](../UX554/index.md) · [UX491](../UX491/index.md)

## Alternate terms

test a wireframe with realistic text lengths · Wireframe Phone · Wireframe Text and placeholder copy · Wireframe Image placeholders

## Sources

[AI UX Playground · Wireframe Phone](<https://aiuxplayground.com/kits/wireframe/phone>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe Text and placeholder copy](<https://aiuxplayground.com/kits/wireframe/text>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe Image placeholders](<https://aiuxplayground.com/kits/wireframe/placeholder>) · Public — Prototype component from AI UX Playground’s independent UI kit.
