# UX475 · Transition between views

Visual feedback

Animate the change between two views to help people follow what moved, appeared or disappeared.

[Canonical page](https://ai-ux.tedt.org/patterns/UX475/) · [JSON](https://ai-ux.tedt.org/patterns/UX475/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX475)

Update the destination before animating the change.

Garden map → Stop requested → Stop in view

Use Tab to reach Open the stop. Choose with Enter or Space. Press Escape where Cancel is available. Open the stop by keyboard. Check the destination label and return control, then verify that Tab skips the previous view.

Two views may coexist in a comparison when both are labeled and reachable.

## Portable code

[ux-view-shift](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Update the destination before animating the change. Keep a stable return control and discard completions from earlier views.

## An old transition restores a dismissed view

**Impact.** A late frame can put someone back in a place they left and target the wrong action.

**How to check.** Open details, return to the map and complete the earlier request last. Inspect the visible heading and selected record.

**Correction.** Commit the requested destination immediately. Match completion to the current request and cancel superseded visual work.

**Regression test.** Reverse the completion order and verify that the map remains current. A repeated completion must have no effect.

**Example severity.** High

**Check for false alarms.** Two views may coexist in a comparison when both are labeled and reachable.

Trust · Autonomous agent behavior

## Both views stay in the tab sequence

**Impact.** Keyboard focus can disappear into an outgoing panel even after the destination looks ready.

**How to check.** Tab while the transition runs. Inspect active elements and the accessibility tree before and after it finishes.

**Correction.** Keep only the active content interactive. Retain a stable trigger or focus the destination heading and support an instant change.

**Regression test.** Repeat forward and back with reduced motion. Each step has one current view and a visible focus target.

**Example severity.** High

**Check for false alarms.** An intentional split view exposes both panes with explicit navigation.

Accessibility

## Related patterns

[UX474](../UX474/index.md) · [UX478](../UX478/index.md) · [UX538](../UX538/index.md)

## Alternate terms

keep the current view when an older transition finishes late · Blur Crossfade · Motion – Design system

## Sources

[affectUI · Blur Crossfade](<https://www.affectui.com/motion/blur-crossfade>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Motion – Design system](<https://www.affectui.com/design-system/motion>) · Public — Visual and interaction rules for affectUI components.
