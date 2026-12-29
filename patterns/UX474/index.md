# UX474 · Animated backdrop

Visual feedback

Use a slowly changing gradient or grid as a background layer while maintaining readable foreground content.

[Canonical page](https://ai-ux.tedt.org/patterns/UX474/) · [JSON](https://ai-ux.tedt.org/patterns/UX474/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX474)

Put decorative motion behind a stable reading surface.

Evening lights → Lights requested → Pause available

Use Tab to reach Play lights. Choose with Enter or Space. Press Escape where Cancel is available. Tab to Pause lights and activate it with Enter or Space. Check that the same control can resume the effect.

A necessary live signal may continue if it conveys information that a still alternative cannot provide.

## Portable code

[ux-ambient-layer](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Put decorative motion behind a stable reading surface. Start still, offer a pause control and honor reduced motion even after playback starts.

## Ambient motion restarts against a visitor’s choice

**Impact.** Continued movement can distract a reader and make the visit details hard to follow.

**How to check.** Pause the lights, switch tabs and return. Then request reduced motion during playback and check for running animations.

**Correction.** Keep user pause separate from page visibility. Cancel decorative motion on a reduced motion request and wait for a new start.

**Regression test.** Play, pause, hide, restore and change the system preference. The scene stays still until a deliberate restart.

**Example severity.** High

**Check for false alarms.** A necessary live signal may continue if it conveys information that a still alternative cannot provide.

Accessibility · Consent · Autonomous agent behavior

## Moving highlights wash out the sign

**Impact.** A time that is readable on the first frame can disappear when a light passes behind it.

**How to check.** Inspect the brightest and darkest frames at the location of the lettering and pause control.

**Correction.** Isolate the decorative layer from the text, controls and focus indicators.

**Regression test.** Move the brightest point behind every label. Check that contrast holds and the same actions work with the animation disabled.

**Example severity.** High

**Check for false alarms.** An opaque foreground with verified text contrast can cover a changing background.

Accessibility · Trust

## Related patterns

[UX475](../UX475/index.md) · [UX479](../UX479/index.md) · [UX516](../UX516/index.md)

## Alternate terms

pause a moving background and protect the text contrast · Apricot Gradient · Gradient Floor · Grid Background · Iris Gradient · Lagoon Gradient

## Sources

[affectUI · Apricot Gradient](<https://www.affectui.com/motion/apricot-gradient>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Gradient Floor](<https://www.affectui.com/motion/gradient-floor>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Grid Background](<https://www.affectui.com/motion/grid-background>) · Free code — Public visual reference. Free component code.

[affectUI · Iris Gradient](<https://www.affectui.com/motion/iris-gradient>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Lagoon Gradient](<https://www.affectui.com/motion/lagoon-gradient>) · Pro code — Public visual reference. Code requires Pro.
