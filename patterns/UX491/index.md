# UX491 · Single component specification

Design system workflows

Maintain behavior, variants and constraints together so teams and agents can implement one design across platforms.

[Canonical page](https://ai-ux.tedt.org/patterns/UX491/) · [JSON](https://ai-ux.tedt.org/patterns/UX491/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX491)

Keep appearance, accessible name, behavior and limits in one versioned component specification.

Save trip button → Component contract → Busy state specified

Use Tab to reach Inspect button. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

A cosmetic reference can omit behavior when it links to the complete component contract.

## Portable code

[ux-component-spec](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Keep appearance, accessible name, behavior and limits in one versioned component specification. Require each platform to implement the same intent with its own controls.

## The specification shows only the default picture

**Impact.** Keyboard and screen reader behavior can diverge across implementations.

**How to check.** Read the spec without the screenshot. Look for an accessible name, focus behavior and disabled state.

**Correction.** Put state, label, keyboard action, focus and constraints beside the variant.

**Regression test.** Check the busy state with Enter and Space. Focus should stay on the action and a second save should be suppressed.

**Example severity.** High

**Check for false alarms.** A cosmetic reference can omit behavior when it links to the complete component contract.

Accessibility · Trust

## The generator fills in missing states

**Impact.** An invented retry or offline action may create an unintended write.

**How to check.** Remove the busy rule and inspect the generated handler and readiness flag.

**Correction.** Mark missing behavior unresolved and ask the owner to supply it before handoff.

**Regression test.** Omit the busy rule and verify that the component is flagged as incomplete.

**Example severity.** Medium

**Check for false alarms.** A team may inherit a documented default from the exact pinned version.

Autonomous agent behavior · Trust

## Related patterns

[UX490](../UX490/index.md) · [UX495](../UX495/index.md) · [UX498](../UX498/index.md)

## Alternate terms

keep button variants behavior and constraints together · Spotify Design System: How Spotify Is Making Encore AI-Ready · AI-ready design systems · Platform-Agnostic Design Intent at Uber · Machine-Readable Design Systems for MCP and LLMs · Design Systems as AI Infrastructure

## Sources

[Into Design Systems · Spotify Design System: How Spotify Is Making Encore AI-Ready](<https://www.intodesignsystems.com/blog/how-spotify-design-system-ai-ready>) · Public

[Maven course · AI-ready design systems](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only

[Into Design Systems · Platform-Agnostic Design Intent at Uber](<https://www.intodesignsystems.com/agenda/platform-agnostic-design-intent-uber>) · Abstract only — Public session description. Recording access may vary.

[Into Design Systems · Machine-Readable Design Systems for MCP and LLMs](<https://www.intodesignsystems.com/agenda/design-systems-for-mcp-and-llms>) · Abstract only — Public session description. Recording access may vary.

[Into Design Systems · Design Systems as AI Infrastructure](<https://www.intodesignsystems.com/agenda/design-systems-ai-infrastructure>) · Abstract only — Public session description. Recording access may vary.
