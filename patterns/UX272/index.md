# UX272 · Consent reminder

Data and consent

Remind users of existing choices at meaningful intervals and give them a route to update them.

[Canonical page](https://ai-ux.tedt.org/patterns/UX272/) · [JSON](https://ai-ux.tedt.org/patterns/UX272/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX272)

Use a reminder when a time-limited permission approaches its review date.

Active grant → Reminder due → Dismiss or review → Expired, withdrawn or renewed

Use Tab to reach Dismiss and Review. Announce the date after dismissal, renewal and withdrawal. A reminder should never trap focus.

A read-only reminder may point to an existing settings page. Verify that its dismissal leaves the decision intact.

## Portable code

[ux-consent-reminder](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Show the current choice, responsible company and deadline. Dismissing a reminder should preserve the original term. Offer explicit renewal and an equally available stop action.

## Dismissal silently renews permission

**Impact.** An agent keeps access after its original deadline.

**How to check.** Record expiry, dismiss the reminder and inspect the current grant.

**Correction.** Keep dismissal separate from any grant mutation.

**Regression test.** Dismiss on day 23. Access must end on day 30.

**Example severity.** Medium

**Check for false alarms.** A separate renewal from another verified action can change the end date.

Consent · Autonomous agent behavior

## A reminder offers no route to change access

**Impact.** The person gets a warning without a usable next step.

**How to check.** Try reaching withdrawal and renewal from the reminder using the keyboard.

**Correction.** Offer a review step showing both stop and renew choices.

**Regression test.** Review and stop, then reset and explicitly renew. Verify distinct outcomes.

**Example severity.** Medium

**Check for false alarms.** An accessible settings link may provide both decisions.

Accessibility · Trust

## Related patterns

[UX271](../UX271/index.md) · [UX273](../UX273/index.md) · [UX280](../UX280/index.md)

## Alternate terms

dismiss without renewal · Remind people of their choices

## Sources

[IF Catalogue · Remind people of their choices](<https://catalogue.projectsbyif.com/patterns/remind-people-of-their-choices/>) · Public
