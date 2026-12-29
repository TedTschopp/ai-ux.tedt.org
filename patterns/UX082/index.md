# UX082 · Connector directory

Context and personalization

Browse integrations by category and inspect each tool’s purpose, permissions and connection status.

[Canonical page](https://ai-ux.tedt.org/patterns/UX082/) · [JSON](https://ai-ux.tedt.org/patterns/UX082/index.json) · Release 0.19.1+7c5d236bb033

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX082)

Let people filter tools by task and inspect the provider, operation and account state without starting an authorization flow..

Available integrations → Weather tools → No access requested

Use Tab to reach Filter by weather. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

An explicit Connect button may start a request.

## Portable code

[ux-connector-list](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Let people filter tools by task and inspect the provider, operation and account state without starting an authorization flow.

## Browsing starts authorization

**Impact.** Opening a directory item starts an unexpected account request.

**How to check.** Monitor the action log when a person opens a category and reads a card.

**Correction.** Separate inspection and connection buttons and label their purposes.

**Regression test.** Browse every card with the keyboard. No authorization request should fire.

**Example severity.** High

**Check for false alarms.** An explicit Connect button may start a request.

Accessibility · Consent

## Availability mistaken for connection

**Impact.** A user assumes a listed tool can already read their account.

**How to check.** Compare the directory badge with that account’s latest connection record.

**Correction.** Report provider availability and account connection independently.

**Regression test.** Test connected, disconnected and unknown states with identical provider metadata.

**Example severity.** High

**Check for false alarms.** A public data source might not need a connection.

Security · Trust

## Related patterns

[UX081](../UX081/index.md) · [UX083](../UX083/index.md) · [UX080](../UX080/index.md)

## Alternate terms

filter integrations by connection · Connectors / MCP tool catalog · App Directory · Integrations · MCP connectors

## Sources

[AI Design Guide · Connectors / MCP tool catalog](<https://www.aidesign.guide/agentic-ux-patterns/connectors-mcp-tool-catalog>) · Public — Products include Notion, WRITER, Claude.

[affectUI · App Directory](<https://www.affectui.com/blocks/app-directory>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Integrations](<https://www.affectui.com/screens/integrations>) · Pro code — Public visual reference. Code requires Pro.

[Aiverse · MCP connectors](<https://aiverse.design/patterns/instructing-mcp>) · Pro gallery — Public description. Full gallery requires sign-in.
