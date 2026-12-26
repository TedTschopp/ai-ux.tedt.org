# UX161 · Agent directory

Delegation and permissions

List agents by role, capabilities and current availability so a person can choose a suitable delegate.

[Canonical page](https://ai-ux.tedt.org/patterns/UX161/) · [JSON](https://ai-ux.tedt.org/patterns/UX161/index.json) · Release 0.11.0+a5501cef8c02

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX161)

Show each helper’s role and availability.

Ready → Show directory → Choose Ivy → Choose Sol → Sol accepted

Use Tab to reach Show directory. Activate with Enter or Space. Escape cancels where offered. Announce the change in Choose Sol and keep focus inside the active panel.

A team queue may route to a qualified member later.

## Portable code

[ux-agent-directory](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Show each helper’s role and availability. Confirm both again when assigning work and leave an alternative if the choice is away.

## Name match without a skill check

**Impact.** A proof lands with a helper who cannot perform the task.

**How to check.** Compare skill requirements with the accepted assignment.

**Correction.** Match capabilities before offering a direct assignment.

**Regression test.** Ask a layout-only helper for color work. Keep it unassigned.

**Example severity.** Medium

**Check for false alarms.** A team queue may route to a qualified member later.

Trust · Accessibility · Autonomous agent behavior

## Availability checked only on load

**Impact.** The owner waits for a checker who is away.

**How to check.** Take a checker offline between selection and assignment.

**Correction.** Refresh the status and offer a qualified replacement.

**Regression test.** Choose Ivy while away. Sol should remain selectable.

**Example severity.** Medium

**Check for false alarms.** An explicitly scheduled handoff can wait for a later shift.

Trust · Accessibility · Autonomous agent behavior

## Related patterns

[UX158](../UX158/index.md) · [UX162](../UX162/index.md) · [UX164](../UX164/index.md)

## Alternate terms

available specialist · Agent Registry & Profiles · Agent / Agents · Agent Gallery · Agent Finder

## Sources

[Agentic UX Patterns · Agent Registry & Profiles](<https://agenticuxpatterns.com/patterns/agent-registry-profiles>) · Public — Dustin Kirk’s interactive example.

[affectUI · Agent / Agents](<https://www.affectui.com/screens/agents>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Gallery](<https://www.affectui.com/blocks/agent-gallery>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Agent Finder](<https://www.affectui.com/components/agent-finder>) · Pro code — Public visual reference. Code requires Pro.
