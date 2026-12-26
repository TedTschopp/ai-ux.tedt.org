# UX191 · Take over directly

Delegation and permissions

Let a user assume control of the live tool or browser when an agent is stuck or the task becomes sensitive.

[Canonical page](https://ai-ux.tedt.org/patterns/UX191/) · [JSON](https://ai-ux.tedt.org/patterns/UX191/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX191)

Transfer control from the worker to a person when a decision needs human judgment.

Agent waiting → Take control → Test pending edit → Manual decision → Return control

Focus the manual controls after handoff. Name the current owner and keep Return control distinct from saving.

An explicit Save and resume action can transfer control if the effect is clear.

## Portable code

[ux-manual-handoff](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Change write ownership before announcing the handoff. Reject old worker commands even if they arrive later. Return control only when the person chooses.

## Two writers remain active

**Impact.** An agent can overwrite the person’s edit.

**How to check.** Replay a previously queued worker command after takeover.

**Correction.** Transfer ownership and invalidate the previous worker generation.

**Regression test.** Attempt a late write after takeover. It must cause zero changes.

**Example severity.** High

**Check for false alarms.** A background observer can keep reading if it has no write authority.

Security · Autonomous agent behavior

## Saving silently gives control back

**Impact.** The worker may continue while the user is still reviewing.

**How to check.** Check ownership immediately after saving a manual decision.

**Correction.** Separate saving from resumption and announce the active owner.

**Regression test.** Keep the first photo. Control remains with you until Return control.

**Example severity.** High

**Check for false alarms.** An explicit Save and resume action can transfer control if the effect is clear.

Accessibility · Consent · Autonomous agent behavior

## Related patterns

[UX176](../UX176/index.md) · [UX187](../UX187/index.md) · [UX192](../UX192/index.md)

## Alternate terms

block a late agent edit · Take control of the agent's browser · Stop and takeover · Human takeover · Computer Use

## Sources

[AI Design Guide · Take control of the agent's browser](<https://www.aidesign.guide/agentic-ux-patterns/take-control-of-the-agent-s-browser>) · Public — Products include Manus, ChatGPT, Perplexity.

[IF Catalogue · Stop and takeover](<https://catalogue.projectsbyif.com/patterns/stop-and-takeover/>) · Public

[Agent Experiences · Human takeover](<https://www.agentexperiences.com/axd/patterns#human-takeover>) · Public

[affectUI · Computer Use](<https://www.affectui.com/components/computer-use>) · Pro code — Public visual reference. Code requires Pro.
