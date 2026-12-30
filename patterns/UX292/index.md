# UX292 · Gesture sign-in

Sign-in and security

Use a previously chosen gesture or pattern to unlock a device or request access.

[Canonical page](https://ai-ux.tedt.org/patterns/UX292/) · [JSON](https://ai-ux.tedt.org/patterns/UX292/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX292)

Let the operating system handle the unlock gesture.

Device locked → Two input methods → Alternative completed

Use Tab to reach See unlock choices. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A drawing editor may require tracing for its core task.

## Portable code

[ux-unlock-method](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Let the operating system handle the unlock gesture. Keep a keyboard-accessible alternative visible and avoid recreating the secret on a web canvas.

## Gesture-only unlock

**Impact.** A person who cannot draw precisely is locked out.

**How to check.** Reach the prompt using only the keyboard.

**Correction.** Expose another approved sign-in method next to the gesture route.

**Regression test.** Complete the alternate flow without dragging or tracing.

**Example severity.** Medium

**Check for false alarms.** A drawing editor may require tracing for its core task.

Accessibility

## App records the unlock path

**Impact.** The interface retains more personal information than the decision requires.

**How to check.** Inspect what the application receives from the device step.

**Correction.** Use a result supplied by the platform and omit movement data.

**Regression test.** Run both options and check that no path is recorded or redisplayed.

**Example severity.** High

**Check for false alarms.** A generic gesture tutorial can use a fictional path unrelated to identity.

Privacy · Security

## Related patterns

[UX291](../UX291/index.md) · [UX290](../UX290/index.md) · [UX298](../UX298/index.md)

## Alternate terms

alternative to a remembered unlock gesture · Gesture authentication

## Sources

[IF Catalogue · Gesture authentication](<https://catalogue.projectsbyif.com/patterns/gesture-authentication/>) · Public
