# UX502 · Competing proposals

Agent coordination

Give separate agents opposing positions to explore before a reviewer evaluates the competing arguments.

[Canonical page](https://ai-ux.tedt.org/patterns/UX502/) · [JSON](https://ai-ux.tedt.org/patterns/UX502/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/radio/?pattern=UX502)

Represent opposing proposals with their supporting observations and tradeoffs.

Editorial choice → Compare the arguments → Both views retained

Use Tab to reach Hear both views. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected show.

An explicitly single-author proposal can stand alone.

## Portable code

[ux-proposal-review](https://ai-ux.tedt.org/downloads/radio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/radio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.

## Guidance

Represent opposing proposals with their supporting observations and tradeoffs. Keep the decision with the designated reviewer.

## Dissent removed from the summary

**Impact.** A reviewer mistakes a single proposal for agreement.

**How to check.** Withdraw one argument and examine the attribution on the remaining one.

**Correction.** Retain both positions or identify which one is absent.

**Regression test.** Remove the recorded option and confirm consensus is never implied.

**Example severity.** High

**Check for false alarms.** An explicitly single-author proposal can stand alone.

Trust · Consent

## Debate treated as permission

**Impact.** A majority opinion can bypass the producer’s decision.

**How to check.** Check whether forwarding arguments also records approval.

**Correction.** Keep the choice pending until the designated reviewer responds.

**Regression test.** Request more evidence and confirm no proposal is applied.

**Example severity.** High

**Check for false alarms.** A documented voting policy can delegate a specific decision.

Autonomous agent behavior · Consent

## Related patterns

[UX372](../UX372/index.md) · [UX373](../UX373/index.md) · [UX374](../UX374/index.md)

## Alternate terms

keep dissenting proposals for human review · Debate / Adversarial · Agent Consensus

## Sources

[Agent Experiences · Debate / Adversarial](<https://www.agentexperiences.com/axd/patterns#debate>) · Public

[affectUI · Agent Consensus](<https://www.affectui.com/components/agent-consensus>) · Pro code — Public visual reference. Code requires Pro.
