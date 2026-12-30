# UX301 · Connection status indicator

Sign-in and security

Present the connection’s protection status near the destination and explain any warning in plain language.

[Canonical page](https://ai-ux.tedt.org/patterns/UX301/) · [JSON](https://ai-ux.tedt.org/patterns/UX301/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX301)

Separate connection protection from the identity and reputation of the destination.

A connection badge → Check the destination → Connection explained

Use Tab to reach Inspect connection. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A separate review may independently verify a listed organization.

## Portable code

[ux-connection-detail](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Separate connection protection from the identity and reputation of the destination. Use text alongside the symbol and report an unavailable observation honestly.

## Lock icon promises a safe destination

**Impact.** Members may treat a connection status as an endorsement.

**How to check.** Read the badge and its expanded explanation together.

**Correction.** Name the destination and describe only the reported connection property.

**Regression test.** Show a protected connection to an unreviewed destination. Keep trust unconfirmed.

**Example severity.** High

**Check for false alarms.** A separate review may independently verify a listed organization.

Security · Trust

## Unknown state looks protected

**Impact.** A green icon appears even when status cannot be read.

**How to check.** Remove the observation and inspect text and visual status.

**Correction.** Use an explicit unavailable label and a visible next step.

**Regression test.** Clear the source and verify the positive badge disappears.

**Example severity.** Medium

**Check for false alarms.** A last-known result may be shown if clearly dated and separated.

Accessibility · Trust

## Related patterns

[UX302](../UX302/index.md) · [UX303](../UX303/index.md) · [UX285](../UX285/index.md)

## Alternate terms

connection indicator is not proof of a trusted site · Indicating something is not secure · Indicating something is secure

## Sources

[IF Catalogue · Indicating something is not secure](<https://catalogue.projectsbyif.com/patterns/indicating-something-is-not-secure/>) · Public

[IF Catalogue · Indicating something is secure](<https://catalogue.projectsbyif.com/patterns/indicating-something-is-secure/>) · Public
