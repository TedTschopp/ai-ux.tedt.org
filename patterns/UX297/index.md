# UX297 · Presence check

Sign-in and security

Ask whether someone is still using an unattended device before keeping sensitive information visible.

[Canonical page](https://ai-ux.tedt.org/patterns/UX297/) · [JSON](https://ai-ux.tedt.org/patterns/UX297/index.json) · Release 0.20.1+fab74ceb6932

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX297)

Warn before timeout and provide a reachable extension when policy permits.

Shared terminal active → One minute remaining → Private view covered

Use Tab to reach Show time warning. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

The public workshop schedule may remain visible.

## Portable code

[ux-presence-pause](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Warn before timeout and provide a reachable extension when policy permits. Cover private content when the session expires and distinguish presence from an identity check.

## Inactive screen leaks details

**Impact.** A passerby can still read the reservation behind the warning.

**How to check.** Inspect visual and accessible text after expiry.

**Correction.** Remove private details from the expired view and wait for a fresh check.

**Regression test.** Advance the sample clock and confirm that private rows disappear.

**Example severity.** High

**Check for false alarms.** The public workshop schedule may remain visible.

Privacy · Security

## Timeout offers no usable choice

**Impact.** The session ends while someone is reading the notice.

**How to check.** Check focus, timing and keyboard access to the extension.

**Correction.** Announce the warning and expose the permitted extension or explain the limit.

**Regression test.** Use Stay here with the keyboard before expiry and verify the outcome.

**Example severity.** Medium

**Check for false alarms.** A hard limit can apply to a restricted session.

Accessibility · Trust

## Related patterns

[UX296](../UX296/index.md) · [UX285](../UX285/index.md) · [UX300](../UX300/index.md)

## Alternate terms

unattended terminal with accessible timeout warning · Checking if someone is still using the device

## Sources

[IF Catalogue · Checking if someone is still using the device](<https://catalogue.projectsbyif.com/patterns/checking-if-someone-is-still-using-the-device/>) · Public
