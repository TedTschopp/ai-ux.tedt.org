# UX276 · Minimal disclosure

Data and consent

Confirm only the required fact, such as eligibility, without disclosing an entire underlying record.

[Canonical page](https://ai-ux.tedt.org/patterns/UX276/) · [JSON](https://ai-ux.tedt.org/patterns/UX276/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX276)

Use minimal disclosure when a recipient only needs the answer to a narrow question.

Eligibility requested → Valid or expired pass → Result and transmitted fields

Use keyboard controls for both pass outcomes. Inspect the plain-text fields and verify the fare result is understandable without color.

A verification service may need more evidence than the final recipient. Check each transfer separately and document its purpose.

## Portable code

[ux-minimal-disclosure](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Build a new result from an explicit list of fields. An eligibility check can return one Boolean. Inspect the delivery payload because hiding a field on screen does not remove it from the transfer.

## An eligibility query exposes the entire pass

**Impact.** The desk receives details it does not need.

**How to check.** Inspect the outgoing field names after a successful check.

**Correction.** Construct a new result containing only the eligibility fact.

**Regression test.** A valid pass sends one true field without a name, number or station.

**Example severity.** High

**Check for false alarms.** A separate authorized verification step may need the original record.

Privacy · Security

## A negative result triggers a diagnostic disclosure

**Impact.** A failed discount check reveals private record details.

**How to check.** Compare the payload shapes for positive, negative and unknown results.

**Correction.** Use the same allowlist for either outcome and hold an unknown result for review.

**Regression test.** An expired pass sends only false. An unknown pass produces no payload.

**Example severity.** High

**Check for false alarms.** A private service diagnostic is different from a message to the recipient.

Privacy · Autonomous agent behavior

## Related patterns

[UX265](../UX265/index.md) · [UX274](../UX274/index.md) · [UX277](../UX277/index.md)

## Alternate terms

eligibility only · Minimal sharing

## Sources

[IF Catalogue · Minimal sharing](<https://catalogue.projectsbyif.com/patterns/minimal-sharing/>) · Public
