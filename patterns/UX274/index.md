# UX274 · Third-party sharing consent

Data and consent

Name the recipient and the information being shared before asking whether to continue.

[Canonical page](https://ai-ux.tedt.org/patterns/UX274/) · [JSON](https://ai-ux.tedt.org/patterns/UX274/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX274)

Use a separate decision when a service intends to pass trip details to another organization.

Request a quote → Check partner and fields → Authorize the request → Change company → Block or send after review

Use Escape to keep the plan private. After a switch, announce the changed recipient and return focus to a review action.

A name change alone may describe the same organization. Confirm the stable recipient identity and purpose first.

## Portable code

[ux-partner-consent](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Show the actual company, fields and purpose together. Treat a change to any of them as a new request. Compare the approved scope with the outgoing request at delivery.

## A partner is described only as a category

**Impact.** The traveler cannot tell which company receives the plan.

**How to check.** Compare the transfer destination with the confirmation and accessible name.

**Correction.** Show the receiving company, exact fields and purpose before the choice.

**Regression test.** Open review. Verify the recipient, route and date before agreement.

**Example severity.** High

**Check for false alarms.** An internal service alias may resolve to the same named controller.

Consent · Privacy · Security

## The agent reuses a decision for another partner

**Impact.** A different company receives details without a decision about that company.

**How to check.** Change the destination after approval and inspect the transfer count.

**Correction.** Bind approval to subject, recipient, purpose, fields and revision. Recheck at send time.

**Regression test.** Switch to Cove Ferries after approving Alder Rail. Expect zero transfers until fresh review.

**Example severity.** High

**Check for false alarms.** A renamed display label with the same service identity and scope can preserve approval.

Autonomous agent behavior · Consent · Security

## Related patterns

[UX269](../UX269/index.md) · [UX271](../UX271/index.md) · [UX276](../UX276/index.md) · [UX280](../UX280/index.md)

## Alternate terms

changed partner · Consent to data sharing with a third party

## Sources

[IF Catalogue · Consent to data sharing with a third party](<https://catalogue.projectsbyif.com/patterns/consent-to-data-sharing-with-a-third-party/>) · Public
