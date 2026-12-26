# UX489 · Emergency stop

Delegation and permissions

Immediately halt an agent’s actions and identify what has already changed, what was canceled and what can still be recovered.

[Canonical page](https://ai-ux.tedt.org/patterns/UX489/) · [JSON](https://ai-ux.tedt.org/patterns/UX489/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX489)

Put stop within reach while work runs.

Ready → Start press → Emergency stop → Recover drafts → Drafts recovered

Use Tab to reach Start press. Activate with Enter or Space. Escape cancels where offered. Announce the change in Recover drafts and keep focus inside the active panel.

Closing a clearly labeled view can leave a job running when a separate stop remains visible.

## Portable code

[ux-emergency-stop](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Put stop within reach while work runs. Stop dispatch, reconcile already printed sheets, and make recovery a separate decision.

## Stop only closes the monitor

**Impact.** The remaining queue continues printing.

**How to check.** Stop after one sheet and inspect the worker log.

**Correction.** Expose an immediate stop and confirm cancellation at the worker.

**Regression test.** Stop after the first sheet. Two queued sheets should be canceled.

**Example severity.** High

**Check for false alarms.** Closing a clearly labeled view can leave a job running when a separate stop remains visible.

Autonomous agent behavior · Accessibility · Trust

## Stopping promises a full rollback

**Impact.** Someone may reprint completed work.

**How to check.** Compare the final receipt with completed physical effects.

**Correction.** Separate completed, canceled and recoverable work.

**Regression test.** Recover the two drafts without printing the first sheet again.

**Example severity.** High

**Check for false alarms.** A purely local transaction may be fully reversible.

Autonomous agent behavior · Accessibility · Trust

## Related patterns

[UX168](../UX168/index.md) · [UX188](../UX188/index.md) · [UX192](../UX192/index.md)

## Alternate terms

cancel outstanding work · Kill Switch, Pause & Resume · Run Controls · Act · Stop Process · Steering an AI Agent While It Works

## Sources

[Agentic UX Patterns · Kill Switch, Pause & Resume](<https://agenticuxpatterns.com/patterns/kill-switch-pause-resume>) · Public — Dustin Kirk’s interactive example.

[affectUI · Run Controls](<https://www.affectui.com/components/run-controls>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Act](<https://ai-interaction.com/atlas/task/task_act>) · Public — See the example and design guidance for this action.

[AI Interaction Atlas · Stop Process](<https://ai-interaction.com/atlas/task/human_stop_process>) · Public — See the example and design guidance for this action.

[Agent Experiences · Steering an AI Agent While It Works](<https://www.agentexperiences.com/blog/steering-a-running-agent>) · Public
