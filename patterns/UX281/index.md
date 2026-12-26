# UX281 · Nearby sharing

Data and consent

Allow a user to identify a nearby recipient and confirm the transfer before sending content.

[Canonical page](https://ai-ux.tedt.org/patterns/UX281/) · [JSON](https://ai-ux.tedt.org/patterns/UX281/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX281)

Distinguish similarly named recipients, confirm the device and payload together and stop when the selected endpoint changes..

Share a public note → Two nearby devices → Confirm device 42 → Device 42 left → Transfer stopped

Use Tab to reach Find devices. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A verified unique account handle may disambiguate the destination.

## Portable code

[ux-recipient-check](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Distinguish similarly named recipients, confirm the device and payload together and stop when the selected endpoint changes.

## A shared name becomes an address

**Impact.** Two nearby devices with the same label can receive each other’s files.

**How to check.** Use two mock recipients with equal display names and inspect the target identifier.

**Correction.** Show a distinguishing detail and bind the chosen device ID to the reviewed attachment.

**Regression test.** Select Alex 42 while Alex 73 is visible. Only device 42 should receive the note.

**Example severity.** High

**Check for false alarms.** A verified unique account handle may disambiguate the destination.

Accessibility · Consent · Privacy · Security

## Discovery overrides confirmation

**Impact.** A device leaving range silently redirects a pending transfer.

**How to check.** Change the available device list between review and send.

**Correction.** Recheck the bound device and payload revision at dispatch. Ask again after any mismatch.

**Regression test.** Replace device 42 with 73. Send nothing until the new destination is reviewed.

**Example severity.** High

**Check for false alarms.** The same endpoint can move within the list without changing its identity.

Accessibility · Consent · Privacy · Security

## Related patterns

[UX274](../UX274/index.md) · [UX508](../UX508/index.md) · [UX277](../UX277/index.md)

## Alternate terms

nearby recipient change · Short-distance sharing

## Sources

[IF Catalogue · Short-distance sharing](<https://catalogue.projectsbyif.com/patterns/short-distance-sharing/>) · Public
