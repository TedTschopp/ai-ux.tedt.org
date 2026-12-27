# UX290 · Physical verification device

Sign-in and security

Prompt the user to present a registered device as an additional sign-in step.

[Canonical page](https://ai-ux.tedt.org/patterns/UX290/) · [JSON](https://ai-ux.tedt.org/patterns/UX290/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX290)

Name the workshop and intended operation before the device prompt.

Pass management → Waiting for the device → Device step confirmed

Use Tab to reach Request device check. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A pending animation can say that a request was sent.

## Portable code

[ux-device-prompt](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Name the workshop and intended operation before the device prompt. Show a distinct result for cancellation or a missing device and offer another approved route.

## Prompt counts as a completed check

**Impact.** A pending system dialog is mistaken for approval.

**How to check.** Compare the page with a device request that has no result.

**Correction.** Show confirmation only for a completed matching host result.

**Regression test.** Leave the prompt open. Verify that the change is still pending.

**Example severity.** High

**Check for false alarms.** A pending animation can say that a request was sent.

Security · Trust

## Missing device causes a dead end

**Impact.** A member without the device cannot find a supported alternative.

**How to check.** Cancel the prompt and inspect available routes.

**Correction.** Explain the requirement and provide the approved recovery path.

**Regression test.** Choose device unavailable. Check for help and zero changes.

**Example severity.** High

**Check for false alarms.** Some operations may require a specific device by policy.

Accessibility · Security

## Related patterns

[UX291](../UX291/index.md) · [UX294](../UX294/index.md) · [UX296](../UX296/index.md)

## Alternate terms

registered device prompt and missing key alternative · Multi-factor authentication with a physical object

## Sources

[IF Catalogue · Multi-factor authentication with a physical object](<https://catalogue.projectsbyif.com/patterns/multi-factor-authentication-with-a-physical-object/>) · Public
