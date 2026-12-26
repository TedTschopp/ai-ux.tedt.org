# UX248 · Human review of test runs

Evidence and trust

Let designers compare a simulation with a live run and examine failures before rolling out changes.

[Canonical page](https://ai-ux.tedt.org/patterns/UX248/) · [JSON](https://ai-ux.tedt.org/patterns/UX248/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/museum/?pattern=UX248)

Pair simulations and observed results by scenario and build.

Simulation passed → Observed mismatch → Rollout held

Use Tab to reach Compare runs. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the chosen exhibit.

An explicitly simulated training page may contain only mock runs.

## Portable code

[ux-run-comparison](https://ai-ux.tedt.org/downloads/museum-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/museum-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.

## Guidance

Pair simulations and observed results by scenario and build. Give reviewers access to the differences and require a decision before rollout.

## Simulated success shown as observed

**Impact.** Reviewers rely on a run that never reached the target environment.

**How to check.** Check the environment recorded for each test result.

**Correction.** Label both environments and display missing observations as unknown.

**Regression test.** Remove the observed run. The release check must stay open.

**Example severity.** High

**Check for false alarms.** An explicitly simulated training page may contain only mock runs.

Autonomous agent behavior · Security · Trust

## Incompatible runs compared

**Impact.** Different inputs or builds conceal a regression.

**How to check.** Compare scenario IDs, inputs and build tags before interpreting outcomes.

**Correction.** Reject unmatched pairs and show which identifier changed.

**Regression test.** Swap the observed build. Mark the pair incomparable and retain the hold.

**Example severity.** High

**Check for false alarms.** A cross-version comparison is valid when designated as an experiment.

Autonomous agent behavior · Security · Trust

## Related patterns

[UX247](../UX247/index.md) · [UX249](../UX249/index.md) · [UX508](../UX508/index.md)

## Alternate terms

match simulation and observed run · Simulated and live test runs · Design for model evaluation · AI Evals Vol 1 · Evaluation / Testing

## Sources

[AI Design Guide · Simulated and live test runs](<https://www.aidesign.guide/agentic-ux-patterns/simulated-and-live-test-runs>) · Public — Products include Salesforce Agentforce, Intercom.

[AgenticPath · Design for model evaluation](<https://www.agenticpathdesign.com/ai-patterns/design-for-model-evaluation>) · Public — Sharang Sharma’s GenAI design guidance.

[Voice of AI · AI Evals Vol 1](<https://www.voiceofai.io/chapters/ai-evals-vol-1>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[Aiverse · Evaluation / Testing](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.
