# UX296 · Continuous identity checks

Sign-in and security

Check for changes in behavior after sign-in and request confirmation when a session needs revalidation.

[Canonical page](https://ai-ux.tedt.org/patterns/UX296/) · [JSON](https://ai-ux.tedt.org/patterns/UX296/index.json) · Release 0.18.0+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX296)

Explain a request for confirmation in neutral language.

Booking draft → Confirmation requested → Draft restored

Use Tab to reach Simulate a change. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A confirmed policy violation may need a separate notice.

## Portable code

[ux-session-review](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Explain a request for confirmation in neutral language. Protect the current draft and resume only after the host confirms the active session. A behavior signal alone cannot identify a person.

## Behavior change means misconduct

**Impact.** A different input device is mistaken for wrongdoing.

**How to check.** Read the explanation after a simulated change in input.

**Correction.** Explain the need for another check without assigning blame.

**Regression test.** Use a different input method and check for neutral wording and a review path.

**Example severity.** Medium

**Check for false alarms.** A confirmed policy violation may need a separate notice.

Accessibility · Trust

## Background check submits the draft

**Impact.** A user revalidates a session and accidentally commits work.

**How to check.** Inspect side effects after the identity check.

**Correction.** Restore the draft without replaying any pending submission.

**Regression test.** Confirm the session. Expect one restored draft and zero submissions.

**Example severity.** Medium

**Check for false alarms.** A user can explicitly confirm a reviewed booking afterwards.

Consent · Autonomous agent behavior

## Related patterns

[UX297](../UX297/index.md) · [UX300](../UX300/index.md) · [UX285](../UX285/index.md)

## Alternate terms

review a session change without losing work · Ongoing authentication through behaviour

## Sources

[IF Catalogue · Ongoing authentication through behaviour](<https://catalogue.projectsbyif.com/patterns/ongoing-authentication-through-behaviour/>) · Concept
