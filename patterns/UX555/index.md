# UX555 · Keyboard focus indicator

Visual feedback

Outline the active control as someone moves through the interface with a keyboard. Keep the ring visible within tight layouts.

[Canonical page](https://ai-ux.tedt.org/patterns/UX555/) · [JSON](https://ai-ux.tedt.org/patterns/UX555/index.json) · Release 0.1.0+75c92a5fcb87

Reference with illustration.

No interactive demo, verified tests or verified component package in this release.

## Guidance

Keep the keyboard focus visible as it moves. Check the control at the edge of a scrolled container.

## Invisible focus

**Impact.** People who navigate by keyboard lose their position.

**How to check.** Tab across each interactive element at normal size and zoom. Check clipping and sticky overlays.

**Correction.** Restore a visible focus indicator using the host design tokens. Scroll the control into view when needed.

**Proposed regression test.** Verify the full path in both themes and ensure focus is visible in a narrow window.

## Related patterns

[UX176](../UX176/index.md) · [UX448](../UX448/index.md)

## Alternate terms

tab key · focus ring · keyboard navigation · Focus – Design system

## Sources

[affectUI · Focus – Design system](<https://www.affectui.com/design-system/focus>) · Public — Visual and interaction rules for affectUI components.
