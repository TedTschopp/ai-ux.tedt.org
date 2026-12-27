# UX300 · Unusual activity alert

Sign-in and security

Show a suspicious login or transaction in context and ask the owner to confirm or report it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX300/) · [JSON](https://ai-ux.tedt.org/patterns/UX300/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX300)

Identify the event and let the member recognize or report it.

A new visit → Review the session → Report received

Use Tab to reach Inspect activity. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A purely informational banner can be dismissed.

## Portable code

[ux-activity-review](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Identify the event and let the member recognize or report it. Distinguish receipt of a report from the separate outcome of ending a session.

## Closing an alert approves the visit

**Impact.** A dismissal becomes an unintended security decision.

**How to check.** Close the review without choosing a response.

**Correction.** Require an explicit recognize or report action for the named event.

**Regression test.** Cancel the review. Confirm the event is still unresolved.

**Example severity.** High

**Check for false alarms.** A purely informational banner can be dismissed.

Consent · Security

## Report falsely promises sign-out

**Impact.** A member believes the session was ended without a receipt.

**How to check.** Compare the confirmation with the actual effect returned by the host.

**Correction.** Show reporting and session status as two independent facts.

**Regression test.** Return a report receipt alone. Ensure session termination is unconfirmed.

**Example severity.** High

**Check for false alarms.** A verified end-session result may be shown separately.

Security · Trust · Autonomous agent behavior

## Related patterns

[UX296](../UX296/index.md) · [UX297](../UX297/index.md) · [UX304](../UX304/index.md)

## Alternate terms

report an unfamiliar sign in without approving it · Fraud Alert · Unusual activity check

## Sources

[AI UX Playground · Fraud Alert](<https://aiuxplayground.com/pattern/fraud-detection#evidence>) · Public — The Evidence section compares product implementations.

[IF Catalogue · Unusual activity check](<https://catalogue.projectsbyif.com/patterns/unusual-activity-check/>) · Public
