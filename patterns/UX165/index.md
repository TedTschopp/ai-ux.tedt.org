# UX165 · Delegation modes

Delegation and permissions

Let people choose how much of a task to delegate, from asking for advice to authorizing independent action.

[Canonical page](https://ai-ux.tedt.org/patterns/UX165/) · [JSON](https://ai-ux.tedt.org/patterns/UX165/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX165)

Describe what each mode permits before a person chooses it.

Ready → Advice only → Try blue ink → Suggestion held

Use Tab to reach Advice only. Activate with Enter or Space. Escape cancels where offered. Announce the change in Try blue ink and keep focus inside the active panel.

A temporary preview can show edits without committing them.

## Portable code

[ux-delegation-mode](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Describe what each mode permits before a person chooses it. Apply the selected boundary to every edit, print and follow-up action.

## Advice silently edits

**Impact.** A suggestion changes the working copy.

**How to check.** Request advice and compare saved versions before and after.

**Correction.** Separate suggestions from the command that applies them.

**Regression test.** Choose advice. The saved files should stay unchanged.

**Example severity.** High

**Check for false alarms.** A temporary preview can show edits without committing them.

Consent · Autonomous agent behavior · Trust

## Draft mode reaches the printer

**Impact.** Permission to edit becomes permission to publish.

**How to check.** Trace a draft-only action through the final delivery step.

**Correction.** Keep printing behind a separate decision.

**Regression test.** Allow drafts. Editing should work while printing stays blocked.

**Example severity.** High

**Check for false alarms.** A rendered proof may look final without being delivered.

Consent · Autonomous agent behavior · Trust

## Related patterns

[UX166](../UX166/index.md) · [UX167](../UX167/index.md) · [UX170](../UX170/index.md)

## Alternate terms

advice versus execution · Trust Levels Playground · Autonomy modes: plan mode / accept edits / auto · Define Level of Automation · Augment vs Automate · Delegation Modes (Advisor to Co‑Pilot to Autopilot) · Control the level of automation · Autonomy dial · Autonomy Dial · Your Agent's Architecture Is a UX Decision · Agentic UX Framework · Autonomy control · AI Agents · Autonomy level

## Sources

[AI Design Guide · Trust Levels Playground](<https://www.aidesign.guide/tools/trust-levels-playground>) · Public

[AI Design Guide · Autonomy modes: plan mode / accept edits / auto](<https://www.aidesign.guide/agentic-ux-patterns/autonomy-modes-plan-mode-accept-edits-auto>) · Public — Products include Claude Code, Cursor, VS Code Copilot.

[AgenticPath · Define Level of Automation](<https://www.agenticpathdesign.com/ai-patterns/level-of-automation>) · Public — Sharang Sharma’s GenAI design guidance.

[AgenticPath · Augment vs Automate](<https://www.agenticpathdesign.com/ai-patterns/automate-vs-augment>) · Public — Sharang Sharma’s GenAI design guidance.

[Agentic UX Patterns · Delegation Modes (Advisor to Co‑Pilot to Autopilot)](<https://agenticuxpatterns.com/patterns/delegation-modes>) · Public — Design guidance for agent interfaces.

[IF Catalogue · Control the level of automation](<https://catalogue.projectsbyif.com/patterns/control-the-level-of-automation/>) · Public

[Agent Experiences · Autonomy dial](<https://www.agentexperiences.com/axd/patterns#autonomy-dial>) · Public

[affectUI · Autonomy Dial](<https://www.affectui.com/components/autonomy-dial>) · Pro code — Public visual reference. Code requires Pro.

[Agent Experiences · Your Agent's Architecture Is a UX Decision](<https://www.agentexperiences.com/blog/agent-architecture-ux-decision>) · Public

[AI UX Playground · Agentic UX Framework](<https://aiuxplayground.com/frameworks/agentic>) · Public — Related framework that puts the interaction in context.

[Aiverse · Autonomy control](<https://aiverse.design/patterns/instructing-autonomy>) · Pro gallery — Public description. Full gallery requires sign-in.

[AI Interfaces course · AI Agents](<https://ai-design-patterns.com/#table-of-contents>) · Outline only — Lesson 9 in the public outline.

[The Shape of AI · Autonomy level](<https://www.shapeof.ai/patterns/autonomy-lev>) · Empty detail page — Published title only. No worked example was visible.

## Product examples

[Aiverse · Claude Code's plan mode](<https://aiverse.design/browse/claude-code-plan-mode>) · Tagged example
