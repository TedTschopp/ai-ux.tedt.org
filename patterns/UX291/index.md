# UX291 · Biometric sign-in

Sign-in and security

Use a face check or fingerprint prompt to authenticate a user on a supported device.

[Canonical page](https://ai-ux.tedt.org/patterns/UX291/) · [JSON](https://ai-ux.tedt.org/patterns/UX291/index.json) · Release 0.13.0+9d451ad4d585

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX291)

Use the platform’s supported verification interface.

Unlock a booking → Device handles the check → Device result received

Use Tab to reach Review device prompt. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

An independent identity proofing flow may have a separate purpose and policy.

## Portable code

[ux-platform-check](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Use the platform’s supported verification interface. Show only its result in the application and keep another permitted method available if the member declines.

## App asks for a face upload

**Impact.** People disclose a sensitive image to complete a device check.

**How to check.** Inspect whether the application requests a file or camera input.

**Correction.** Use the platform prompt and retain only the minimum outcome needed.

**Regression test.** Confirm no photo field, preview or upload appears during sign-in.

**Example severity.** High

**Check for false alarms.** An independent identity proofing flow may have a separate purpose and policy.

Privacy · Security

## Decline opens the same prompt again

**Impact.** The member cannot exercise a choice.

**How to check.** Decline the device prompt and watch for automatic retries.

**Correction.** Return to the method chooser after a decline.

**Regression test.** Decline once. Confirm another method is available and no retry occurs.

**Example severity.** Medium

**Check for false alarms.** A new user action may request a fresh prompt.

Accessibility · Consent

## Related patterns

[UX290](../UX290/index.md) · [UX292](../UX292/index.md) · [UX294](../UX294/index.md)

## Alternate terms

cancel a biometric prompt and choose another method · Biometric authentication using facial recognition · Biometric authentication using fingerprints · iOS 26 Face ID · iOS 27 Face ID

## Sources

[IF Catalogue · Biometric authentication using facial recognition](<https://catalogue.projectsbyif.com/patterns/biometric-authentication-using-facial-recognition/>) · Public

[IF Catalogue · Biometric authentication using fingerprints](<https://catalogue.projectsbyif.com/patterns/biometric-authentication-using-fingerprints/>) · Public

[AI UX Playground · iOS 26 Face ID](<https://aiuxplayground.com/kits/ios-26/face-id>) · Public — Prototype component from AI UX Playground’s independent UI kit.

[AI UX Playground · iOS 27 Face ID](<https://aiuxplayground.com/kits/ios-27/face-id>) · Public — Prototype component from AI UX Playground’s independent UI kit.
