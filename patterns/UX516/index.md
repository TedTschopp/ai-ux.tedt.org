# UX516 · Translucent controls

Visual feedback

Use a translucent surface to distinguish floating controls from scrolling content. Maintain enough contrast for labels and icons.

[Canonical page](https://ai-ux.tedt.org/patterns/UX516/) · [JSON](https://ai-ux.tedt.org/patterns/UX516/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX516)

Put floating controls on a dependable surface.

Floating controls → New background → Labels protected

Use Tab to reach Change the light. Choose with Enter or Space. Press Escape where Cancel is available. Tab to each scene button. Activate it with Space and check the pressed state and focus ring against both backdrops.

An opaque host toolbar with verified contrast already provides separation.

## Portable code

[ux-floating-tools](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Put floating controls on a dependable surface. Preserve labels, focus and boundaries when the scenery changes or blur is unavailable.

## Blur alone protects a critical label

**Impact.** A bright image can blend into the toolbar and make a control hard to identify.

**How to check.** Replace the image with black and white patches, disable backdrop filters and inspect text, icons and focus.

**Correction.** Give the toolbar a high-opacity backing and explicit boundary. Fall back to a solid surface when blur is unavailable.

**Regression test.** Try both extremes with filters disabled and verify the label, selected state and focus indicator remain clear.

**Example severity.** High

**Check for false alarms.** An opaque host toolbar with verified contrast already provides separation.

Accessibility · Trust

## Controls reveal restricted content underneath

**Impact.** Text behind a translucent layer can remain visible even when someone expects it to be covered.

**How to check.** Use synthetic restricted text and inspect the rendered content and accessibility tree before, during and after opening the surface.

**Correction.** Authorize data at the source. Remove restricted material before rendering and use an opaque surface for sensitive states.

**Regression test.** Change access during display. Check that no restricted string survives in the underlying document or accessibility tree.

**Example severity.** High

**Check for false alarms.** Public scenery intentionally visible behind controls is appropriate.

Security · Privacy

## Related patterns

[UX538](../UX538/index.md) · [UX539](../UX539/index.md) · [UX476](../UX476/index.md)

## Alternate terms

keep floating controls legible when blur or transparency is unavailable · iOS 26 Liquid Glass · iOS 27 Liquid Glass

## Sources

[AI UX Playground · iOS 26 Liquid Glass](<https://aiuxplayground.com/kits/ios-26/glass>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · iOS 27 Liquid Glass](<https://aiuxplayground.com/kits/ios-27/glass>) · Public — Prototype component from AI UX Playground’s independent UI kit.
