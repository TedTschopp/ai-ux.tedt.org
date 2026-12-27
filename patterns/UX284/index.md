# UX284 · Data marketplace

Data and consent

Retired approach. Use UX270 instead. Historical description — An archived model lets individuals set terms for selling access to personal data. IF raises concerns about informed consent.

[Canonical page](https://ai-ux.tedt.org/patterns/UX284/) · [JSON](https://ai-ux.tedt.org/patterns/UX284/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/field/?pattern=UX284)

Recognize the archived approach and offer an independent, initially off choice for a named purpose.

Keep the guide available → Contribution is optional → Guide still available

Use Tab to reach Review optional use. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen note.

An independently granted choice may already cover one named purpose.

## Correction only · use UX270

[ux-optional-release](https://ai-ux.tedt.org/downloads/field-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/field-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.

**Discouraged. Do not implement as a recommended pattern.**

## Guidance

The archived marketplace is shown for recognition only. Use UX270 for a separate, initially off choice. Keep ordinary access available without contributing personal records.

## A reward implies permission

**Impact.** Opening the offer is mistaken for permission to disclose a personal record.

**How to check.** Open or skip the offer and compare the actual recipients and fields with the decision history.

**Correction.** Use UX270 with an explicit choice per purpose. Leave the default off and preserve ordinary use.

**Regression test.** Skip the offer. The guide must remain usable with no new disclosure.

**Example severity.** High

**Check for false alarms.** An independently granted choice may already cover one named purpose.

Accessibility · Consent · Privacy · Trust

## One offer authorizes every field

**Impact.** An optional count becomes a transfer of the full notebook.

**How to check.** Inspect recipient, purpose, fields and expiry in a disposable export.

**Correction.** Implement only the correction. Specify the public count and recipient, then issue a matching receipt.

**Regression test.** Opt into the count once. One count should reach the named survey without a pin or diary.

**Example severity.** High

**Check for false alarms.** A count computed entirely on the device may never leave it.

Accessibility · Consent · Privacy · Trust

## Related patterns

[UX270](../UX270/index.md) · [UX274](../UX274/index.md) · [UX283](../UX283/index.md)

## Alternate terms

retired data marketplace · Marketplace

## Sources

[IF Catalogue · Marketplace](<https://catalogue.projectsbyif.com/patterns/marketplace/>) · Archived — Retired by IF. Included for historical comparison.
