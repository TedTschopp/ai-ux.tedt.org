# UX197 · Real-time run workspace

Progress and monitoring

Place the request, materials, progress and output together so the user can inspect a job without leaving its context.

[Canonical page](https://ai-ux.tedt.org/patterns/UX197/) · [JSON](https://ai-ux.tedt.org/patterns/UX197/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX197)

Keep the request, input revision, status and output together for a running task.

Survey workspace → Reviewing inputs → Selected run intact

Use Tab to reach Inspect inputs. Choose buttons with Enter or Space. Reach Inspect inputs with Tab. After a late result, verify that the request and the visible output still refer to the selected site.

An explicitly labeled comparison may intentionally show two authorized runs together.

## Portable code

[ux-run-workspace](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Keep the request, input revision, status and output together for a running task. Bind every pane to the same run and mark previews that precede an edit.

## A late response replaces the selected result

**Impact.** An output from another project may be exposed to the wrong viewer.

**How to check.** Select a different job before the previous response arrives. Check every pane against the active scope.

**Correction.** Gate every asynchronous pane by project, run and revision. Drop an unmatched response before rendering it.

**Regression test.** A result for the previous job arrives last. Every visible field still belongs to the selected run.

**Example severity.** High

**Check for false alarms.** An explicitly labeled comparison may intentionally show two authorized runs together.

Trust · Security · Privacy

## An old draft survives a changed input

**Impact.** Readers may cite a result produced from photos they removed.

**How to check.** Edit an input and check whether a draft is still represented as current.

**Correction.** Invalidate the current output when materials change and show the prior result only as a marked snapshot.

**Regression test.** After a revision, the current pane reports waiting and the prior draft shows its original input version.

**Example severity.** Medium

**Check for false alarms.** A pinned earlier version can remain for comparison if its revision and status are explicit.

Trust · Autonomous agent behavior

## Related patterns

[UX194](../UX194/index.md) · [UX203](../UX203/index.md) · [UX204](../UX204/index.md)

## Alternate terms

inspect an output beside its original request and inputs · Agent Workbench · Agent / Run Detail · AI Chat / Agent Run · AI Chat / Run · Agent UI in React: tasks, progress and human control · Agent observability

## Sources

[affectUI · Agent Workbench](<https://www.affectui.com/components/agent-workbench>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Run Detail](<https://www.affectui.com/screens/agent-run-detail>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · AI Chat / Agent Run](<https://www.affectui.com/screens/ai-chat-agents>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · AI Chat / Run](<https://www.affectui.com/screens/agent-run>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent UI in React: tasks, progress and human control](<https://www.affectui.com/guides/agent-ui-react>) · Public

[Aiverse · Agent observability](<https://aiverse.design/patterns>) · Coming soon — Listed as upcoming on the index.

## Product examples

[Aiverse · Antigravity's agent action history](<https://aiverse.design/browse/antigravity-agent-action-history>) · Tagged example

[Aiverse · Claude code's inbox of multiple agents](<https://aiverse.design/browse/claude-code-multiple-agents>) · Tagged example

[Aiverse · Cofounder's replay](<https://aiverse.design/browse/cofounder-replay>) · Tagged example

[Aiverse · Cresta's agent handoff](<https://aiverse.design/browse/cresta-agent-handoff>) · Tagged example

[Aiverse · Cresta's command center](<https://aiverse.design/browse/cresta-command-center>) · Tagged example

[Aiverse · Cursor's computer use](<https://aiverse.design/browse/cursor-computer-use>) · Tagged example

[Aiverse · Cursor's tool call density slider](<https://aiverse.design/browse/cursor-tool-call-density-slider>) · Tagged example

[Aiverse · Dia's autopilot](<https://aiverse.design/browse/dia-autopilot>) · Tagged example

[Aiverse · Hyperagent's command center](<https://aiverse.design/browse/hyperagent-command-center>) · Tagged example

[Aiverse · Intent's orchestration of coding agents](<https://aiverse.design/browse/intent-orchestration>) · Tagged example

[Aiverse · Kimi's agent swarm](<https://aiverse.design/browse/kimi-swarm>) · Tagged example

[Aiverse · Kimi's replay](<https://aiverse.design/browse/kimi-replay>) · Tagged example

[Aiverse · Manus credit usage](<https://aiverse.design/browse/manus-credit-usage>) · Tagged example

[Aiverse · Manus parallel chats states](<https://aiverse.design/browse/manus-chat-status>) · Tagged example

[Aiverse · Origami's inbox of tasks](<https://aiverse.design/browse/origami-inbox>) · Tagged example

[Aiverse · Roro's multiple agents orchestration](<https://aiverse.design/browse/roro-multipleagents>) · Tagged example

[Aiverse · Tldraw computer's infinite canvas](<https://aiverse.design/browse/tldraw-computer-infinite-canvas>) · Tagged example
