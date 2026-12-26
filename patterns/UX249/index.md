# UX249 · Experiment comparison

Evidence and trust

Show alternatives and outcome measures together so reviewers can tell which variant met the goal.

[Canonical page](https://ai-ux.tedt.org/patterns/UX249/) · [JSON](https://ai-ux.tedt.org/patterns/UX249/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX249)

Show the goal, counts, rates and competing harms side by side.

Two alternatives → Counts and rates → Criteria evaluated

Use Tab to reach Compare variants. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

Absolute throughput may itself be the declared goal.

## Portable code

[ux-variant-outcomes](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Show the goal, counts, rates and competing harms side by side. Avoid declaring a winner when evidence is missing or criteria conflict.

## Raw totals decide

**Impact.** The larger group appears more successful because more people saw it.

**How to check.** Recalculate rates with the displayed denominators.

**Correction.** Compare equivalent rates and show sample sizes beside them.

**Regression test.** Use unequal group sizes. The design with fewer completions can still have the higher rate.

**Example severity.** High

**Check for false alarms.** Absolute throughput may itself be the declared goal.

Accessibility · Consent · Trust

## Ignoring the safeguard

**Impact.** A faster design creates more wrong readings.

**How to check.** Compare the chosen variant with all predefined acceptance thresholds.

**Correction.** Evaluate each required criterion and retain uncertainty for missing counts.

**Regression test.** Withhold one required error count. The interface must not declare a winner.

**Example severity.** High

**Check for false alarms.** A separate follow-up metric can be optional if labeled that way.

Accessibility · Consent · Trust

## Related patterns

[UX243](../UX243/index.md) · [UX244](../UX244/index.md) · [UX248](../UX248/index.md)

## Alternate terms

compare experiment tradeoffs · Decision testing · Experiment Card

## Sources

[IF Catalogue · Decision testing](<https://catalogue.projectsbyif.com/patterns/decision-testing/>) · Public

[affectUI · Experiment Card](<https://www.affectui.com/components/experiment-card>) · Pro code — Public visual reference. Code requires Pro.
