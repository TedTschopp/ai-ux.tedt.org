# UX555 · Keyboard focus indicator

Visual feedback

Outline the active control as someone moves through the interface with a keyboard. Keep the ring visible within tight layouts.

[Canonical page](https://ai-ux.tedt.org/patterns/UX555/) · [JSON](https://ai-ux.tedt.org/patterns/UX555/index.json) · Release 0.11.0+a5501cef8c02

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/approval/?pattern=UX555)

Give keyboard users a visible, unambiguous location before they decide whether to allow an action.

Enter by keyboard → Focus Decline → Advance to Approve → Reverse direction → Exit or restore the trigger

Use Tab and Shift+Tab in both directions. Keep an outline clear of clipping and fixed headers. Preserve the platform highlight in forced colors.

Pointer focus can legitimately omit a keyboard outline. Test real keyboard input and verify an equivalent indicator before reporting a failure.

## Portable code

[ux-focus-group](https://ai-ux.tedt.org/downloads/approval-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/approval-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Browser simulation only. Check the current approved revision again in the service before acting.

## Guidance

Keep the keyboard focus visible as it moves. Check the control at the edge of a scrolled container.

## Invisible focus

**Impact.** People who navigate by keyboard lose their position.

**How to check.** Tab across each interactive element at normal size and zoom. Check clipping and sticky overlays.

**Correction.** Restore a visible focus indicator using the host design tokens. Scroll the control into view when needed.

**Regression test.** Verify the full path in both themes and ensure focus is visible in a narrow window.

**Check for false alarms.** A border or other clear focus treatment can work. An outline property alone does not prove that a keyboard user lost their place.

Accessibility · Autonomous agent behavior

## Focus is clipped

**Impact.** A person may mistake a partly hidden control for an inactive one and accept the wrong action.

**How to check.** Tab to the first and last buttons in a narrow panel. Inspect all four edges and any fixed header.

**Correction.** Reserve space for the ring and move the focused control into view without changing the tab order.

**Regression test.** At a narrow width and in both themes, confirm the outline and its gap fit inside the visible viewport and outside the sticky header.

**Check for false alarms.** A clipped outer shadow is harmless when a separate, clear inner indicator remains visible.

Accessibility

## Related patterns

[UX176](../UX176/index.md) · [UX448](../UX448/index.md)

## Alternate terms

tab key · focus ring · keyboard navigation · Focus – Design system

## Sources

[affectUI · Focus – Design system](<https://www.affectui.com/design-system/focus>) · Public — Visual and interaction rules for affectUI components.
