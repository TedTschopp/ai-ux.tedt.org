# UX280 · Expiring share

Data and consent

Limit shared access to a defined period and display the expiration to both parties.

[Canonical page](https://ai-ux.tedt.org/patterns/UX280/) · [JSON](https://ai-ux.tedt.org/patterns/UX280/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sharing/?pattern=UX280)

Use an expiring share when a recipient needs temporary access to a changing resource.

Temporary link → Viewer access → Cutoff reached or stopped early → Old link blocked

Use Enter to open as viewer and advance the test clock. Keep the cutoff and outcome available in text and announce the blocked state.

A recipient may retain a previously downloaded file. Distinguish access to a saved copy from a new request to the service.

## Portable code

[ux-expiring-share](https://ai-ux.tedt.org/downloads/sharing-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sharing-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.

## Guidance

Give both people the same deadline. Check current time and revocation on every open. A cached preview or a previously valid link cannot renew the grant.

## The viewer keeps access at the cutoff

**Impact.** A link remains usable beyond its stated lifetime.

**How to check.** Compare a viewer open one instant before and exactly at expiration.

**Correction.** Show the same end time on both sides and enforce an exclusive upper bound on every read.

**Regression test.** Open at 10:00, advance to 10:30 and verify the old link is blocked.

**Example severity.** High

**Check for false alarms.** A local copy may still be readable with no new request.

Security · Trust

## Early withdrawal leaves a cached link active

**Impact.** A recipient can reopen the plan despite a stop request.

**How to check.** Revoke before expiry and reuse the previously issued link.

**Correction.** Resolve every open against the current grant, including its withdrawal state.

**Regression test.** Create a link, stop early and try the same link again. Deny it immediately.

**Example severity.** High

**Check for false alarms.** An offline screenshot cannot be recalled by closing a link.

Privacy · Consent · Autonomous agent behavior

## Related patterns

[UX271](../UX271/index.md) · [UX272](../UX272/index.md) · [UX274](../UX274/index.md) · [UX507](../UX507/index.md)

## Alternate terms

expired link · Time-limited sharing

## Sources

[IF Catalogue · Time-limited sharing](<https://catalogue.projectsbyif.com/patterns/time-limited-sharing/>) · Public
