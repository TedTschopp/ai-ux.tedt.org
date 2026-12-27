# UX492 · Constrained prototyping

Design system workflows

Give a prototyping tool approved components, tokens and instructions so generated screens follow existing product conventions.

[Canonical page](https://ai-ux.tedt.org/patterns/UX492/) · [JSON](https://ai-ux.tedt.org/patterns/UX492/index.json) · Release 0.16.0+b1d2ac5adae0

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX492)

Give the generator an explicit list of approved controls, tokens and allowed operations.

Departure card → Allowed building blocks → Draft follows Rail

Use Tab to reach See constraints. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

A previously reviewed extension may have a documented local mapping.

## Portable code

[ux-prototype-scope](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Give the generator an explicit list of approved controls, tokens and allowed operations. Preserve supported parts and flag missing pieces before expanding the system.

## The prompt can add unapproved dependencies

**Impact.** Generated code can pull a new package into a project without review.

**How to check.** Request a missing badge and inspect generated imports, manifests and asset requests.

**Correction.** Validate controls, tokens and operations against a host-provided allowlist. Return gaps separately.

**Regression test.** Request a badge outside the allowlist and assert that no package or import was added.

**Example severity.** High

**Check for false alarms.** A previously reviewed extension may have a documented local mapping.

Autonomous agent behavior · Security

## A draft changes shared defaults

**Impact.** A local experiment can alter unrelated production screens.

**How to check.** Generate custom spacing and inspect the diff for global token edits.

**Correction.** Keep generated work in a private draft. Present proposed system changes to a maintainer.

**Regression test.** Request 13 px spacing and verify the shared spacing scale stays unchanged.

**Example severity.** Medium

**Check for false alarms.** A separately approved token migration may legitimately update shared files.

Consent · Trust

## Related patterns

[UX490](../UX490/index.md) · [UX493](../UX493/index.md) · [UX494](../UX494/index.md)

## Alternate terms

constrain a generator to approved components and tokens · Zalando Design System: AI Prototyping with Claude Code · Miro AI Design System: MCP + Claude Code Skills Playbook · AI-ready design systems · Build with a design system · How to build a CLI for your Design System · Agentic Design Systems without Figma · Building Real Design Systems with AI Agents · AI Without the Chaos: Context-Based Design Systems

## Sources

[Into Design Systems · Zalando Design System: AI Prototyping with Claude Code](<https://www.intodesignsystems.com/blog/zalando-design-system-ai-prototyping-tool>) · Public

[Into Design Systems · Miro AI Design System: MCP + Claude Code Skills Playbook](<https://www.intodesignsystems.com/blog/miro-ai-design-system-mcp-claude-code-skills>) · Public

[Maven course · AI-ready design systems](<https://maven.com/web-adventures/design-patterns-ai-interfaces#outcomes>) · Outline only

[AI & Design Systems · Build with a design system](<https://aianddesign.systems/#content>) · Outline only — Chapter 4 in the public outline.

[Into Design Systems · How to build a CLI for your Design System](<https://www.intodesignsystems.com/agenda/build-a-cli-for-your-design-system>) · Abstract only — Public session description. Recording access may vary.

[Into Design Systems · Agentic Design Systems without Figma](<https://www.intodesignsystems.com/agenda/agentic-design-systems-without-figma-inverse>) · Abstract only — Public session description. Recording access may vary.

[Into Design Systems · Building Real Design Systems with AI Agents](<https://www.intodesignsystems.com/agenda/build-design-systems-with-agents>) · Abstract only — Public session description. Recording access may vary.

[Into Design Systems · AI Without the Chaos: Context-Based Design Systems](<https://www.intodesignsystems.com/agenda/context-based-design-systems-ai>) · Abstract only — Public session description. Recording access may vary.
