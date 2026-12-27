# UX538 · Scroll-edge separation

Visual feedback

Introduce a tint or divider as content moves behind a fixed bar, keeping the controls and the scrolling area distinct.

[Canonical page](https://ai-ux.tedt.org/patterns/UX538/) · [JSON](https://ai-ux.tedt.org/patterns/UX538/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/glow/?pattern=UX538)

Separate a sticky bar from moving rows only when content passes underneath it.

Evening schedule → Schedule scrolled → Edge visible

Use Tab to reach Scroll the list. Choose with Enter or Space. Press Escape where Cancel is available. Tab to the schedule, use arrow keys, Home and End and check that the first visible row clears the sticky bar.

A separate stationary header outside the scroller already reserves the required space.

## Portable code

[ux-scroll-edge](https://ai-ux.tedt.org/downloads/glow-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/glow-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.

## Guidance

Separate a sticky bar from moving rows only when content passes underneath it. Reserve enough space for each focused row.

## The fixed bar hides the first focused item

**Impact.** The selected time can sit under a sticky heading even though the browser considers it in view.

**How to check.** Focus each row at narrow widths and after increasing text size. Compare the row and heading rectangles.

**Correction.** Reserve the actual bar height and scroll a focused row clear of the bar. Keep the focus ring inside the viewport.

**Regression test.** Move backward across the top visible row and verify the entire focused target remains visible.

**Example severity.** High

**Check for false alarms.** A separate stationary header outside the scroller already reserves the required space.

Accessibility

## A permanent shadow implies hidden content

**Impact.** A short schedule looks as though earlier stops are missing.

**How to check.** Compare the scrolled, top, resized and no-overflow states. Test switching from a long list to a short one.

**Correction.** Tie the directional cue to the current scroll offset and actual overflow. Recompute it after list or layout changes.

**Regression test.** Scroll down and then home. Shorten the list and resize. The raised edge appears only while content is above it.

**Example severity.** Medium

**Check for false alarms.** A persistent border may mark a region when it does not signal scroll position.

Accessibility · Trust

## Related patterns

[UX516](../UX516/index.md) · [UX539](../UX539/index.md) · [UX475](../UX475/index.md)

## Alternate terms

separate a sticky bar at the scroll edge without hiding keyboard focus · iOS 27 Hard scroll edge

## Sources

[AI UX Playground · iOS 27 Hard scroll edge](<https://aiuxplayground.com/kits/ios-27/scroll-edge-hard>) · Public — Prototype component from AI UX Playground’s independent UI kit.
