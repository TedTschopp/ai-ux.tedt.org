# Design a train timetable

Open `build/index.html` to try all 12 design system workflows in plain JavaScript, React, Angular or Vue. Pick a lesson and use the actions in either panel. Compare the same decision with and without a guard. Change the route to keep a second draft, press Escape to leave a review, or reset both drafts.

Rail, Metro, both routes, review results, model status and approval records are fictional. This example never calls a model, imports remote designs or writes to a library. The intentionally broken versions stay in `lab`.

## Build and test

Run `npm ci`, `npm run build` and `npm test` in this folder. Use matching Playwright Chromium and WebKit browsers for the host tests. See `examples` for framework adapters and `components/README.md` for a standalone example.

Prefer existing components and tokens. Fill verified gaps only. When there is no system, begin with semantic native controls and shared styles for text, spacing, color and focus. Verify host permissions and actual component behavior independently. Get approval before applying an uncertain correction.
