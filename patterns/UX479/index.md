# UX479 · Pointer-responsive card

Visual feedback

Change a card’s tilt with pointer movement to suggest depth and interactivity.

[Canonical page](https://ai-ux.tedt.org/patterns/UX479/) · [JSON](https://ai-ux.tedt.org/patterns/UX479/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX479)

Use shallow tilt as optional decoration.

Garden postcard → Postcard ready → One action for all

Use Tab to reach Inspect postcard. Choose with Enter or Space. Press Escape where Cancel is available. Focus the note button, press Space and press Enter to close. Hover and focus alone must leave the action untouched.

A redundant highlight may be exclusive to hover if it adds no functionality or information.

## Portable code

[ux-tilt-preview](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Use shallow tilt as optional decoration. Keep the hit target fixed and give touch and keyboard users the same action.

## A hover-only postcard hides the route

**Impact.** A visitor using a keyboard, switch or touch screen cannot reach information that appears only on hover.

**How to check.** Use the interface without a mouse. Compare the available note and actions against the hover view.

**Correction.** Use a persistent native disclosure with a visible label and expanded state. Keep the illustration decorative.

**Regression test.** Open and close the same note with Enter, Space and tap. Confirm that the text is the same each time.

**Example severity.** High

**Check for false alarms.** A redundant highlight may be exclusive to hover if it adds no functionality or information.

Accessibility

## A moving hit target triggers unintended actions

**Impact.** Moving the control under a pointer can cancel or misdirect a click. Collecting movement for an unrelated purpose can also surprise visitors.

**How to check.** Track the button rectangle during tilt and check whether hovering dispatches commands or stores pointer coordinates.

**Correction.** Transform only a non-interactive layer, cap the angle, clear it on exit and avoid persisting pointer coordinates.

**Regression test.** Move to every corner and cancel a pointer. Check a fixed target, no automatic action and a neutral resting position.

**Example severity.** Medium

**Check for false alarms.** A user-controlled spatial manipulation tool may need coordinates for the current gesture.

Accessibility · Consent · Privacy

## Related patterns

[UX474](../UX474/index.md) · [UX475](../UX475/index.md) · [UX555](../UX555/index.md)

## Alternate terms

offer the same card details with hover touch and keyboard · Tilt Card

## Sources

[affectUI · Tilt Card](<https://www.affectui.com/motion/tilt-card>) · Pro code — Public visual reference. Code requires Pro.
