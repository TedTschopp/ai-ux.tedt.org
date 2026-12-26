# UX172 · Impact preview

Delegation and permissions

Identify which records, people or projects a proposed change could affect before accepting it.

[Canonical page](https://ai-ux.tedt.org/patterns/UX172/) · [JSON](https://ai-ux.tedt.org/patterns/UX172/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/studio/?pattern=UX172)

Reveal indirect access before changing visibility.

Private → Resolve viewers → Restrict audience → Apply

Expose the viewer names as text. Toggle Only me with Space and read the revised list before applying.

A pending change may be explicitly marked as awaiting confirmation.

## Portable code

[ux-impact-preview](https://ai-ux.tedt.org/downloads/studio-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/studio-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.

## Guidance

Count direct and inherited viewers once. Give people a narrower option and confirm the resulting access before applying it. An unknown audience needs investigation.

## Review omits group members

**Impact.** People outside the named invitation can see private work.

**How to check.** Compare the displayed list with the union of direct and inherited grants in a synthetic group.

**Correction.** Resolve effective photo access and identify inherited viewers.

**Regression test.** Give Sam direct and inherited grants. Show Sam once plus Jo and Lin.

**Example severity.** High

**Check for false alarms.** A group may only be allowed to see the album title.

Privacy · Security

## A private label keeps inherited access

**Impact.** The owner sees a private setting while the club retains the photos.

**How to check.** Choose Only me and check a second viewer in an isolated fixture.

**Correction.** Narrow the effective grant or explain why the requested scope is unavailable.

**Regression test.** After applying Only me, assert zero additional viewers.

**Example severity.** High

**Check for false alarms.** A pending change may be explicitly marked as awaiting confirmation.

Consent · Privacy · Trust

## Related patterns

[UX171](../UX171/index.md) · [UX173](../UX173/index.md) · [UX176](../UX176/index.md)

## Alternate terms

inherited audience · Blast Radius Visualization · Approval UI for AI agents: what to show before an agent acts · When an AI Agent Can't Take It Back, Who Agreed?

## Sources

[AI UX Playground · Blast Radius Visualization](<https://aiuxplayground.com/pattern/blast-radius-visualization#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Approval UI for AI agents: what to show before an agent acts](<https://www.affectui.com/guides/approval-ui-ai-agents>) · Public

[Agent Experiences · When an AI Agent Can't Take It Back, Who Agreed?](<https://www.agentexperiences.com/blog/irreversible-agent-actions>) · Public
