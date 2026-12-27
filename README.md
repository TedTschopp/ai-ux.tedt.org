# AI-UX.tedt.org

AI-UX is a searchable design pattern library for people and coding agents. The catalog includes 557 reference entries, 24 illustrations and 226 entries with review notes. All 226 have interactive comparisons. UX176, UX508 and UX555 cover approvals. UX270, UX283 and UX277 cover privacy. UX166 and UX178 cover permissions. UX230 and UX232 cover citations and evidence. UX253–UX259, UX319 and UX341 cover recovery and multimodal feedback. UX265–UX269, UX271–UX276 and UX280 cover sharing and consent. UX171–UX175, UX177, UX183–UX184 and UX187–UX192 cover supervision and recovery in the photo library. The [print desk](web/press/README.md) adds 21 comparisons, completing all 39 Delegation and permissions entries. [Field notes](web/field/README.md) adds 15 comparisons, completing Data and consent and Feedback and recovery. Treat UX283 and UX284 as retired examples and implement only their UX270 corrections. [Museum labels](web/museum/README.md) adds 25 comparisons and completes Evidence and trust. [Stargazing](web/sky/README.md) covers all 22 Context and personalization patterns. [Workshop access](web/workshop/README.md) covers all 20 Sign-in and security patterns. [Radio production](web/radio/README.md) covers all 29 Agent coordination patterns. [Shopping and payments](web/market/README.md) covers all 21 Shopping and payments patterns. [Design system workflows](web/blueprint/README.md) covers all 12 design system workflows. [Data visualization](web/cycle/README.md) covers all seven data visualization patterns. [Visual feedback](web/glow/README.md) covers nine visual feedback patterns. The other 331 entries remain references. See the [approval guide](web/README.md), [privacy guide](web/privacy/README.md), [permissions guide](web/permissions/README.md), [evidence guide](web/evidence/README.md), [recovery guide](web/recovery/README.md), [sharing guide](web/sharing/README.md) and [photo library guide](web/studio/README.md) for integration and testing instructions.

## Local preview

Run from the project directory with Python 3.10+ and a current Node 22.12+ or 24 installation with npm.

```sh
npm ci --ignore-scripts --prefix web
python3 build.py
python3 -m http.server 8641 --bind 127.0.0.1 --directory dist
```

Visit [the local catalog](http://127.0.0.1:8641/), [try the approval comparison](http://127.0.0.1:8641/learn/approval/), [compare privacy choices](http://127.0.0.1:8641/learn/privacy/), [limit permissions](http://127.0.0.1:8641/learn/permissions/), [inspect a claim](http://127.0.0.1:8641/learn/evidence/), [recover an order](http://127.0.0.1:8641/learn/recovery/), [share a trip plan](http://127.0.0.1:8641/learn/sharing/), [organize a photo library](http://127.0.0.1:8641/learn/studio/), [run a print desk](http://127.0.0.1:8641/learn/press/), [get help with a field note](http://127.0.0.1:8641/learn/field/), [check a museum label](http://127.0.0.1:8641/learn/museum/), [plan a stargazing night](http://127.0.0.1:8641/learn/sky/), [visit the workshop](http://127.0.0.1:8641/learn/workshop/), [produce a radio show](http://127.0.0.1:8641/learn/radio/), [pack for a camping trip](http://127.0.0.1:8641/learn/market/), [design a train timetable](http://127.0.0.1:8641/learn/blueprint/), [explore bike trips](http://127.0.0.1:8641/learn/cycle/) or [light a night garden](http://127.0.0.1:8641/learn/glow/). [Web coverage](http://127.0.0.1:8641/coverage/) lists progress by pattern, capability and framework. The local header uses a snapshot of TedT.org’s assets. For rehearsal, Tools, Learn and AI Library menu links go to their respective local pages. The other sites and source links are external. Browser bookmarks are stored locally when storage is available.

## Author a pattern

Edit the JSON file for the chosen ID under `content/patterns/`. To create a draft, use an unused ID. This example is illustrative.

```sh
python3 tools/new_pattern.py UX558 "Resume a paused draft" "Feedback and recovery" "Review pending changes before you resume a draft."
```

Keep the ID when the title changes. Use `aliases` for additional search terms, `related` for IDs, `guidance` for original advice and `failures` for the name, impact, detection method, repair and test. See UX176 for an example and UX283 for a discouraged practice. For new entries, `refs` and `cases` can start empty. The historic source numbers refer to the directory in `content/original.json`. Keep the baseline intact. Changes to the original references need separate reconciliation, including the original labels and fragment links. Record corrections explicitly before updating the baseline.

For AI-assisted authoring, give the agent a task such as “Review UX176 against UX508. Draft an additional failure case, keep the original links, run the site checks and show me the private preview. Do not publish.” For GitHub authoring, use the pattern proposal and pull request templates. Keep unapproved work in a private workspace. Review the exact changes before any public push.

## Build and verify

```sh
python3 build.py
python3 build.py --candidate
python3 tools/review.py
```

The builder generates permanent pattern pages, Markdown, per-pattern JSON, the full index, CSV, sitemap, agent instructions and skill archive. The builder compiles the component examples with the locked web dependencies. The catalog runs from static files. Only the selected example loads its framework. The default example uses plain JavaScript. The site and the offline skill use the same structured data. The source skill template gets its generated index during the build. Install from the finished archive in `dist/downloads/`.

The candidate uses the central TedT.org header and production indexing settings. The local preview keeps those assets local and blocks indexing. Never put a private preview on an unrestricted host. The read-only GitHub workflow checks builds and has no deployment step.

For browser tests, keep the loopback server running in another terminal. Check the catalog, standalone examples, four integrations and the unpacked component starter. All decisions use fictional data.

```sh
npm test --prefix web
node --test web/privacy/tests/privacy.test.mjs
node --test web/permissions/tests/permissions.test.mjs
node --test web/evidence/tests/evidence.test.mjs
node --test web/recovery/tests/recovery.test.mjs
node --test web/sharing/tests/sharing.test.mjs
node --test web/studio/tests/studio.test.mjs
node --test web/press/tests/press.test.mjs
node --test web/field/tests/field.test.mjs
node --test web/museum/tests/museum.test.mjs
node --test web/sky/tests/sky.test.mjs
node --test web/workshop/tests/workshop.test.mjs
node --test web/radio/tests/radio.test.mjs
node --test web/market/tests/market.test.mjs
node --test web/blueprint/tests/blueprint.test.mjs
node --test web/cycle/tests/cycle.test.mjs
node --test web/glow/tests/glow.test.mjs
web/node_modules/.bin/playwright install chromium webkit
export NODE_PATH="$PWD/web/node_modules"
node tests/browser.cjs
node web/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/approval/ node web/tests/hosts.cjs
node tests/packages.cjs
node tests/decisions.cjs
node web/privacy/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/privacy/ node web/privacy/tests/hosts.cjs
node tests/privacy.cjs
node web/permissions/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/permissions/ node web/permissions/tests/hosts.cjs
node tests/permissions.cjs
node web/evidence/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/evidence/ node web/evidence/tests/hosts.cjs
node tests/evidence.cjs
node web/recovery/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/recovery/ node web/recovery/tests/hosts.cjs
node tests/recovery.cjs
node web/sharing/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/sharing/ node web/sharing/tests/hosts.cjs
node tests/sharing.cjs
node web/studio/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/studio/ node web/studio/tests/hosts.cjs
node tests/studio.cjs
node web/press/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/press/ node web/press/tests/hosts.cjs
node tests/press.cjs
node web/field/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/field/ node web/field/tests/hosts.cjs
node tests/field.cjs
node web/museum/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/museum/ node web/museum/tests/hosts.cjs
node tests/museum.cjs
node web/sky/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/sky/ node web/sky/tests/hosts.cjs
node tests/sky.cjs
node web/workshop/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/workshop/ node web/workshop/tests/hosts.cjs
node tests/workshop.cjs
node web/radio/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/radio/ node web/radio/tests/hosts.cjs
node tests/radio.cjs
node web/market/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/market/ node web/market/tests/hosts.cjs
node tests/market.cjs
node web/blueprint/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/blueprint/ node web/blueprint/tests/hosts.cjs
node tests/blueprint.cjs
node web/cycle/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/cycle/ node web/cycle/tests/hosts.cjs
node tests/cycle.cjs
node web/glow/tests/hosts.cjs
AIUX_BASE=http://127.0.0.1:8641/learn/glow/ node web/glow/tests/hosts.cjs
node tests/glow.cjs
```

The optional host rehearsal uses a separately built TedT.org site and the downloaded AI Library archive. Set `HEADER_TEST_BUILD` and `AGENT_ARCHIVE` to those paths before running `node tests/hosts.cjs`. Browser traffic stays on test fixtures.

## Release handoff

The build creates `review/release/` with a local preview ZIP, a candidate site ZIP, staged integrations and a manifest. The review ID covers the packages. The rehearsal checks that an absent, rejected or old ID cannot match and that a modified archive fails. Matching a checksum proves content identity only. It does not grant permission to publish.

1. Compare the actual release with the manifest. Share the private preview, changed IDs, test results and limitations with Ted. Obtain explicit approval for the specific batch. If any package changes, regenerate the manifest, retest and obtain a new decision.
2. Before public release, confirm ownership of the host, certificate, expected DNS and publishing destination. Check that any automatic upstream deployments cannot run before approval. Back up prior routes and record the last working revisions.
3. Release the approved static site to AI-UX.tedt.org first. Verify HTTPS, all canonical pattern URLs, Markdown, JSON, CSV, the skill and the version. Then check the linked entry points.
4. The Tools and Learn entries are already active. The integration archive refreshes the AI Library skill only. Submit the unpacked `submissions/ai-ux/` directory to the AI Library using its contributor process. Validate generated output and check the downloaded payload against the approved files.
5. Test all public routes, both themes, keyboard access, search by ID and the downloaded skill in a clean environment. Record each public version. If an upstream build changes the reviewed content, hold it for another review.
6. If a route fails, pause dependent changes. Restore the affected host’s last approved artifact, or remove its new entry point during a first launch. Confirm the recovery on the public URL before retrying.

## Sources and assets

The 21 source collections came from [Vitaly Friedman’s post](https://www.linkedin.com/posts/vitalyfriedman_ux-design-ugcPost-7535288424174526464-womH/). Original URLs and access labels are retained as research references. Product examples link to their owners. The UI illustrations are original HTML and CSS with fictional sample data. External sources retain their own terms.

The bundled Inter and Cal Sans fonts and Font Awesome icons retain their notices under `assets/`. The shared header and housemark are from TedT.org. The candidate uses the [shared header contract](https://github.com/TedTschopp/tedt.org/blob/main/docs/global-header.md).
