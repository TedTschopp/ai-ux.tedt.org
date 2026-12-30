# UX206 · Watch and replay an agent

Progress and monitoring

Show the agent’s screen or actions live and let the user inspect earlier steps through a trace or replay.

[Canonical page](https://ai-ux.tedt.org/patterns/UX206/) · [JSON](https://ai-ux.tedt.org/patterns/UX206/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/watch/?pattern=UX206)

Offer replay when people need to inspect earlier actions without disturbing live execution.

Live view → Reviewing the past → One live write

Use Tab to reach Step back. Choose buttons with Enter or Space. Use keyboard controls to step back and return live. Confirm that no second observation is added when the trace moves.

An explicitly authorized replay in a separate sandbox may execute actions against disposable state.

## Portable code

[ux-action-replay](https://ai-ux.tedt.org/downloads/watch-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/watch-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.

## Guidance

Offer replay when people need to inspect earlier actions without disturbing live execution. Label past frames and expose the way back to the current state.

## Playing a recorded action repeats its effect

**Impact.** A replay can submit an observation twice or repeat a much more consequential action.

**How to check.** Replace the write endpoint with a counter and replay a recorded save without granting write access.

**Correction.** Render immutable snapshots in a read-only viewer and keep their controls separate from live commands.

**Regression test.** Step back past a save and forward through it. The live write counter stays constant.

**Example severity.** High

**Check for false alarms.** An explicitly authorized replay in a separate sandbox may execute actions against disposable state.

Autonomous agent behavior · Security

## A historical frame is indistinguishable from live work

**Impact.** A reviewer may react to an old error or miss a new one.

**How to check.** Pause playback, deliver a live event and inspect the timestamp, mode label and return control.

**Correction.** Separate the playback cursor from the live tail and label the frame and unread updates in text.

**Regression test.** Deliver a new event while paused. The chosen frame stays put, an update is indicated and Return live shows the latest frame.

**Example severity.** Medium

**Check for false alarms.** A standalone recording identified as archival does not need a connection to live state.

Accessibility · Trust

## Related patterns

[UX205](../UX205/index.md) · [UX207](../UX207/index.md) · [UX208](../UX208/index.md)

## Alternate terms

inspect an earlier screen without repeating live actions · Agent's computer pane, run trace and replay · Shared vision · Computer Use · Workflow Monitor · Run Inspector · Browser

## Sources

[AI Design Guide · Agent's computer pane, run trace and replay](<https://www.aidesign.guide/agentic-ux-patterns/agent-s-computer-pane-run-trace-and-replay>) · Public — Products include Manus, Lindy, Browserbase.

[The Shape of AI · Shared vision](<https://www.shapeof.ai/patterns/shared-vision>) · Public — The Examples section follows the pattern guidance.

[affectUI · Computer Use](<https://www.affectui.com/components/computer-use>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Workflow Monitor](<https://www.affectui.com/blocks/workflow-monitor>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Run Inspector](<https://www.affectui.com/blocks/run-inspector>) · Pro code — Public visual reference. Code requires Pro.

[The Shape of AI · Browser](<https://www.shapeof.ai/patterns/browser>) · Empty detail page — Published title only. No worked example was visible.
