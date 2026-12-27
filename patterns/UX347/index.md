# UX347 · Agent spending limits

Shopping and payments

Define how much an agent may spend, with which merchants and for how long, and expose the remaining allowance.

[Canonical page](https://ai-ux.tedt.org/patterns/UX347/) · [JSON](https://ai-ux.tedt.org/patterns/UX347/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/market/?pattern=UX347)

Show the merchant, expiry, committed spend and remaining allowance.

Camp allowance → Allowance ledger → Within allowance

Use Tab to reach Review limit. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected trip.

A fully released reservation should no longer count.

## Portable code

[ux-spend-room](https://ai-ux.tedt.org/downloads/market-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/market-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are fictional purchases. Check real amounts, permissions and receipts in your test environment.

## Guidance

Show the merchant, expiry, committed spend and remaining allowance. Count reservations before checking the next request.

## Reservations are absent from the allowance

**Impact.** Two concurrent requests can both fit an obsolete balance.

**How to check.** Reserve funds for one order and inspect the other request.

**Correction.** Show settled spend and active holds. Check and reserve atomically in the host.

**Regression test.** Add a $15 hold and confirm the $24 request no longer fits.

**Example severity.** High

**Check for false alarms.** A fully released reservation should no longer count.

Autonomous agent behavior · Security

## A limit appears valid everywhere

**Impact.** A shopper may think an expired or out-of-scope request is protected.

**How to check.** Change the merchant or advance beyond expiry without changing the amount.

**Correction.** Show the eligible merchant and expiry beside the remaining amount and enforce both.

**Regression test.** Try a different seller and the exact expiry time. Both should require a new decision.

**Example severity.** High

**Check for false alarms.** An explicitly broad policy may allow multiple named merchants.

Consent · Trust

## Related patterns

[UX346](../UX346/index.md) · [UX348](../UX348/index.md) · [UX349](../UX349/index.md)

## Alternate terms

check remaining agent allowance · Agent Spending Limit

## Sources

[AI UX Playground · Agent Spending Limit](<https://aiuxplayground.com/pattern/agent-spending-limit#evidence>) · Public — The Evidence section compares product implementations.

## Product examples

[AI UX Playground · ChatGPT Wallet Teardown: Agent Payment Approval UX](<https://aiuxplayground.com/teardowns/chatgpt/wallet>) · Linked review
