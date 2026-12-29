# UX497 · Local design review

Design system workflows

Run a critique or audit on a local model when design material must stay on the designer’s device.

[Canonical page](https://ai-ux.tedt.org/patterns/UX497/) · [JSON](https://ai-ux.tedt.org/patterns/UX497/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX497)

Require evidence of on-device execution and local storage before processing private designs.

Private mockup → Review boundary → Local check complete

Use Tab to reach Inspect route. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

A separate explicit choice may permit remote review for eligible material.

## Portable code

[ux-local-review](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Require evidence of on-device execution and local storage before processing private designs. If either cannot be verified, keep the draft private and offer a manual review.

## A private review falls back to a remote service

**Impact.** A draft can be sent outside the boundary the designer chose.

**How to check.** Disable the local model in a test environment. Inspect outbound requests and queue destinations.

**Correction.** Keep private work local. When local processing cannot run, offer a manual checklist without transmitting the draft.

**Regression test.** Disable the model and verify zero external requests, queued uploads or remote retries.

**Example severity.** High

**Check for false alarms.** A separate explicit choice may permit remote review for eligible material.

Privacy · Consent

## A local label hides synchronized results

**Impact.** Review notes can leave the device through storage or logging even if inference is local.

**How to check.** Check output destinations and logging configuration independently of the badge.

**Correction.** Require evidence for processing and result storage. Suppress private payloads from diagnostics.

**Regression test.** Mark the output destination unknown. Pause automatic review and preserve the local draft.

**Example severity.** High

**Check for false alarms.** A separate approved export can share selected notes when the user chooses it.

Privacy · Security

## Related patterns

[UX492](../UX492/index.md) · [UX493](../UX493/index.md) · [UX498](../UX498/index.md)

## Alternate terms

keep a private design review on device · Local LLMs as a Designer

## Sources

[Into Design Systems · Local LLMs as a Designer](<https://www.intodesignsystems.com/agenda/local-llms-as-a-designer-bahrenburg>) · Abstract only — Public session description. Recording access may vary.
