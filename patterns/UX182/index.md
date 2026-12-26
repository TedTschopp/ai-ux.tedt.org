# UX182 · Guardrail configuration

Delegation and permissions

Let administrators define hard boundaries on what the agent may do and show when those rules take effect.

[Canonical page](https://ai-ux.tedt.org/patterns/UX182/) · [JSON](https://ai-ux.tedt.org/patterns/UX182/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX182)

Separate draft and active limits.

Ready → Preview limit → Activate limit → Run queued job → Request blocked

Use Tab to reach Preview limit. Activate with Enter or Space. Escape cancels where offered. Announce the change in Run queued job and keep focus inside the active panel.

A clearly labeled simulation can show the proposed value.

## Portable code

[ux-policy-preview](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Separate draft and active limits. Show the affected requests before activation, then evaluate queued work against the rule in force at dispatch.

## A draft looks active

**Impact.** The operator believes a limit is already enforced.

**How to check.** Compare the displayed limit with the effective worker configuration.

**Correction.** Label both values and require an explicit activation step.

**Regression test.** Preview two. The live limit should remain four.

**Example severity.** High

**Check for false alarms.** A clearly labeled simulation can show the proposed value.

Security · Autonomous agent behavior · Trust

## Waiting requests bypass the new limit

**Impact.** A queued job can exceed a newly applied rule.

**How to check.** Queue three copies and reduce the limit before dispatch.

**Correction.** Recheck active policy at the last reversible boundary.

**Regression test.** Activate two. Hold the queued three-copy request.

**Example severity.** High

**Check for false alarms.** A committed reservation may explicitly retain earlier terms.

Security · Autonomous agent behavior · Trust

## Related patterns

[UX169](../UX169/index.md) · [UX184](../UX184/index.md) · [UX185](../UX185/index.md)

## Alternate terms

enforce a new guardrail · Design for safety guardrails · Agent / Guardrails · Guidelines vs. Guardrails · Designing Guardrails and Permissions · Complex products and agent UX · Encoding Governance on Agentic Design Systems · Guardrails & permissions

## Sources

[AgenticPath · Design for safety guardrails](<https://www.agenticpathdesign.com/ai-patterns/design-for-safety-guadrails>) · Public — Sharang Sharma’s GenAI design guidance.

[affectUI · Agent / Guardrails](<https://www.affectui.com/screens/agent-guardrails>) · Pro code — Public visual reference. Code requires Pro.

[Voice of AI · Guidelines vs. Guardrails](<https://www.voiceofai.io/chapters/guidelines-guardrails>) · Public — Handbook chapter. Examples appear in the browser after the page loads.

[AI Interfaces course · Designing Guardrails and Permissions](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 30 in the public outline. Listed as upcoming.

[Maven course · Complex products and agent UX](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only

[Into Design Systems · Encoding Governance on Agentic Design Systems](<https://www.intodesignsystems.com/agenda/towards-an-agentic-design-system>) · Abstract only — Public session description. Recording access may vary.

[Aiverse · Guardrails & permissions](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[Aiverse · Bevel's agent settings](<https://aiverse.design/browse/bevel-agent-settings>) · Tagged example

[Aiverse · ChatGPT Atlas's onboarding](<https://aiverse.design/browse/atlas-onboarding>) · Tagged example

[Aiverse · Claude Duet's all settings](<https://aiverse.design/browse/claude-duet-settings>) · Tagged example

[Aiverse · Copilot's cost spending policy management](<https://aiverse.design/browse/copilot-cost-spending-policy>) · Tagged example

[Aiverse · Copilot's permission for credits](<https://aiverse.design/browse/copilot-permission-for-credits>) · Tagged example

[Aiverse · Copilot's requesting access for agents](<https://aiverse.design/browse/copilot-requesting-access>) · Tagged example

[Aiverse · Supabase's permissions control](<https://aiverse.design/browse/supabase-permissions>) · Tagged example
