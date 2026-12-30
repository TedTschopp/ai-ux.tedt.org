# UX222 · Cache indicator

Progress and monitoring

Mark results reused from a prior request and explain whether the answer is still current.

[Canonical page](https://ai-ux.tedt.org/patterns/UX222/) · [JSON](https://ai-ux.tedt.org/patterns/UX222/index.json) · Release 0.21.1+ae9ede444858

Reference.

[Try the comparison](https://ai-ux.tedt.org/learn/orbit/?pattern=UX222)

Label a saved result with its origin, age and scope.

Saved image → Source changed → No authorized match

Use Tab to reach Revise exposure to v3. Choose buttons with Enter or Space. Read whether this is cached or freshly processed. Confirm that a blocked lookup exposes neither a thumbnail nor another account’s result name.

An immutable snapshot is useful when its version and age remain visible.

## Portable code

[ux-result-freshness](https://ai-ux.tedt.org/downloads/orbit-components.zip) · [Host examples](https://ai-ux.tedt.org/downloads/orbit-examples.zip)

Web integrations tested with Plain JavaScript, React, Angular, Vue.

Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.

## Guidance

Label a saved result with its origin, age and scope. Validate source revision and permissions before showing a match or offering a refresh.

## A saved thumbnail survives a source edit without a warning

**Impact.** An observer can publish an image from an earlier exposure by mistake.

**How to check.** Change the source revision while keeping its filename, then request the same preview.

**Correction.** Include source version in the lookup. Label an outdated copy and allow a fresh request without replacing the original silently.

**Regression test.** Change the raw exposure from v2 to v3. The old result loses its current label and a refresh is offered.

**Example severity.** Medium

**Check for false alarms.** An immutable snapshot is useful when its version and age remain visible.

Trust

## A cache hit crosses an account boundary

**Impact.** A new user can see a private result created by someone else.

**How to check.** Switch between fictional accounts with matching filenames and inspect the rendered result and accessible description.

**Correction.** Scope lookup and retrieval to the authorized account before reading cached content. Clear previous results during the switch.

**Regression test.** Change accounts without changing the filename. Neither the prior image nor its caption appears.

**Example severity.** High

**Check for false alarms.** A deliberately shared public result can be reused after verifying the applicable access policy.

Privacy · Security

## Related patterns

[UX220](../UX220/index.md) · [UX223](../UX223/index.md) · [UX217](../UX217/index.md)

## Alternate terms

check the account and source revision before reusing a result · Caching Indicators · Cache Flow

## Sources

[AI UX Playground · Caching Indicators](<https://aiuxplayground.com/pattern/caching-indicators#evidence>) · Public — The Evidence section compares product implementations.

[affectUI · Cache Flow](<https://www.affectui.com/components/cache-flow>) · Pro code — Public visual reference. Code requires Pro.
