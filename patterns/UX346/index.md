# UX346 · Agent payment approval

Shopping and payments

Present the payee, amount and purpose of one proposed purchase, then allow the shopper to approve or decline it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX346/) · [JSON](https://ai-ux.tedt.org/patterns/UX346/index.json) · Release 0.17.0+ff690125b1ce

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX346)

Bind approval to one exact payee, item, purpose and amount.

Agent request → One bottle for camp → One approval recorded

Use Tab to reach Review request. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

Explicit recurring limits can cover changes inside a separately granted scope.

## Portable code

[ux-order-decision](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Bind approval to one exact payee, item, purpose and amount. Invalidate a prior decision when any of these change.

## Approval survives a price edit

**Impact.** An agent could exceed the amount the shopper reviewed.

**How to check.** Change the price between review and acceptance and trace the order.

**Correction.** Match the pending revision, merchant, purpose, item, amount and currency to one fresh decision.

**Regression test.** Change $24 to $29. Assert no authority carries over.

**Example severity.** High

**Check for false alarms.** Explicit recurring limits can cover changes inside a separately granted scope.

Autonomous agent behavior · Consent

## Declining leaves a usable approval

**Impact.** A delayed event could place a declined order.

**How to check.** Decline and replay the original decision in a fixture.

**Correction.** Close the request on decline and consume an accepted decision at most once in the host.

**Regression test.** Decline, then replay acceptance. Verify zero orders.

**Example severity.** High

**Check for false alarms.** A separate new request may be presented for another decision.

Security · Consent

## Related patterns

[UX347](../UX347/index.md) · [UX348](../UX348/index.md) · [UX349](../UX349/index.md)

## Alternate terms

approve a single agent purchase · Your Shopper Said Yes to the Agent. Did the Store? · Agentic shopping Framework · Designing Guardrails and Permissions

## Sources

[AI UX Playground · Agent Payment Approval](<https://aiuxplayground.com/pattern/agent-payment-approval#evidence>) · Public — The Evidence section compares product implementations.

[Agent Experiences · Your Shopper Said Yes to the Agent. Did the Store?](<https://www.agentexperiences.com/blog/shopper-permission-store-permission>) · Public

[AI UX Playground · Agentic shopping Framework](<https://aiuxplayground.com/frameworks/agentic-shopping>) · Public — Related framework that puts the interaction in context.

[AI Interfaces course · Designing Guardrails and Permissions](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 30 in the public outline. Listed as upcoming.

## Product examples

[AI UX Playground · ChatGPT Wallet Teardown: Agent Payment Approval UX](<https://aiuxplayground.com/teardowns/chatgpt/wallet>) · Linked review
