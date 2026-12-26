# UX162 · Agent marketplace

Delegation and permissions

Browse and compare agents available for installation, with enough information to assess their publisher and access needs.

[Canonical page](https://ai-ux.tedt.org/patterns/UX162/) · [JSON](https://ai-ux.tedt.org/patterns/UX162/index.json) · Release 0.10.0+226b202a8420

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/press/?pattern=UX162)

Compare publisher, capabilities and requested access before installing.

Ready → Compare helpers → Inspect Flash → Inspect Finch → Install Finch → Finch installed

Use Tab to reach Compare helpers. Activate with Enter or Space. Escape cancels where offered. Announce the change in Install Finch and keep focus inside the active panel.

An internal catalog may label the publisher once for a clearly scoped collection.

## Portable code

[ux-agent-market](https://ai-ux.tedt.org/downloads/press-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/press-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.

## Guidance

Compare publisher, capabilities and requested access before installing. Open a listing without activating it and offer a narrower choice.

## Ranking replaces publisher details

**Impact.** People cannot identify who operates a helper.

**How to check.** Compare the information visible before installation with the actual publisher.

**Correction.** Show the publisher before any grant.

**Regression test.** Two similar helpers from different publishers should show different names.

**Example severity.** High

**Check for false alarms.** An internal catalog may label the publisher once for a clearly scoped collection.

Privacy · Security · Consent

## Inspection starts installation

**Impact.** Opening a listing can expose unrelated contacts.

**How to check.** Open a listing and inspect installation and permission records.

**Correction.** Keep inspection separate from confirmation and show extra access.

**Regression test.** Inspect Flash, then cancel. Expect no installed helper.

**Example severity.** High

**Check for false alarms.** A read-only preview may download public information.

Privacy · Security · Consent

## Related patterns

[UX161](../UX161/index.md) · [UX180](../UX180/index.md) · [UX181](../UX181/index.md)

## Alternate terms

compare agent publishers

## Sources

[AI UX Playground · Agent Marketplace](<https://aiuxplayground.com/pattern/agent-marketplace#evidence>) · Public — The Evidence section compares product implementations.
