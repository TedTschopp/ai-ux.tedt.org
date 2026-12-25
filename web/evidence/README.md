# Inspect a claim

Open `build/index.html` directly in a browser. Select JavaScript, React, Angular or Vue. The two sides share one example and one selected claim. Opening a marker on either side reveals the corresponding evidence on both. Try Reverse claims and Different pier. Reset restores the original data and Reopen preserves the current selection.

The ferry, dates and quotations are fictional. The intentionally faulty list, stale numbering and unconditional verification badge live in `lab`. Use the separate [component starter](components/README.md) in an application.

## Reproduce the checks

In this unpacked example folder, use Node 22 with `npm ci --ignore-scripts`, `npm run build` and `npm test`. Install the Playwright browsers with `npx playwright install chromium webkit` and run `npm run test:hosts`. To use local HTTP, run `npm run preview` and visit [the built comparison](http://127.0.0.1:8658/). The tests also open the built HTML directly.

In the full AI-UX repository, run `npm run build --prefix web` from the repository root and use `node --test web/evidence/tests/evidence.test.mjs` and `node web/evidence/tests/hosts.cjs`. For the catalog set `AIUX_BASE=http://127.0.0.1:8641/learn/evidence/`. Use `NODE_PATH="$PWD/web/node_modules"` for tests outside the web directory.

Check that the bike source follows the bicycle claim after reordering, that a limited observation changes the recommendation and that missing information remains explicit. Check Escape, focus return, repeated actions, a source switch while closed, both themes and small screens. Review the result with assistive technology and independently verify any real source mapping.
