# UX181 · Agent permission settings

Delegation and permissions

Centralize what agents can read, write or share. Show inherited roles and let an authorized user amend them.

[Canonical page](https://ai-ux.tedt.org/patterns/UX181/) · [JSON](https://ai-ux.tedt.org/patterns/UX181/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX181)

Show both direct and inherited access.

Ready → Remove direct grant → Remove team role → Both grants removed

Use Tab to reach Remove direct grant. Activate with Enter or Space. Escape cancels where offered. Announce the change in Remove team role and keep focus inside the active panel.

A control explicitly labeled direct access can be off beside a visible team grant.

## Portable code

[ux-agent-grants](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Show both direct and inherited access. Explain what remains after a change and check the effective result before saying access is gone.

## The off switch means no access

**Impact.** A team grant still permits edits.

**How to check.** Remove direct access and test the same action through a role.

**Correction.** Display all sources of effective permission.

**Regression test.** Turn off direct editing. Show the remaining team role.

**Example severity.** High

**Check for false alarms.** A control explicitly labeled direct access can be off beside a visible team grant.

Security · Privacy · Trust

## Revocation reaches every team member

**Impact.** One helper’s removal disrupts unrelated users.

**How to check.** Compare other members’ rights before and after changing one helper.

**Correction.** Preview the affected identities and target the intended assignment.

**Regression test.** Remove Finch from this job. Other team members retain their access.

**Example severity.** High

**Check for false alarms.** An administrator may explicitly approve changing the whole role.

Security · Privacy · Trust

## Related patterns

[UX179](../UX179/index.md) · [UX180](../UX180/index.md) · [UX182](../UX182/index.md)

## Alternate terms

inherited agent role · Access & Permission Tiers for Agents · Agent consent and behaviour settings · Design user controls for automation · Agent / Permissions · Tool Access Map

## Sources

[Agentic UX Patterns · Access & Permission Tiers for Agents](<https://agenticuxpatterns.com/patterns/access-permission-tiers>) · Public — Dustin Kirk’s interactive example.

[AI Design Guide · Agent consent and behaviour settings](<https://www.aidesign.guide/agentic-ux-patterns/agent-consent-and-behaviour-settings>) · Public — Products include Quicken, Clay, ChatGPT.

[AgenticPath · Design user controls for automation](<https://www.agenticpathdesign.com/ai-patterns/define-user-controls-for-automation>) · Public — Sharang Sharma’s GenAI design guidance.

[affectUI · Agent / Permissions](<https://www.affectui.com/screens/agent-permissions>) · Pro code — Public visual reference. Code requires Pro.

[affectUI · Tool Access Map](<https://www.affectui.com/components/tool-access-map>) · Pro code — Public visual reference. Code requires Pro.
