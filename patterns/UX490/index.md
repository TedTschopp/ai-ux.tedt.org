# UX490 · Design system selection

Design system workflows

Let the designer choose the component library a generator should follow and review updates to that library.

[Canonical page](https://ai-ux.tedt.org/patterns/UX490/) · [JSON](https://ai-ux.tedt.org/patterns/UX490/index.json) · Release 0.18.1+d56f1839e513

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/blueprint/?pattern=UX490)

Bind generation to a chosen library and an explicit revision.

Timetable styles → Which kit should generate this screen? → Rail 2.1 selected

Use Tab to reach Compare kits. Choose with Enter or Space. Press Escape where Cancel is available. Announce changes and keep focus with the selected route.

A disposable sandbox may switch kits if it has its own explicit scope.

## Portable code

[ux-library-choice](https://ai-ux.tedt.org/downloads/blueprint-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/blueprint-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

These are private design examples. Verify project permissions, revisions and test results in your own environment.

## Guidance

Bind generation to a chosen library and an explicit revision. Preview upgrades separately and leave the current version active until the change is approved.

## A preview silently switches libraries

**Impact.** Existing screens can take on unapproved styles the next time the agent runs.

**How to check.** Open an update preview and compare the active library ID and version before and after.

**Correction.** Keep the selection and preview separate. Apply only a deliberate choice for this project.

**Regression test.** Preview Rail 2.2, dismiss it and regenerate. Rail 2.1 must still be active.

**Example severity.** High

**Check for false alarms.** A disposable sandbox may switch kits if it has its own explicit scope.

Autonomous agent behavior · Consent

## A matching name substitutes for identity

**Impact.** A similarly named kit can supply an unintended component or dependency.

**How to check.** Compare the selected source, immutable library ID and revision with the generated references.

**Correction.** Resolve an allowed source and a pinned revision. Hold an unknown library for review.

**Regression test.** Provide a duplicate label with a different ID. Check that the generator refuses the substitution.

**Example severity.** High

**Check for false alarms.** A verified alias may point to the same approved library record.

Security · Trust

## Related patterns

[UX491](../UX491/index.md) · [UX492](../UX492/index.md) · [UX493](../UX493/index.md)

## Alternate terms

select a component library and review updates · Choose a design system and track updates · Build with a design system

## Sources

[AI Design Guide · Choose a design system and track updates](<https://www.aidesign.guide/agentic-ux-patterns/choose-a-design-system-and-track-updates>) · Public — Products include Figma Make, v0.

[AI & Design Systems · Build with a design system](<https://aianddesign.systems/#content>) · Outline only — Chapter 4 in the public outline.
