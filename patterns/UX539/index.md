# UX539 · Transparency adjustment

Visual feedback

Let people adjust surface opacity and see the result immediately so they can choose a readable setting.

[Canonical page](https://ai-ux.tedt.org/patterns/UX539/) · [JSON](https://ai-ux.tedt.org/patterns/UX539/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX539)

Let visitors preview a bounded opacity range with the keyboard or touch.

Panel opacity → Preview only → Original restored

Use Tab to reach Preview opacity. Choose with Enter or Space. Press Escape where Cancel is available. Use the arrow keys, Home and End on the labeled slider. Cancel restores its prior value. Check that applying it changes only the selected garden.

An explicitly labeled immediate preference may save as it changes if the effect is clear and reversible.

## Portable code

[ux-surface-opacity](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Let visitors preview a bounded opacity range with the keyboard or touch. Separate a draft from a confirmed preference and honor a solid surface request.

## Moving the slider silently saves a preference

**Impact.** Trying a setting can unexpectedly alter other screens or shared accounts.

**How to check.** Move the slider, cancel and switch profiles. Inspect saved settings and outgoing changes before confirmation.

**Correction.** Keep a local draft tied to its owner and revision. Commit only on a current, explicit choice and restore the prior value on cancel.

**Regression test.** Move the slider, change gardens and attempt to apply the old event. Reject the stale update and preserve both confirmed settings.

**Example severity.** High

**Check for false alarms.** An explicitly labeled immediate preference may save as it changes if the effect is clear and reversible.

Consent · Privacy · Autonomous agent behavior

## The panel fades along with the text

**Impact.** At low opacity the label, focus indicator and reset control may disappear with the surface.

**How to check.** Inspect foreground opacity at both endpoints and request reduced transparency while the slider is active.

**Correction.** Change only the backing fill, constrain the range and let solid mode override transparency without overwriting the preference.

**Regression test.** Use Home and End, then enable solid mode. The panel becomes opaque, its contents stay legible and the underlying choice survives.

**Example severity.** High

**Check for false alarms.** A purely decorative overlay may fade as one layer if it has no text or controls.

Accessibility · Security

## Related patterns

[UX516](../UX516/index.md) · [UX538](../UX538/index.md) · [UX476](../UX476/index.md)

## Alternate terms

preview a surface opacity setting without silently saving it · iOS 27 Liquid Glass · iOS 27 Liquid Glass setting

## Sources

[AI UX Playground · iOS 27 Liquid Glass](<https://aiuxplayground.com/kits/ios-27/glass>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · iOS 27 Liquid Glass setting](<https://aiuxplayground.com/kits/ios-27/glass-setting>) · Public — Prototype component from AI UX Playground’s independent UI kit.
