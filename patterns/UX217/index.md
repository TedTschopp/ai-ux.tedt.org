# UX217 · Itemized usage and cost

Progress and monitoring

Explain charges by model, step or tool and distinguish a single request from cumulative spend.

[Canonical page](https://ai-ux.tedt.org/patterns/UX217/) · [JSON](https://ai-ux.tedt.org/patterns/UX217/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX217)

Break the cost of a request into named steps when people need to check a charge.

Processing receipt → Earlier job separated → One calibration charge

Use Tab to reach Include earlier job. Choose buttons with Enter or Space. Move through each step and its credit amount in reading order. Confirm that the period total has its own label and can be read without the chart.

A statement covering one request may legitimately show equal totals.

## Portable code

[ux-usage-receipt](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Break the cost of a request into named steps when people need to check a charge. Show its subtotal and the wider period separately.

## The period total is labeled as one request

**Impact.** People can dispute a correct charge or avoid a task that appears too expensive.

**How to check.** Compare a fresh run with a period that includes an earlier image.

**Correction.** Group the ledger by job and calculate the period total separately with an explicit time range.

**Regression test.** Add an older run. Only the night total increases.

**Example severity.** Medium

**Check for false alarms.** A statement covering one request may legitimately show equal totals.

Trust

## A retried tool adds an extra line to the receipt

**Impact.** A single completed operation appears to have incurred two charges.

**How to check.** Repeat a confirmed tool receipt and reconcile the per-step sum against the balance.

**Correction.** Reconcile by settlement identifier in the correct account. Retain separate identifiers for real attempts.

**Regression test.** Replay the same calibration record. The line count, subtotal and period total remain stable.

**Example severity.** Medium

**Check for false alarms.** Billable repeat attempts may be distinct when each has its own settled receipt.

Trust · Autonomous agent behavior

## Related patterns

[UX215](../UX215/index.md) · [UX218](../UX218/index.md) · [UX220](../UX220/index.md)

## Alternate terms

separate charges for one image from the whole night · Cost Transparency · Cost Waterfall · Token Flow · Agent / Model Usage · Model Usage · How to show AI agent costs and token usage

## Sources

[AI UX Playground · Cost Transparency](<https://aiuxplayground.com/pattern/cost-transparency#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Cost Waterfall](<https://www.affectui.com/components/cost-waterfall>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Token Flow](<https://www.affectui.com/components/token-flow>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Model Usage](<https://www.affectui.com/screens/agent-analytics>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Model Usage](<https://www.affectui.com/components/model-usage>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · How to show AI agent costs and token usage](<https://www.affectui.com/guides/ai-agent-costs-token-usage-ui>) · Public

## Product examples

[AI UX Playground · DeepSeek Interface Design: Composer UX Analysis](<https://aiuxplayground.com/teardowns/deepseek/composer>) · Linked review

[AI UX Playground · GLM (Z.ai) Interface Design: Composer UX Analysis](<https://aiuxplayground.com/teardowns/z-ai/composer>) · Linked review

[AI UX Playground · Kimi Interface Design: Composer UX Analysis](<https://aiuxplayground.com/teardowns/kimi/composer>) · Linked review

[AI UX Playground · Qwen UX Teardown: Composer](<https://aiuxplayground.com/teardowns/qwen/composer>) · Linked review
