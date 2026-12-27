# UX092 · Memory relationship map

Context and personalization

Link remembered facts to their sources and related concepts so users can trace why the system recalls them.

[Canonical page](https://ai-ux.tedt.org/patterns/UX092/) · [JSON](https://ai-ux.tedt.org/patterns/UX092/index.json) · Release 0.15.0+d90a73be19c8

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/sky/?pattern=UX092)

Show how the selected fact connects to a source.

Suggested equipment → Follow the connection → Source located

Use Tab to reach Trace suggestion. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected project.

A decorative graph may duplicate an accessible ordered list.

## Portable code

[ux-memory-trace](https://ai-ux.tedt.org/downloads/sky-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/sky-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.

## Guidance

Show how the selected fact connects to a source. Offer an ordered text route alongside a relationship diagram and hide links the viewer cannot inspect.

## Unlabeled relationship lines

**Impact.** A reader cannot tell which fact supports the suggestion.

**How to check.** Try tracing the selected relationship by keyboard and text alone.

**Correction.** Name the relation and present each step in reading order.

**Regression test.** Trace lamp to club note using only keyboard input.

**Example severity.** Medium

**Check for false alarms.** A decorative graph may duplicate an accessible ordered list.

Accessibility · Trust

## Inaccessible source exposed

**Impact.** An unauthorized viewer learns a private note title from an edge.

**How to check.** Compare graph labels and accessible names before and after access is revoked.

**Correction.** Resolve access before sending titles, edges or snippets to the client.

**Regression test.** Revoke source access and ensure the private title is absent from output and accessible text.

**Example severity.** High

**Check for false alarms.** A separately published summary may still be visible.

Privacy · Security

## Related patterns

[UX091](../UX091/index.md) · [UX084](../UX084/index.md) · [UX097](../UX097/index.md)

## Alternate terms

why a memory was recalled · Knowledge Graph · Memory Graph

## Sources

[AI UX Playground · Knowledge Graph](<https://aiuxplayground.com/pattern/knowledge-graph#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Memory Graph](<https://www.affectui.com/components/memory-graph>) · Pro code — Public visual reference. Code requires Pro.
