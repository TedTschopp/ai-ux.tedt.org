# UX293 · One-time verification code

Sign-in and security

Collect a temporary code from a text message or authenticator, then make success or expiry clear.

[Canonical page](https://ai-ux.tedt.org/patterns/UX293/) · [JSON](https://ai-ux.tedt.org/patterns/UX293/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX293)

Support a complete code in one operation.

Waiting for a code → Entire sample entered → Code accepted

Use Tab to reach Fill sample code. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

Visually separate boxes can still accept the whole value.

## Portable code

[ux-code-status](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Support a complete code in one operation. Keep the input label and expiry visible. A filled field waits for the host’s decision before showing success.

## Forced digit-by-digit entry

**Impact.** A member must retype a value they already have.

**How to check.** Test autofill or paste with an authorized synthetic fixture.

**Correction.** Use one labeled input or support pasting the entire value in one operation.

**Regression test.** Supply the full fixture once and confirm all positions are represented.

**Example severity.** Medium

**Check for false alarms.** Visually separate boxes can still accept the whole value.

Accessibility

## Filled code means success

**Impact.** A complete but expired sample produces a false success message.

**How to check.** Delay the service response after filling the last position.

**Correction.** Wait for the current verification result and explain expiry inline.

**Regression test.** Return expiry, request a new sample and verify no prior value remains.

**Example severity.** High

**Check for false alarms.** A local indicator may report completeness only.

Security · Trust

## Related patterns

[UX286](../UX286/index.md) · [UX290](../UX290/index.md) · [UX294](../UX294/index.md)

## Alternate terms

expired one time code and whole value entry · Multi-factor authentication using a code generator · Multi-factor authentication using text message · OTP Input · SMS / Text

## Sources

[IF Catalogue · Multi-factor authentication using a code generator](<https://catalogue.projectsbyif.com/patterns/multi-factor-authentication-using-a-code-generator/>) · Public

[IF Catalogue · Multi-factor authentication using text message](<https://catalogue.projectsbyif.com/patterns/multi-factor-authentication-using-text-message/>) · Public

[affectUI · OTP Input](<https://www.affectui.com/components/otp-input>) · Free code — Public visual reference. Free component code.

[AI Interaction Atlas · SMS / Text](<https://ai-interaction.com/atlas/touchpoints>) · Public — Find “SMS / Text” in the touchpoint list.
