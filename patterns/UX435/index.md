# UX435 · Customer logos and testimonials

Shopping and payments

Use recognizable customer marks or attributed testimonials to show who uses a service and what they report.

[Canonical page](https://ai-ux.tedt.org/patterns/UX435/) · [JSON](https://ai-ux.tedt.org/patterns/UX435/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX435)

Show the exact approved words with attribution and context.

Club endorsement → Review the source → Approved quote

Use Tab to reach View quote. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A restricted internal archive can retain an authorized record.

## Portable code

[ux-quote-credit](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Show the exact approved words with attribution and context. Remove the endorsement when permission ends or its source is missing.

## A quote outlives permission

**Impact.** A withdrawn endorsement remains publicly attributed to the customer.

**How to check.** Withdraw permission and inspect every rendered placement.

**Correction.** Check current permission for this placement and remove the whole endorsement on withdrawal.

**Regression test.** Withdraw permission and verify both the attribution and excerpt leave the public card.

**Example severity.** High

**Check for false alarms.** A restricted internal archive can retain an authorized record.

Privacy · Consent

## A logo implies an invented claim

**Impact.** An anonymous graphic can make a limited comment look like a broad recommendation.

**How to check.** Compare the accessible endorsement with the approved source text.

**Correction.** Give the speaker, role, product context and exact words in text.

**Regression test.** Remove the source and verify no synthesized endorsement replaces it.

**Example severity.** Medium

**Check for false alarms.** A clearly labeled customer list can use marks without a quotation.

Trust · Accessibility

## Related patterns

[UX351](../UX351/index.md) · [UX557](../UX557/index.md) · [UX345](../UX345/index.md)

## Alternate terms

verify quote permission and attribution · Logo Marquee · Testimonial Wall

## Sources

[affectUI · Logo Marquee](<https://www.affectui.com/blocks/logo-marquee>) · Free code — Public visual reference. Free component code.

[affectUI · Testimonial Wall](<https://www.affectui.com/blocks/testimonial-wall>) · Free code — Public visual reference. Free component code.
