# UX180 · Tool access request

Delegation and permissions

Explain which tool wants access to which data, why it needs it and how to decline or narrow the request.

[Canonical page](https://ai-ux.tedt.org/patterns/UX180/) · [JSON](https://ai-ux.tedt.org/patterns/UX180/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX180)

Name the tool, purpose and requested files.

Ready → Review access → Only Noon → Allow selected → Margins checked

Use Tab to reach Review access. Activate with Enter or Space. Escape cancels where offered. Announce the change in Allow selected and keep focus inside the active panel.

A local thumbnail cache can show items without disclosing them to the tool.

## Portable code

[ux-tool-scope](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Name the tool, purpose and requested files. Let the person narrow or decline the request. Pass only the accepted subset to that tool.

## A visual choice sends everything

**Impact.** The tool sees proofs the person excluded.

**How to check.** Compare the selected IDs with the actual read list.

**Correction.** Build the read request from the accepted subset.

**Regression test.** Select Noon alone. Only Noon may be read.

**Example severity.** High

**Check for false alarms.** A local thumbnail cache can show items without disclosing them to the tool.

Privacy · Consent · Accessibility

## A different tool inherits the grant

**Impact.** An unreviewed tool reads private material.

**How to check.** Switch the destination tool before dispatch.

**Correction.** Bind each grant to a job, a tool and the selected IDs.

**Regression test.** Replace the ruler. The old grant should fail.

**Example severity.** High

**Check for false alarms.** A display rename can preserve the same underlying tool.

Privacy · Consent · Accessibility

## Related patterns

[UX159](../UX159/index.md) · [UX179](../UX179/index.md) · [UX181](../UX181/index.md)

## Alternate terms

narrow tool access · Scoped Permissions & Tool Consent · Scoped permission · Permission Request · MCP UI in React: tool calls, results and approvals

## Sources

[Agentic UX Patterns · Scoped Permissions & Tool Consent](<https://agenticuxpatterns.com/patterns/scoped-permissions-tool-consent>) · Public — Design guidance for agent interfaces.

[Agent Experiences · Scoped permission](<https://www.agentexperiences.com/axd/patterns#scoped-permission>) · Public

[affectUI · Permission Request](<https://www.affectui.com/components/permission-request>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · MCP UI in React: tool calls, results and approvals](<https://www.affectui.com/guides/mcp-ui-react>) · Public
