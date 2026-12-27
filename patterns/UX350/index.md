# UX350 · Product bundles

Shopping and payments

Suggest compatible items as a set while allowing individual items to be inspected and removed.

[Canonical page](https://ai-ux.tedt.org/patterns/UX350/) · [JSON](https://ai-ux.tedt.org/patterns/UX350/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX350)

Break the kit into individually priced pieces.

Cook kit → Check pot size → Kit fits

Use Tab to reach Inspect kit. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A sealed manufacturer pack may be sold only as a unit if clearly marked.

## Portable code

[ux-kit-total](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Break the kit into individually priced pieces. Check compatibility and recalculate the total after each removal.

## An optional accessory cannot be removed

**Impact.** The shopper spends more than intended or abandons the kit.

**How to check.** Look for individual remove actions and compare prices after removal.

**Correction.** List each optional item, its price and an accessible remove action.

**Regression test.** Remove the mug and verify a $12 reduction while retaining the stove.

**Example severity.** Medium

**Check for false alarms.** A sealed manufacturer pack may be sold only as a unit if clearly marked.

Consent · Trust

## Compatibility is conveyed by color alone

**Impact.** A shopper can miss that the pot is too wide for the stove.

**How to check.** Select a larger pot without relying on color and read the fit message.

**Correction.** State both measurements, identify the incompatible part and offer a replacement.

**Regression test.** Choose the wide pot and check that the size problem is announced.

**Example severity.** Medium

**Check for false alarms.** Items with no compatibility dependency need no warning.

Accessibility · Trust

## Related patterns

[UX352](../UX352/index.md) · [UX356](../UX356/index.md) · [UX344](../UX344/index.md)

## Alternate terms

remove the optional camping mug · Smart Bundles

## Sources

[AI UX Playground · Smart Bundles](<https://aiuxplayground.com/pattern/smart-bundles#evidence>) · Public — The Evidence section compares product implementations.
