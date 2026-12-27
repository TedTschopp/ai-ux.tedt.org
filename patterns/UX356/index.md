# UX356 · Return risk guidance

Shopping and payments

Flag a possible mismatch before purchase and offer a more suitable alternative or additional fit information.

[Canonical page](https://ai-ux.tedt.org/patterns/UX356/) · [JSON](https://ai-ux.tedt.org/patterns/UX356/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX356)

Explain the measurement behind a fit warning and offer a compatible option.

Trail backpack → Torso length in cm → Try the long pack

Use Tab to reach Check backpack. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

An explicitly selected prior measurement can be reused within its stated scope.

## Portable code

[ux-fit-range](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Explain the measurement behind a fit warning and offer a compatible option. Preserve shopper choice when measurements are missing.

## The assistant invents a body measurement

**Impact.** An unsupported personal inference can produce a misleading recommendation.

**How to check.** Skip the optional measurement and inspect the suggested size.

**Correction.** Allow skipping and show a size chart without predicting a fit.

**Regression test.** With no input, verify the chart remains and the recommendation disappears.

**Example severity.** Medium

**Check for false alarms.** An explicitly selected prior measurement can be reused within its stated scope.

Privacy · Trust

## The warning blocks a deliberate choice

**Impact.** People buying a gift cannot compare or override a suggested size.

**How to check.** Try a different size by keyboard after a warning.

**Correction.** Explain the range and keep size choices and measured alternatives available.

**Regression test.** Check 49 cm against both ranges. Confirm the longer pack is offered.

**Example severity.** Medium

**Check for false alarms.** A documented safety restriction may require a hard stop.

Accessibility · Consent

## Related patterns

[UX350](../UX350/index.md) · [UX352](../UX352/index.md) · [UX358](../UX358/index.md)

## Alternate terms

explain a backpack size mismatch · Return Prediction

## Sources

[AI UX Playground · Return Prediction](<https://aiuxplayground.com/pattern/return-prediction#evidence>) · Public — The Evidence section compares product implementations.
