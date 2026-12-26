# UX277 · Sensitive data masking

Data and consent

Conceal private values in a preview, conversation or shared screen and control when they can be revealed.

[Canonical page](https://ai-ux.tedt.org/patterns/UX277/) · [JSON](https://ai-ux.tedt.org/patterns/UX277/index.json) · Release 0.11.0+a5501cef8c02

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/privacy/?pattern=UX277)

Conceal personal data in a shared preview. Reveal only the requested reference in a private view and use a redacted value for the shared preview and copy action.

Render only a masked reference → Test the text shared with another surface → Reveal deliberately in the private view → Conceal on Hide, Escape, closing the panel, a hidden tab or a profile change

Show and Hide share one focus position. Escape conceals a visible value. Announce visibility and copy status without reading the private value into the status message.

A short hint can itself be sensitive. Omit the ending if the context requires complete concealment. Masking a view does not authorize access to the underlying record.

## Portable code

[ux-masked-value](https://ai-ux.tedt.org/downloads/privacy-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/privacy-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Browser simulation only. Enforce the saved preference and access controls in the service.

## Guidance

Hide private values until someone deliberately reveals them. Make it easy to conceal them again.

## Cosmetic masking

**Impact.** A covered value can still appear in copied text or an accessible label.

**How to check.** Use synthetic data and inspect the masked control, its accessible name and its copy action.

**Correction.** Keep the full value out of the masked presentation. Reveal it only on deliberate request.

**Regression test.** Confirm masked copy and accessible text omit the fixture value before reveal and after hiding again.

**Check for false alarms.** A deliberately authorized private view can display a full value. Check the masked state and the shared surface separately.

Privacy · Security · Accessibility

## Reveal persists across records

**Impact.** A private reference may appear to the next person or on a newly shared screen.

**How to check.** Reveal a fictional value, then close, switch tabs or switch records. Inspect both the accessible text and the shared preview.

**Correction.** Clear temporary disclosure on exit or record changes. Clear old content and reject events for outdated revisions.

**Regression test.** Reveal, conceal with Escape, then switch to a second reference. Check that neither full value appears in the hidden control, accessibility text or simulated paste.

**Check for false alarms.** An explicit reveal can remain visible during the current private interaction. It cannot authorize a different record.

Privacy · Security · Trust

## Related patterns

[UX270](../UX270/index.md) · [UX166](../UX166/index.md)

## Alternate terms

hide private information · redact · sensitive data · Privacy Filters · Masking personal data

## Sources

[AI UX Playground · Privacy Filters](<https://aiuxplayground.com/pattern/privacy-blur#evidence>) · Public — The Evidence section compares product implementations.

[IF Catalogue · Masking personal data](<https://catalogue.projectsbyif.com/patterns/masking-personal-data/>) · Public
