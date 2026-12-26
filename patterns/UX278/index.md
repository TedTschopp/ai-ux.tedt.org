# UX278 · Trusted emergency access

Data and consent

Let a person designate someone who can access specified information under exceptional circumstances.

[Canonical page](https://ai-ux.tedt.org/patterns/UX278/) · [JSON](https://ai-ux.tedt.org/patterns/UX278/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX278)

Let the owner choose the contact, trigger, fields and duration.

Choose a trusted contact → Waiting for a missed check-in → Route available for two hours → Route access ended

Use Tab to reach Designate Sol. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

A separate standing grant can already authorize the same contact.

## Portable code

[ux-trusted-delegate](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

## Guidance

Let the owner choose the contact, trigger, fields and duration. Keep access inactive until the trigger is confirmed and provide a way to end it.

## Naming a contact immediately opens access

**Impact.** A private itinerary becomes available during ordinary use.

**How to check.** Check access before the selected trigger using disposable accounts.

**Correction.** Save an inactive designation and evaluate the trigger, recipient and expiry at each read.

**Regression test.** Name a new contact. Before the simulated missed check-in, no route should be readable.

**Example severity.** High

**Check for false alarms.** A separate standing grant can already authorize the same contact.

Accessibility · Consent · Privacy · Security

## A temporary grant never ends

**Impact.** A contact can revisit notes long after the exception ends.

**How to check.** Check the recipient’s effective scope after expiry or revocation.

**Correction.** Limit the released fields and expire or revoke future access explicitly.

**Regression test.** End the event. Reject new route reads and keep diary entries private throughout.

**Example severity.** High

**Check for false alarms.** A receipt can remain visible after the underlying content is inaccessible.

Accessibility · Consent · Privacy · Security

## Related patterns

[UX269](../UX269/index.md) · [UX274](../UX274/index.md) · [UX279](../UX279/index.md)

## Alternate terms

temporary trusted contact · Emergency contacts

## Sources

[IF Catalogue · Emergency contacts](<https://catalogue.projectsbyif.com/patterns/emergency-contacts/>) · Public
