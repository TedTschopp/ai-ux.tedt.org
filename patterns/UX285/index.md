# UX285 · Account sign-in

Sign-in and security

Establish the current identity before opening personal records or privileged actions.

[Canonical page](https://ai-ux.tedt.org/patterns/UX285/) · [JSON](https://ai-ux.tedt.org/patterns/UX285/index.json) · Release 0.14.0+66422c170f12

Reference with illustration.

[Try the comparison](https://ai-ux.tedt.org/learn/workshop/?pattern=UX285)

Show the selected workshop before opening a personal booking.

A private booking → Check the member → Booking opened

Use Tab to reach Review account. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected workshop.

A public event schedule may be visible to anyone.

## Portable code

[ux-account-boundary](https://ai-ux.tedt.org/downloads/workshop-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/workshop-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are interface simulations. The identity provider and service must enforce the access decision.

## Guidance

Show the selected workshop before opening a personal booking. Keep the record covered until the host confirms the current member and request. Check again after a switch.

## Booking visible before sign-in

**Impact.** A shared screen reveals another member’s reservation.

**How to check.** Inspect the view and accessible names before confirmation.

**Correction.** Render a neutral placeholder until the current request succeeds.

**Regression test.** Start with a remembered member and no active confirmation. Check that the booking stays covered.

**Example severity.** High

**Check for false alarms.** A public event schedule may be visible to anyone.

Privacy · Security · Trust

## Late result opens another account

**Impact.** A response from the old account appears after a switch.

**How to check.** Change the selected member while confirmation is pending.

**Correction.** Bind the response to the active member, workshop and request.

**Regression test.** Deliver the old result after a switch and verify that no details appear.

**Example severity.** High

**Check for false alarms.** Switching the visual theme does not change the member.

Privacy · Security · Autonomous agent behavior

## Related patterns

[UX287](../UX287/index.md) · [UX297](../UX297/index.md) · [UX304](../UX304/index.md)

## Alternate terms

confirm the current account before opening a booking · Intro to Multi-Agent Systems Vol 1 · Authenticate / Identify

## Sources

[Voice of AI · Intro to Multi-Agent Systems Vol 1](<https://www.voiceofai.io/chapters/multi-agent-systems-vol-1>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[AI Interaction Atlas · Authenticate / Identify](<https://ai-interaction.com/atlas/human>) · Public — Find “Authenticate / Identify” in the list.
