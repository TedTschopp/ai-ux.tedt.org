# UX277 · Sensitive data masking

Data and consent

Conceal private values in a preview, conversation or shared screen and control when they can be revealed.

[Canonical page](https://ai-ux.tedt.org/patterns/UX277/) · [JSON](https://ai-ux.tedt.org/patterns/UX277/index.json) · Release 0.1.0+75c92a5fcb87

Reference with illustration.

No interactive demo, verified tests or verified component package in this release.

## Guidance

Hide private values until someone deliberately reveals them. Make it easy to conceal them again.

## Cosmetic masking

**Impact.** A covered value can still appear in copied text or an accessible label.

**How to check.** Use synthetic data and inspect the masked control, its accessible name and its copy action.

**Correction.** Keep the full value out of the masked presentation. Reveal it only on deliberate request.

**Proposed regression test.** Confirm masked copy and accessible text omit the fixture value before reveal and after hiding again.

## Related patterns

[UX270](../UX270/index.md) · [UX166](../UX166/index.md)

## Alternate terms

hide private information · redact · sensitive data · Privacy Filters · Masking personal data

## Sources

[AI UX Playground · Privacy Filters](<https://aiuxplayground.com/pattern/privacy-blur#evidence>) · Public — The Evidence section compares product implementations.

[IF Catalogue · Masking personal data](<https://catalogue.projectsbyif.com/patterns/masking-personal-data/>) · Public
