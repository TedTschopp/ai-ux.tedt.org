# UX081 · Connect an external service

Context and personalization

Walk a person through linking an account and indicate exactly what data or actions the connection permits.

[Canonical page](https://ai-ux.tedt.org/patterns/UX081/) · [JSON](https://ai-ux.tedt.org/patterns/UX081/index.json) · Release 0.14.0+66422c170f12

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX081)

Identify the destination, account and requested operations.

Check observing dates → Requested calendar access → Read access confirmed

Use Tab to reach Inspect access. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

Editing can be appropriate for a separately requested scheduling task.

## Portable code

[ux-connection-scope](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Identify the destination, account and requested operations. Make read and write choices distinct and wait for the matching grant before enabling a tool.

## Bundled write access

**Impact.** A schedule lookup also permits unintended changes.

**How to check.** Compare the operations described in the prompt with the granted operation list.

**Correction.** Request only the chosen calendar and operations needed now.

**Regression test.** Allow a read, then simulate an edit request. It must require a new decision.

**Example severity.** High

**Check for false alarms.** Editing can be appropriate for a separately requested scheduling task.

Consent · Security

## Wrong account attached

**Impact.** The assistant reads a personal account after the user switches to the club.

**How to check.** Switch account while a connection is pending and deliver the old result.

**Correction.** Bind the returned grant to the request, service and account IDs.

**Regression test.** Deliver the first grant after switching accounts. Neither account should become active.

**Example severity.** High

**Check for false alarms.** Two display names can identify one confirmed account.

Security · Autonomous agent behavior

## Related patterns

[UX080](../UX080/index.md) · [UX082](../UX082/index.md) · [UX083](../UX083/index.md)

## Alternate terms

review connector account access · Connectors · Integration Settings · Connect Integration · MCP connectors

## Sources

[The Shape of AI · Connectors](<https://www.shapeof.ai/patterns/connectors>) · Public — The Examples section follows the pattern guidance.

[affectUI · Integration Settings](<https://www.affectui.com/components/integration-settings>) · Pro code — Public visual reference. Code requires Pro.

[AI Interaction Atlas · Connect Integration](<https://ai-interaction.com/atlas/human>) · Public — Find “Connect Integration” in the list.

[Aiverse · MCP connectors](<https://aiverse.design/patterns/instructing-mcp>) · Pro gallery — Public description. Full gallery requires sign-in.

## Product examples

[Aiverse · Claude Duet's all settings](<https://aiverse.design/browse/claude-duet-settings>) · Tagged example

[Aiverse · Claude Duet's plugin (MCP) store](<https://aiverse.design/browse/claude-duet-plugin-mcp-store>) · Tagged example

[Aiverse · Cobot's agent workflow builder](<https://aiverse.design/browse/cobot-workflow-builder>) · Tagged example

[Aiverse · Cobot's MCP workflow creation](<https://aiverse.design/browse/cobot-mcp-workflow>) · Tagged example

[Aiverse · Codex's importing from cursor](<https://aiverse.design/browse/codex-importing-cursor>) · Tagged example

[Aiverse · Codex's open in another app](<https://aiverse.design/browse/codex-open-in>) · Tagged example

[Aiverse · Cofounder's MCP tool suggestions while prompting](<https://aiverse.design/browse/cofounder-connectors>) · Tagged example

[Aiverse · Devrev's connectors](<https://aiverse.design/browse/devrev-connectors>) · Tagged example

[Aiverse · Dia's calling MCP and context](<https://aiverse.design/browse/dia-mcp>) · Tagged example
