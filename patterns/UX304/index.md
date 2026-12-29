# UX304 · Security settings

Sign-in and security

Group sign-in policies, identity provider settings and two-step verification in a single management area.

[Canonical page](https://ai-ux.tedt.org/patterns/UX304/) · [JSON](https://ai-ux.tedt.org/patterns/UX304/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX304)

Show scope, previous value and proposed change together.

Account settings → Proposed two-step check → Setting confirmed

Use Tab to reach Review change. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A clearly labeled organization-wide policy can apply to multiple groups.

## Portable code

[ux-policy-review](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Show scope, previous value and proposed change together. Distinguish pending changes from applied settings and wait for the current service receipt before updating the summary.

## One switch changes every workshop

**Impact.** Members expect a local policy but affect other groups.

**How to check.** Check the affected workspace list before and after saving.

**Correction.** Identify the target workspace and limit changes to the reviewed scope.

**Regression test.** Change one workshop and inspect the second one for unintended changes.

**Example severity.** High

**Check for false alarms.** A clearly labeled organization-wide policy can apply to multiple groups.

Consent · Security

## Pending request appears applied

**Impact.** A member relies on a setting that never took effect.

**How to check.** Compare the summary against a delayed or rejected receipt.

**Correction.** Show the prior value until a matching current receipt confirms the change.

**Regression test.** Return a stale revision. Verify that the prior policy remains in effect.

**Example severity.** High

**Check for false alarms.** A pending preview is fine when clearly distinguished from the effective state.

Security · Trust · Autonomous agent behavior

## Related patterns

[UX290](../UX290/index.md) · [UX294](../UX294/index.md) · [UX300](../UX300/index.md)

## Alternate terms

review security settings changes before saving · Settings / Security

## Sources

[affectUI · Settings / Security](<https://www.affectui.com/screens/settings-security>) · Pro code — Public visual reference. Code requires Pro.
