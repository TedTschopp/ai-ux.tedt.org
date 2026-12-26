# UX193 · Steer or queue

Delegation and permissions

Accept a correction during a run and let the person choose whether it changes current work or waits for the next step.

[Canonical page](https://ai-ux.tedt.org/patterns/UX193/) · [JSON](https://ai-ux.tedt.org/patterns/UX193/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX193)

Name the current and next items.

Ready → Change ink → Queue for Noon → Blue on Noon

Use Tab to reach Change ink. Activate with Enter or Space. Escape cancels where offered. Announce the change in Queue for Noon and keep focus inside the active panel.

An unsaved preview can illustrate a future edit when labeled.

## Portable code

[ux-steering-choice](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Name the current and next items. Let the user choose when the correction takes effect and show the target before it changes.

## Queued advice rewrites current work

**Impact.** The proof on screen changes unexpectedly.

**How to check.** Queue a correction for the next proof during an active edit.

**Correction.** Capture the intended item and keep the current version unchanged.

**Regression test.** Queue blue. Only the second proof should change.

**Example severity.** Medium

**Check for false alarms.** An unsaved preview can illustrate a future edit when labeled.

Autonomous agent behavior · Accessibility · Trust

## No future item is available

**Impact.** A correction disappears or lands on a later unrelated job.

**How to check.** Request a next-step edit on the final item.

**Correction.** Disable or explain the unavailable target. Ask before applying elsewhere.

**Regression test.** At the last proof, reject next without changing a file.

**Example severity.** Medium

**Check for false alarms.** A persistent preference may apply to future jobs when explicitly saved.

Autonomous agent behavior · Accessibility · Trust

## Related patterns

[UX171](../UX171/index.md) · [UX191](../UX191/index.md) · [UX192](../UX192/index.md)

## Alternate terms

defer an agent correction · Steerability & Polite Interruption · Steer or queue while the agent runs · Agent Steering · Steering an AI Agent While It Works

## Sources

[Agentic UX Patterns · Steerability & Polite Interruption](<https://agenticuxpatterns.com/patterns/steerability-polite-interruption>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Steer or queue while the agent runs](<https://www.aidesign.guide/agentic-ux-patterns/steer-or-queue-while-the-agent-runs>) · Public — Products include VS Code Copilot, Codex, Lovable.

[Agent Experiences · Steer or queue](<https://www.agentexperiences.com/axd/patterns#steer-or-queue>) · Public

[affectUI · Agent Steering](<https://www.affectui.com/components/agent-steering>) · Pro code — Public visual reference. Code requires Pro.

[Agent Experiences · Steering an AI Agent While It Works](<https://www.agentexperiences.com/blog/steering-a-running-agent>) · Public
