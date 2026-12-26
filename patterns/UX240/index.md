# UX240 · Counterfactual explanation

Evidence and trust

Explain how changing a particular input could have produced a different decision.

[Canonical page](https://ai-ux.tedt.org/patterns/UX240/) · [JSON](https://ai-ux.tedt.org/patterns/UX240/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX240)

Show the original value beside an editable scenario and rerun the same decision rule in isolation.

One matching record → Hypothetical count → Rule evaluated

Use Tab to reach Try a scenario. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

An explicit apply step can intentionally commit a reviewed edit.

## Portable code

[ux-what-if-result](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Show the original value beside an editable scenario and rerun the same decision rule in isolation. Explain which other inputs stayed fixed.

## A preview writes data

**Impact.** Trying a hypothetical value changes the saved object.

**How to check.** Compare the saved record and write count before and after recalculation.

**Correction.** Evaluate changes on a separate copy with no write path.

**Regression test.** Try two matches and confirm the stored value is still one.

**Example severity.** High

**Check for false alarms.** An explicit apply step can intentionally commit a reviewed edit.

Autonomous agent behavior · Trust

## A promise instead of a scenario

**Impact.** A possible result sounds guaranteed.

**How to check.** Check whether conditions and other inputs are visible beside the result.

**Correction.** Label hypothetical results and list the fixed conditions.

**Regression test.** Try one match and two matches. The output must follow the stated rule.

**Example severity.** High

**Check for false alarms.** A deterministic rule can report a definite result for a fully specified scenario.

Autonomous agent behavior · Trust

## Related patterns

[UX239](../UX239/index.md) · [UX247](../UX247/index.md) · [UX508](../UX508/index.md)

## Alternate terms

hypothetical decision change

## Sources

[IF Catalogue · Counterfactual explanation](<https://catalogue.projectsbyif.com/patterns/counterfactual-explanation/>) · Public
