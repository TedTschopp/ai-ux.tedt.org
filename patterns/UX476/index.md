# UX476 · Gradient text emphasis

Visual feedback

Use a color transition within a short heading or key phrase to draw attention to it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX476/) · [JSON](https://ai-ux.tedt.org/patterns/UX476/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX476)

Emphasize a short phrase while retaining solid, selectable text.

Garden notice → Color treatment → Short accent

Use Tab to reach Color the title. Choose with Enter or Space. Press Escape where Cancel is available. Select and copy the heading as text. Test enlarged type and system colors without relying on the accent.

A decorative duplicate can disappear when the real heading remains visible.

## Portable code

[ux-accent-heading](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Emphasize a short phrase while retaining solid, selectable text. Use a solid fallback when clipping or color support is uncertain.

## Transparent type loses its fill

**Impact.** Clipping or background removal can turn a heading into a blank space.

**How to check.** Disable background clipping, print without backgrounds and try forced colors. Check the computed text fill.

**Correction.** Set the solid color first. Add transparent fill only when the effect is supported and restore normal text for print and forced colors.

**Regression test.** Disable the effect and verify visible, selectable words and the same accessible name.

**Example severity.** High

**Check for false alarms.** A decorative duplicate can disappear when the real heading remains visible.

Accessibility

## A pale gradient stop hides the key word

**Impact.** A visitor may miss an opening time even when the start of the line is readable.

**How to check.** Sample the rendered foreground across the phrase, including intermediate colors, over every supported background.

**Correction.** Limit the accent to a short phrase on a stable background. Give essential information a separate text label.

**Regression test.** Test every stop and the colors between stops on the actual backing. Recheck both themes and a narrow viewport.

**Example severity.** Medium

**Check for false alarms.** A decorative rule can use pale colors when it conveys no content.

Accessibility · Trust

## Related patterns

[UX474](../UX474/index.md) · [UX516](../UX516/index.md) · [UX539](../UX539/index.md)

## Alternate terms

keep gradient lettering readable when text clipping is unavailable · Gradient Text

## Sources

[affectUI · Gradient Text](<https://www.affectui.com/motion/gradient-text>) · Pro code — Public visual reference. Code requires Pro.
