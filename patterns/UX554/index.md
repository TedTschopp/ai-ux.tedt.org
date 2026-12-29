# UX554 · User flow diagram

Design system workflows

Connect a series of screens with arrows and gesture markers to explain what takes someone from one state to the next.

[Canonical page](https://ai-ux.tedt.org/patterns/UX554/) · [JSON](https://ai-ux.tedt.org/patterns/UX554/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX554)

Label each transition with its trigger and destination.

Trip flow → Choose a route → Trip saved

Use Tab to reach See screens. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

A purely visual complement can use gestures if an equivalent text route is present.

## Portable code

[ux-journey-path](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Label each transition with its trigger and destination. Include an accessible alternative for gestures and show recovery routes.

## The diagram requires a gesture to understand it

**Impact.** A swipe-only route excludes people using a keyboard or switch.

**How to check.** Trace the flow from the written actions without seeing the connecting arrows.

**Correction.** Label the trigger, provide a keyboard action and name the next screen in reading order.

**Regression test.** Use Enter instead of tapping a train. Confirm that the same details screen opens.

**Example severity.** Medium

**Check for false alarms.** A purely visual complement can use gestures if an equivalent text route is present.

Accessibility · Trust

## The diagram always ends in success

**Impact.** A failed save may be treated as a completed trip in generated code.

**How to check.** Follow the save route with the connection unavailable.

**Correction.** Include an explicit pending or failed branch, preserved selection and a retry decision.

**Regression test.** Go offline before save and verify that the route ends in retry with zero confirmed saves.

**Example severity.** High

**Check for false alarms.** A happy-path sketch may defer errors to a clearly linked recovery diagram.

Autonomous agent behavior · Trust

## Related patterns

[UX551](../UX551/index.md) · [UX553](../UX553/index.md) · [UX496](../UX496/index.md)

## Alternate terms

follow screen transitions and gesture alternatives · Wireframe Flow · Wireframe Gestures

## Sources

[AI UX Playground · Wireframe Flow](<https://aiuxplayground.com/kits/wireframe/flow>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · Wireframe Gestures](<https://aiuxplayground.com/kits/wireframe/gestures>) · Public — Prototype component from AI UX Playground’s independent UI kit.
