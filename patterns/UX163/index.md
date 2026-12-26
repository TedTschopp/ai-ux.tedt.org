# UX163 · Agent builder

Delegation and permissions

Configure an agent’s job, instructions and available tools in one place before trying it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX163/) · [JSON](https://ai-ux.tedt.org/patterns/UX163/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX163)

Define the goal and instructions together.

Ready → Edit setup → Test setup → Remove printer → Test on samples → Sample check complete

Use Tab to reach Edit setup. Activate with Enter or Space. Escape cancels where offered. Announce the change in Test on samples and keep focus inside the active panel.

A read-only ruler may use several documented measurement adapters.

## Portable code

[ux-agent-builder](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Define the goal and instructions together. Test only the tools required for the job against disposable inputs in an isolated environment.

## Every available tool is attached

**Impact.** A margin checker gets access to printing.

**How to check.** Compare the configured tools with the stated task.

**Correction.** Start from an explicit list of required tools.

**Regression test.** A proof helper should reject an attached printer.

**Example severity.** High

**Check for false alarms.** A read-only ruler may use several documented measurement adapters.

Autonomous agent behavior · Security · Trust

## Practice reaches the live queue

**Impact.** A sample run can produce real output.

**How to check.** Check the destination of a dry run in an isolated test service.

**Correction.** Provide a separate test adapter and show where the run goes.

**Regression test.** Run three samples. Expect zero live print submissions.

**Example severity.** High

**Check for false alarms.** A test system may mirror the same names without sharing queues.

Autonomous agent behavior · Security · Trust

## Related patterns

[UX158](../UX158/index.md) · [UX165](../UX165/index.md) · [UX182](../UX182/index.md)

## Alternate terms

agent sandbox setup · Build a Design Team of AI Agents

## Sources

[Into Design Systems · Build a Design Team of AI Agents](<https://www.intodesignsystems.com/agenda/design-team-of-ai-agents-bumble>) · Abstract only — Public session description. Recording access may vary.

[Aiverse · Agent builder](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[Aiverse · Cobot's agent workflow builder](<https://aiverse.design/browse/cobot-workflow-builder>) · Tagged example

[Aiverse · Copilot's agent builder](<https://aiverse.design/browse/copilot-agent-builder>) · Tagged example
