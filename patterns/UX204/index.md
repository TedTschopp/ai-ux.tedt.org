# UX204 · Expandable tool log

Progress and monitoring

Collapse individual actions into readable rows with details such as parameters, returned data and failures available on demand.

[Canonical page](https://ai-ux.tedt.org/patterns/UX204/) · [JSON](https://ai-ux.tedt.org/patterns/UX204/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/reef/?pattern=UX204)

Use a compact row per tool attempt with optional, safe input and result details.

Two tool calls → Safe arguments → Labels stay open

Use Tab to reach Open index. Choose buttons with Enter or Space. Toggle the named row with Space. Check the expanded state and press Escape to return when Cancel is offered.

Explicit access to a protected diagnostic view needs its own audience and redaction rules.

## Portable code

[ux-call-log](https://ai-ux.tedt.org/downloads/reef-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/reef-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.

## Guidance

Use a compact row per tool attempt with optional, safe input and result details. Keep errors visible before expansion and filter private fields before rendering.

## Expanding an action exposes a private argument

**Impact.** Logs can leak private details to a shared screen or copied support transcript.

**How to check.** Pass a synthetic private marker and inspect the expanded row, DOM, accessible text and exported fields.

**Correction.** Build the normal projection from an allowlist of useful fields. Do not put hidden sensitive values in rendered markup.

**Regression test.** Expand the call using a synthetic marker. The normal row shows the site and count without the marker.

**Example severity.** High

**Check for false alarms.** Explicit access to a protected diagnostic view needs its own audience and redaction rules.

Privacy · Security

## The wrong details stay open when rows reorder

**Impact.** A person may retry the wrong operation or misread the failure.

**How to check.** Expand a call, move a newer entry above it and compare row identity with parameters and results.

**Correction.** Key the open disclosure by attempt ID and keep each outcome attached to its own summary.

**Regression test.** Insert a new call before the failed label attempt. Only that attempt’s error stays expanded.

**Example severity.** Medium

**Check for false alarms.** A separate inspector pinned to a named prior call may deliberately ignore selection changes.

Trust · Autonomous agent behavior

## Related patterns

[UX197](../UX197/index.md) · [UX203](../UX203/index.md) · [UX510](../UX510/index.md)

## Alternate terms

expand one tool call without revealing private arguments · Collapsible tool-call / action log rows · Tool Call Card · Agent / Tool Calls · Agent / Step Inspector · MCP UI in React: tool calls, results and approvals · How to show tool calls in an AI agent UI

## Sources

[AI Design Guide · Collapsible tool-call / action log rows](<https://www.aidesign.guide/agentic-ux-patterns/collapsible-tool-call-action-log-rows>) · Public — Products include Emergent, Lightfield, Claude Code.

[affectUI · Tool Call Card](<https://www.affectui.com/components/tool-call-card>) · Free code — Public visual reference. Free component code.

[affectUI · Agent / Tool Calls](<https://www.affectui.com/screens/agent-tool-calls>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent / Step Inspector](<https://www.affectui.com/screens/agent-step-inspector>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · MCP UI in React: tool calls, results and approvals](<https://www.affectui.com/guides/mcp-ui-react>) · Public

[affectUI · How to show tool calls in an AI agent UI](<https://www.affectui.com/guides/tool-calls-agent-ui>) · Public
